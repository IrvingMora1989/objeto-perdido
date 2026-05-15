import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const categorias = ['Celular','Cartera / Bolsa','Llaves','Mascota','Documento','Electrónico','Joyería / Reloj','Mochila / Bolsa','Lentes','Vehículo','Otro']

const preguntasPorCategoria = {
  'Celular': ['¿Cuál era el nombre del fondo de pantalla o última foto?','¿Qué app tenías en la primera pantalla?','¿Nombre de un contacto guardado?'],
  'Cartera / Bolsa': ['¿Qué tarjetas llevabas?','¿Había algún papel o nota especial adentro?','¿Cuánto efectivo aproximado llevabas?'],
  'Mascota': ['¿Nombre de tu mascota?','¿Tiene alguna marca, cicatriz o característica especial?','¿Nombre de tu veterinario?'],
  'Documento': ['¿Qué documentos específicos llevabas?','¿Cuál era el número de folio o clave?','¿Había algo más junto al documento?'],
  'Electrónico': ['¿Cuál era el nombre de usuario del dispositivo?','¿Qué stickers o marcas tenía?','¿Número de serie si lo recuerdas?'],
  'default': ['¿Alguna característica muy específica que solo tú sabrías?','¿Dónde exactamente lo guardabas normalmente?','¿Tiene alguna marca, daño o personalización especial?']
}

const STEPS = ['Objeto', 'Dónde y cuándo', 'Preguntas secretas', 'Recompensa', 'Tus datos']

