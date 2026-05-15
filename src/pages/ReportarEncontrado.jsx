import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const categorias = ['Celular','Cartera / Bolsa','Llaves','Mascota','Documento','Electrónico','Joyería / Reloj','Mochila / Bolsa','Lentes','Vehículo','Otro']

export default function ReportarEncontrado() {
  const [loading, setLoading] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({
    categoria:'', descripcion:'', ciudad:'',
    lugar_detalle:'', fecha_hallazgo:'',
    nombre_contacto:'', email_contacto:''
  })

  const h = (k,v) => setForm(f => ({...f,[k]:v}))
  const inputStyle = { width:'100%', padding:'12px 16px', borderRadius:12, border:'1.5px solid rgba(15,23,42,.12)', fontSize:15, fontFamily:'Inter,sans-serif', outline:'none', transition:'border .2s', background:'white' }
  const focus = e => e.target.style.borderColor = '#10B981'
  const blur = e => e.target.style.borderColor = 'rgba(15,23,42,.12)'

  const enviar = async () => {
    if (!form.categoria || !form.descripcion || !form.ciudad || !form.nombre_contacto || !form.email_contacto) return
    setLoading(true)
    setError(null)
    try {
      const { error: e } = await supabase.from('reportes_hallazgo').insert({
        email_contacto: form.email_contacto,
        nombre_contacto: form.nombre_contacto,
        categoria: form.categoria,
        descripcion: form.descripcion,
        ciudad: form.ciudad,
        lugar_detalle: form.lugar_detalle,
        fecha_hallazgo: form.fecha_hallazgo || null,
      })
      if (e) throw e
      setEnviado(true)
    } catch (err) {
      setError('Ocurrió un error. Intenta de nuevo.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (enviado) return (
    <main style={{ minHeight:'100vh', paddingTop:80, display:'flex', alignItems:'center', justifyContent:'center', background:'#ECFDF5' }}>
      <div style={{ background:'white', borderRadius:24, padding:48, maxWidth:480, width:'100%', textAlign:'center', boxShadow:'0 16px 48px rgba(15,23,42,.12)', margin:'0 24px' }}>
        <div style={{ fontSize:64, marginBottom:16 }}>🙌</div>
        <h2 style={{ fontSize:24, fontWeight:800, marginBottom:12 }}>¡Gracias, eres un héroe!</h2>
        <p style={{ fontSize:15, color:'#475569', lineHeight:1.6, marginBottom:32 }}>Hemos registrado el objeto y estamos buscando al dueño. Te contactaremos por email si hay un match.</p>
        <Link to="/" style={{ background:'#10B981', color:'white', padding:'13px 28px', borderRadius:12, fontSize:15, fontWeight:600, display:'inline-block' }}>Volver al inicio</Link>
      </div>
    </main>
  )

  return (
    <main style={{ minHeight:'100vh', paddingTop:80, background:'#F8FAFC' }}>
      <div style={{ maxWidth:640, margin:'0 auto', padding:'48px 24px' }}>
        <Link to="/" style={{ fontSize:14, color:'#0D9488', fontWeight:500 }}>← Volver al inicio</Link>
        <h1 style={{ fontSize:32, fontWeight:900, marginTop:16, marginBottom:8 }}>🙌 Encontré algo</h1>
        <p style={{ fontSize:16, color:'#475569', marginBottom:32 }}>Gracias por querer devolver lo que encontraste. Completa los datos y buscamos al dueño.</p>
        <div style={{ background:'white', borderRadius:20, padding:40, boxShadow:'0 4px 24px rgba(15,23,42,.08)' }}>
          {[
            { k:'categoria', label:'¿Qué encontraste?', type:'select' },
            { k:'descripcion', label:'Descripción detallada', type:'textarea', placeholder:'Describe el objeto: color, marca, qué contenía, cualquier detalle que ayude al dueño a identificarlo...' },
            { k:'ciudad', label:'Ciudad donde lo encontraste *', type:'text', placeholder:'Ej: Guadalajara' },
            { k:'lugar_detalle', label:'Lugar específico', type:'text', placeholder:'Ej: Parque Lincoln, cerca de la fuente' },
            { k:'fecha_hallazgo', label:'¿Cuándo lo encontraste?', type:'date' },
            { k:'nombre_contacto', label:'Tu nombre *', type:'text', placeholder:'María López' },
            { k:'email_contacto', label:'Tu correo electrónico *', type:'email', placeholder:'maria@correo.com' },
          ].map(f => (
            <div key={f.k} style={{ marginBottom:20 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>{f.label}</label>
              {f.type === 'select' ? (
                <select value={form[f.k]} onChange={e=>h(f.k,e.target.value)} style={inputStyle}>
                  <option value="">Selecciona una categoría</option>
                  {categorias.map(c=><option key={c}>{c}</option>)}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea value={form[f.k]} onChange={e=>h(f.k,e.target.value)} rows={4} placeholder={f.placeholder} style={{ ...inputStyle, resize:'vertical' }} onFocus={focus} onBlur={blur}/>
              ) : (
                <input type={f.type} value={form[f.k]} onChange={e=>h(f.k,e.target.value)} placeholder={f.placeholder} style={inputStyle} onFocus={focus} onBlur={blur}/>
              )}
            </div>
          ))}
          {error && <div style={{ background:'#FEF2F2', border:'1px solid #FCA5A5', borderRadius:10, padding:12, fontSize:14, color:'#DC2626', marginBottom:16 }}>{error}</div>}
          <button onClick={enviar} disabled={loading} style={{ width:'100%', padding:14, background:'#10B981', color:'white', border:'none', borderRadius:12, fontSize:16, fontWeight:700, cursor:'pointer', fontFamily:'Inter,sans-serif', transition:'all .2s' }}
            onMouseEnter={e=>e.target.style.background='#059669'}
            onMouseLeave={e=>e.target.style.background='#10B981'}>
            {loading ? 'Enviando...' : 'Enviar reporte 🙌'}
          </button>
          <p style={{ fontSize:12, color:'#94A3B8', textAlign:'center', marginTop:16 }}>🔒 Tu información es privada y segura</p>
        </div>
      </div>
    </main>
  )
}