export default function ReportarPerdido() {
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [caso, setCaso] = useState(null)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({
    categoria: '', descripcion_publica: '', ciudad: '',
    lugar_detalle: '', fecha_perdida: '',
    resp1: '', resp2: '', resp3: '',
    recompensa_mxn: '', nombre_contacto: '', email_contacto: ''
  })

  const h = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const preguntas = preguntasPorCategoria[form.categoria] || preguntasPorCategoria['default']

  const siguiente = () => setStep(s => Math.min(s + 1, 4))
  const anterior = () => setStep(s => Math.max(s - 1, 0))

  const enviar = async () => {
    setLoading(true)
    setError(null)
    try {
      // 1. Insertar reporte de pérdida
      const { data: reporte, error: e1 } = await supabase
        .from('reportes_perdida')
        .insert({
          email_contacto: form.email_contacto,
          nombre_contacto: form.nombre_contacto,
          categoria: form.categoria,
          descripcion_publica: form.descripcion_publica,
          ciudad: form.ciudad,
          lugar_detalle: form.lugar_detalle,
          fecha_perdida: form.fecha_perdida || null,
          recompensa_mxn: parseFloat(form.recompensa_mxn) || 0,
        })
        .select()
        .single()

      if (e1) throw e1

      // 2. Insertar preguntas secretas
      const { error: e2 } = await supabase
        .from('verificacion_secreta')
        .insert({
          reporte_perdida_id: reporte.id,
          pregunta_1: preguntas[0], respuesta_1: form.resp1,
          pregunta_2: preguntas[1], respuesta_2: form.resp2,
          pregunta_3: preguntas[2], respuesta_3: form.resp3,
        })

      if (e2) throw e2

      setCaso(reporte.numero_caso)
    } catch (err) {
      setError('Ocurrió un error. Intenta de nuevo.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = { width:'100%', padding:'12px 16px', borderRadius:12, border:'1.5px solid rgba(15,23,42,.12)', fontSize:15, fontFamily:'Inter,sans-serif', outline:'none', transition:'border .2s', background:'white' }
  const focus = e => e.target.style.borderColor = '#0D9488'
  const blur = e => e.target.style.borderColor = 'rgba(15,23,42,.12)'

  // ÉXITO
  if (caso) return (
    <main style={{ minHeight:'100vh', paddingTop:80, display:'flex', alignItems:'center', justifyContent:'center', background:'#F0FDFA' }}>
      <div style={{ background:'white', borderRadius:24, padding:48, maxWidth:480, width:'100%', textAlign:'center', boxShadow:'0 16px 48px rgba(15,23,42,.12)', margin:'0 24px' }}>
        <div style={{ fontSize:64, marginBottom:16 }}>🎉</div>
        <h2 style={{ fontSize:24, fontWeight:800, marginBottom:8 }}>¡Reporte enviado!</h2>
        <div style={{ background:'#F0FDFA', border:'1.5px solid #0D9488', borderRadius:12, padding:'16px 24px', margin:'16px 0 24px' }}>
          <div style={{ fontSize:12, color:'#0D9488', fontWeight:700, marginBottom:4 }}>TU NÚMERO DE CASO</div>
          <div style={{ fontSize:28, fontWeight:900, color:'#0F172A', letterSpacing:2 }}>{caso}</div>
        </div>
        <p style={{ fontSize:15, color:'#475569', lineHeight:1.6, marginBottom:32 }}>Te notificaremos por email en cuanto encontremos una coincidencia. Guarda tu número de caso.</p>
        <Link to="/" style={{ background:'#0D9488', color:'white', padding:'13px 28px', borderRadius:12, fontSize:15, fontWeight:600, display:'inline-block' }}>Volver al inicio</Link>
      </div>
    </main>
  )

  return (
    <main style={{ minHeight:'100vh', paddingTop:80, background:'#F8FAFC' }}>
      <div style={{ maxWidth:640, margin:'0 auto', padding:'48px 24px' }}>
        <Link to="/" style={{ fontSize:14, color:'#0D9488', fontWeight:500 }}>← Volver al inicio</Link>
        <h1 style={{ fontSize:32, fontWeight:900, marginTop:16, marginBottom:8 }}>😰 Perdí algo</h1>
        <p style={{ fontSize:16, color:'#475569', marginBottom:32 }}>Completa el formulario en {STEPS.length} pasos.</p>

        {/* Progress */}
        <div style={{ display:'flex', gap:8, marginBottom:32 }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{ flex:1 }}>
              <div style={{ height:4, borderRadius:4, background: i <= step ? '#0D9488' : '#E2E8F0', transition:'background .3s' }}/>
              <div style={{ fontSize:11, color: i === step ? '#0D9488' : '#94A3B8', fontWeight: i === step ? 700 : 400, marginTop:6, textAlign:'center' }}>{s}</div>
            </div>
          ))}
        </div>

        <div style={{ background:'white', borderRadius:20, padding:40, boxShadow:'0 4px 24px rgba(15,23,42,.08)' }}>

          {/* STEP 0 — Objeto */}
          {step === 0 && <>
            <h3 style={{ fontSize:18, fontWeight:700, marginBottom:24, color:'#0F172A' }}>¿Qué perdiste?</h3>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Categoría *</label>
              <select value={form.categoria} onChange={e => h('categoria', e.target.value)} style={{ ...inputStyle }}>
                <option value="">Selecciona una categoría</option>
                {categorias.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Descripción pública *</label>
              <textarea value={form.descripcion_publica} onChange={e => h('descripcion_publica', e.target.value)} rows={4}
                placeholder="Describe el objeto: color, marca, modelo, características visibles. Esta descripción será pública."
                style={{ ...inputStyle, resize:'vertical' }} onFocus={focus} onBlur={blur}/>
              <p style={{ fontSize:12, color:'#94A3B8', marginTop:6 }}>💡 No incluyas información muy específica aquí — eso va en el paso de verificación secreta</p>
            </div>
          </>}

          {/* STEP 1 — Dónde y cuándo */}
          {step === 1 && <>
            <h3 style={{ fontSize:18, fontWeight:700, marginBottom:24 }}>¿Dónde y cuándo?</h3>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Ciudad *</label>
              <input value={form.ciudad} onChange={e => h('ciudad', e.target.value)} placeholder="Ej: Ciudad de México" style={inputStyle} onFocus={focus} onBlur={blur}/>
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Lugar específico</label>
              <input value={form.lugar_detalle} onChange={e => h('lugar_detalle', e.target.value)} placeholder="Ej: Metro Insurgentes, andén dirección Observatorio" style={inputStyle} onFocus={focus} onBlur={blur}/>
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>¿Cuándo lo perdiste?</label>
              <input type="date" value={form.fecha_perdida} onChange={e => h('fecha_perdida', e.target.value)} style={inputStyle} onFocus={focus} onBlur={blur}/>
            </div>
          </>}

          {/* STEP 2 — Preguntas secretas */}
          {step === 2 && <>
            <h3 style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>🔒 Preguntas secretas</h3>
            <p style={{ fontSize:14, color:'#475569', marginBottom:24, lineHeight:1.6 }}>Solo tú verás estas preguntas. Las usaremos para verificar que el objeto es tuyo cuando haya un match. <strong>Nadie más puede verlas.</strong></p>
            {preguntas.map((p, i) => (
              <div key={i} style={{ marginBottom:20 }}>
                <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>{p}</label>
                <input value={form[`resp${i+1}`]} onChange={e => h(`resp${i+1}`, e.target.value)}
                  placeholder="Tu respuesta..." style={inputStyle} onFocus={focus} onBlur={blur}/>
              </div>
            ))}
            <div style={{ background:'#FFF7ED', border:'1px solid #FED7AA', borderRadius:10, padding:14, fontSize:13, color:'#92400E' }}>
              ⚠️ Sé específico en tus respuestas. Esto es lo que nos permite confirmar que el objeto es tuyo.
            </div>
          </>}

          {/* STEP 3 — Recompensa */}
          {step === 3 && <>
            <h3 style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>💰 Define tu recompensa</h3>
            <p style={{ fontSize:14, color:'#475569', marginBottom:24, lineHeight:1.6 }}>La recompensa motiva a quien encontró tu objeto a devolverlo. Objeto Perdido cobra el 18% cuando se completa la entrega.</p>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Monto de recompensa (MXN)</label>
              <div style={{ position:'relative' }}>
                <span style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', color:'#475569', fontWeight:600 }}>$</span>
                <input type="number" value={form.recompensa_mxn} onChange={e => h('recompensa_mxn', e.target.value)}
                  placeholder="0" style={{ ...inputStyle, paddingLeft:32 }} onFocus={focus} onBlur={blur}/>
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:20 }}>
              {['200','500','1000'].map(v => (
                <button key={v} onClick={() => h('recompensa_mxn', v)} style={{
                  padding:'10px', borderRadius:10, border:`1.5px solid ${form.recompensa_mxn === v ? '#0D9488' : '#E2E8F0'}`,
                  background: form.recompensa_mxn === v ? '#F0FDFA' : 'white',
                  color: form.recompensa_mxn === v ? '#0D9488' : '#475569',
                  fontWeight:600, cursor:'pointer', fontSize:15, fontFamily:'Inter,sans-serif'
                }}>${v}</button>
              ))}
            </div>
            {form.recompensa_mxn && parseFloat(form.recompensa_mxn) > 0 && (
              <div style={{ background:'#F0FDFA', border:'1px solid #99F6E4', borderRadius:10, padding:14, fontSize:13 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ color:'#475569' }}>Recompensa total</span>
                  <span style={{ fontWeight:700 }}>${parseFloat(form.recompensa_mxn).toLocaleString()} MXN</span>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ color:'#475569' }}>Comisión Objeto Perdido (18%)</span>
                  <span style={{ color:'#EF4444', fontWeight:600 }}>-${(parseFloat(form.recompensa_mxn) * 0.18).toFixed(0)} MXN</span>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', borderTop:'1px solid #99F6E4', paddingTop:8, marginTop:4 }}>
                  <span style={{ fontWeight:700 }}>Recibe quien devuelve</span>
                  <span style={{ fontWeight:800, color:'#0D9488' }}>${(parseFloat(form.recompensa_mxn) * 0.82).toFixed(0)} MXN</span>
                </div>
              </div>
            )}
          </>}

          {/* STEP 4 — Datos */}
          {step === 4 && <>
            <h3 style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>Tus datos de contacto</h3>
            <p style={{ fontSize:14, color:'#475569', marginBottom:24 }}>Solo te contactamos cuando haya un match. No compartimos tu información.</p>
            <div style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Tu nombre *</label>
              <input value={form.nombre_contacto} onChange={e => h('nombre_contacto', e.target.value)} placeholder="Juan García" style={inputStyle} onFocus={focus} onBlur={blur}/>
            </div>
            <div style={{ marginBottom:24 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Tu correo electrónico *</label>
              <input type="email" value={form.email_contacto} onChange={e => h('email_contacto', e.target.value)} placeholder="juan@correo.com" style={inputStyle} onFocus={focus} onBlur={blur}/>
            </div>
            {error && <div style={{ background:'#FEF2F2', border:'1px solid #FCA5A5', borderRadius:10, padding:12, fontSize:14, color:'#DC2626', marginBottom:16 }}>{error}</div>}
          </>}

          {/* NAVEGACIÓN */}
          <div style={{ display:'flex', gap:12, marginTop:32, justifyContent:'space-between' }}>
            {step > 0 ? (
              <button onClick={anterior} style={{ padding:'12px 24px', borderRadius:12, border:'1.5px solid #E2E8F0', background:'white', fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif', color:'#475569' }}>
                ← Atrás
              </button>
            ) : <div/>}
            {step < 4 ? (
              <button onClick={siguiente} disabled={
                (step === 0 && (!form.categoria || !form.descripcion_publica)) ||
                (step === 1 && !form.ciudad) ||
                (step === 2 && !form.resp1)
              } style={{
                padding:'12px 28px', borderRadius:12, border:'none',
                background: (step === 0 && (!form.categoria || !form.descripcion_publica)) || (step === 1 && !form.ciudad) || (step === 2 && !form.resp1) ? '#E2E8F0' : '#0D9488',
                color: (step === 0 && (!form.categoria || !form.descripcion_publica)) || (step === 1 && !form.ciudad) || (step === 2 && !form.resp1) ? '#94A3B8' : 'white',
                fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif', transition:'all .2s'
              }}>
                Siguiente →
              </button>
            ) : (
              <button onClick={enviar} disabled={loading || !form.nombre_contacto || !form.email_contacto} style={{
                padding:'12px 28px', borderRadius:12, border:'none',
                background: !form.nombre_contacto || !form.email_contacto ? '#E2E8F0' : '#0D9488',
                color: !form.nombre_contacto || !form.email_contacto ? '#94A3B8' : 'white',
                fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif'
              }}>
                {loading ? 'Enviando...' : 'Enviar reporte 📦'}
              </button>
            )}
          </div>
          <p style={{ fontSize:12, color:'#94A3B8', textAlign:'center', marginTop:16 }}>🔒 Tu información es privada y segura</p>
        </div>
      </div>
    </main>
  )
}
