import { Link } from 'react-router-dom'

const LogoSVG = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="10" fill="#0D9488"/>
    <circle cx="15" cy="14" r="7" fill="#0F766E" stroke="white" strokeWidth="2"/>
    <circle cx="15" cy="14" r="4" fill="#14B8A6" stroke="white" strokeWidth="1.5"/>
    <circle cx="15" cy="14" r="1.5" fill="white"/>
    <line x1="20" y1="19" x2="27" y2="27" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
)

const steps = [
  { n:'01', icon:'📝', title:'Reporta', desc:'Describe el objeto con fotos y detalles clave para identificarlo correctamente.' },
  { n:'02', icon:'🔍', title:'Buscamos', desc:'Nuestro sistema busca coincidencias automáticamente en la base de datos.' },
  { n:'03', icon:'✅', title:'Verificamos', desc:'El dueño demuestra que el objeto es suyo con preguntas de seguridad.' },
  { n:'04', icon:'📦', title:'Devolvemos', desc:'Coordinamos el envío o punto de encuentro. ¡Objeto recuperado!' },
]

const cats = [
  {icon:'📱',label:'Celulares'},{icon:'👜',label:'Carteras'},{icon:'🔑',label:'Llaves'},
  {icon:'🐕',label:'Mascotas'},{icon:'💳',label:'Documentos'},{icon:'💻',label:'Electrónicos'},
  {icon:'⌚',label:'Joyería'},{icon:'🎒',label:'Mochilas'},{icon:'👓',label:'Lentes'},
  {icon:'🐱',label:'Gatos'},{icon:'🚗',label:'Vehículos'},{icon:'📦',label:'Otros'},
]

const testimonios = [
  { text:'"Perdí mi cartera con todo en el metro. En menos de 24 horas alguien la reportó aquí. ¡Recuperé hasta el efectivo!"', name:'Sofía R.', city:'CDMX', av:'👩' },
  { text:'"Mi perro se escapó del parque. Lo encontraron a 3 cuadras y pudimos reunirnos ese mismo día gracias a esta plataforma."', name:'Carlos M.', city:'Guadalajara', av:'👨' },
  { text:'"Encontré un iPad en un café y no sabía qué hacer. Lo reporté aquí y el dueño me contactó al día siguiente."', name:'Laura V.', city:'Monterrey', av:'👩' },
]

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section style={{
        minHeight:'100vh', padding:'120px 24px 80px',
        display:'flex', alignItems:'center', justifyContent:'center',
        background:'linear-gradient(135deg,#F0FDFA 0%,#F8FAFC 50%,#ECFDF5 100%)',
        position:'relative', overflow:'hidden'
      }}>
        <div style={{
          maxWidth:1100, width:'100%',
          display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center'
        }} className="hero-grid">
          <div>
            <div style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'white', border:'1px solid rgba(13,148,136,.25)',
              padding:'6px 14px', borderRadius:100, fontSize:13, fontWeight:500,
              color:'#0D9488', marginBottom:24
            }}>
              <span style={{ width:8, height:8, background:'#10B981', borderRadius:'50%', display:'inline-block' }}/>
              Plataforma activa en México
            </div>
            <h1 style={{ fontSize:'clamp(36px,5vw,54px)', fontWeight:900, lineHeight:1.1, letterSpacing:'-1.5px', marginBottom:20 }}>
              Recupera lo que<br/>
              <span style={{ background:'linear-gradient(135deg,#0D9488,#059669)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                más importa
              </span>
            </h1>
            <p style={{ fontSize:18, lineHeight:1.7, color:'#475569', marginBottom:36, maxWidth:480 }}>
              Conectamos a personas que perdieron objetos o mascotas con quienes los encontraron y quieren devolverlos. Rápido, seguro y privado.
            </p>
            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <Link to="/reportar-perdido" style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'#0D9488', color:'white', padding:'14px 28px',
                borderRadius:12, fontSize:15, fontWeight:600,
                boxShadow:'0 4px 16px rgba(13,148,136,.35)', transition:'all .2s'
              }}
              onMouseEnter={e=>{e.currentTarget.style.background='#0F766E';e.currentTarget.style.transform='translateY(-1px)'}}
              onMouseLeave={e=>{e.currentTarget.style.background='#0D9488';e.currentTarget.style.transform='translateY(0)'}}>
                📦 Perdí algo
              </Link>
              <Link to="/reportar-encontrado" style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'white', color:'#0F172A', padding:'14px 28px',
                borderRadius:12, fontSize:15, fontWeight:600,
                border:'1.5px solid rgba(15,23,42,.12)', transition:'all .2s'
              }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='#0D9488';e.currentTarget.style.color='#0D9488';e.currentTarget.style.transform='translateY(-1px)'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(15,23,42,.12)';e.currentTarget.style.color='#0F172A';e.currentTarget.style.transform='translateY(0)'}}>
                🙌 Encontré algo
              </Link>
            </div>
          </div>
          {/* Hero card */}
          <div style={{ position:'relative' }} className="hero-card-wrap">
            <div style={{ position:'absolute', top:-18, right:-18, background:'white', borderRadius:14, padding:'12px 16px', boxShadow:'0 4px 24px rgba(15,23,42,.1)', display:'flex', alignItems:'center', gap:10, zIndex:2 }}>
              <span style={{ fontSize:20 }}>🎉</span>
              <div><div style={{ fontWeight:700, fontSize:13 }}>¡Match encontrado!</div><div style={{ fontSize:11, color:'#94A3B8' }}>Cartera — CDMX</div></div>
            </div>
            <div style={{ background:'white', borderRadius:24, boxShadow:'0 16px 48px rgba(15,23,42,.14)', padding:32 }}>
              <div style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:1, color:'#94A3B8', marginBottom:16 }}>Objetos reportados hoy</div>
              {[
                { ic:'📱', bg:'#EFF6FF', name:'iPhone 15 Pro negro', meta:'Metro Insurgentes · 2h', tag:'Perdido', tc:'#EF4444', tb:'#FEF2F2' },
                { ic:'👜', bg:'#FFFBEB', name:'Cartera café con INE', meta:'Parque Lincoln · 5h', tag:'Encontrado', tc:'#10B981', tb:'#ECFDF5' },
                { ic:'🐕', bg:'#F0FDFA', name:'Labrador — "Max"', meta:'Coyoacán · ayer', tag:'Match ✓', tc:'#0D9488', tb:'#CCFBF1' },
              ].map((o,i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:14, padding:14, borderRadius:12, marginBottom:8, border:'1.5px solid transparent', cursor:'pointer', transition:'all .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='#0D9488';e.currentTarget.style.background='#F0FDFA'}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='transparent';e.currentTarget.style.background='transparent'}}>
                  <div style={{ width:44, height:44, borderRadius:12, background:o.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0 }}>{o.ic}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, fontWeight:600 }}>{o.name}</div>
                    <div style={{ fontSize:12, color:'#94A3B8', marginTop:2 }}>{o.meta}</div>
                  </div>
                  <span style={{ fontSize:11, fontWeight:600, padding:'4px 10px', borderRadius:100, background:o.tb, color:o.tc }}>{o.tag}</span>
                </div>
              ))}
            </div>
            <div style={{ position:'absolute', bottom:-18, left:-18, background:'white', borderRadius:14, padding:'12px 16px', boxShadow:'0 4px 24px rgba(15,23,42,.1)', display:'flex', alignItems:'center', gap:10, zIndex:2 }}>
              <span style={{ fontSize:20 }}>🔒</span>
              <div><div style={{ fontWeight:700, fontSize:13 }}>100% privado</div><div style={{ fontSize:11, color:'#94A3B8' }}>Tus datos protegidos</div></div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){.hero-grid{grid-template-columns:1fr!important}.hero-card-wrap{display:none!important}}`}</style>
      </section>

      {/* STATS */}
      <div style={{ background:'white', borderTop:'1px solid rgba(15,23,42,.06)', borderBottom:'1px solid rgba(15,23,42,.06)' }}>
        <div style={{ maxWidth:1100, margin:'0 auto', padding:'40px 24px', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24, textAlign:'center' }} className="stats-grid">
          {[{n:'+2,400',l:'Objetos reportados'},{n:'68%',l:'Tasa de recuperación'},{n:'+800',l:'Personas ayudadas'},{n:'32',l:'Ciudades en México'}].map((s,i) => (
            <div key={i}>
              <div style={{ fontSize:36, fontWeight:800, color:'#0D9488', letterSpacing:'-1px' }}>{s.n}</div>
              <div style={{ fontSize:14, color:'#475569', marginTop:4 }}>{s.l}</div>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:600px){.stats-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
      </div>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" style={{ padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:2, color:'#0D9488', marginBottom:12 }}>¿Cómo funciona?</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,42px)', fontWeight:800, letterSpacing:'-1px', marginBottom:16 }}>4 pasos para recuperar<br/>o devolver un objeto</h2>
          <p style={{ fontSize:17, color:'#475569', maxWidth:520, lineHeight:1.6 }}>Simple, seguro y completamente privado. Nosotros coordinamos todo.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24, marginTop:60 }} className="steps-grid">
            {steps.map(s => (
              <div key={s.n} style={{ background:'white', borderRadius:16, padding:28, boxShadow:'0 4px 24px rgba(15,23,42,.08)', transition:'all .3s', cursor:'default' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 16px 48px rgba(15,23,42,.14)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 24px rgba(15,23,42,.08)'}}>
                <div style={{ fontSize:12, fontWeight:700, color:'#0D9488', background:'#F0FDFA', width:32, height:32, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}>{s.n}</div>
                <div style={{ fontSize:32, marginBottom:12 }}>{s.icon}</div>
                <h3 style={{ fontSize:16, fontWeight:700, marginBottom:8 }}>{s.title}</h3>
                <p style={{ fontSize:14, color:'#475569', lineHeight:1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){.steps-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:500px){.steps-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* DOS CAMINOS */}
      <section style={{ background:'#0F172A', padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ textAlign:'center', fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:2, color:'#64748B', marginBottom:12 }}>¿Qué necesitas?</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,42px)', fontWeight:800, letterSpacing:'-1px', color:'white', textAlign:'center', marginBottom:48 }}>Elige tu camino</h2>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }} className="paths-grid">
            <div style={{ background:'linear-gradient(135deg,#134E4A,#0D9488)', borderRadius:24, padding:'48px 40px' }}>
              <div style={{ fontSize:48, marginBottom:20 }}>😰</div>
              <h3 style={{ fontSize:26, fontWeight:800, color:'white', marginBottom:12 }}>Perdí algo</h3>
              <p style={{ fontSize:15, color:'rgba(255,255,255,.75)', lineHeight:1.6, marginBottom:28 }}>¿Extraviaste un objeto, mascota o documento? Repórtalo y buscaremos coincidencias al instante.</p>
              <ul style={{ listStyle:'none', marginBottom:32 }}>
                {['Búsqueda automática de coincidencias','Notificación cuando alguien lo encontró','Verificación de propiedad segura','Coordinación de entrega discreta'].map(f => (
                  <li key={f} style={{ fontSize:14, color:'rgba(255,255,255,.85)', padding:'6px 0', display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ color:'#FCD34D', fontWeight:700 }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link to="/reportar-perdido" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'white', color:'#0F172A', padding:'13px 24px', borderRadius:12, fontSize:14, fontWeight:700, transition:'all .2s' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,.2)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
                Reportar objeto perdido →
              </Link>
            </div>
            <div style={{ background:'linear-gradient(135deg,#064E3B,#10B981)', borderRadius:24, padding:'48px 40px' }}>
              <div style={{ fontSize:48, marginBottom:20 }}>🙌</div>
              <h3 style={{ fontSize:26, fontWeight:800, color:'white', marginBottom:12 }}>Encontré algo</h3>
              <p style={{ fontSize:15, color:'rgba(255,255,255,.75)', lineHeight:1.6, marginBottom:28 }}>¿Encontraste un objeto y quieres devolverlo? Eres un héroe. Regístralo y conectamos al dueño.</p>
              <ul style={{ listStyle:'none', marginBottom:32 }}>
                {['Registro rápido con fotos','El dueño debe verificar propiedad','Tú decides cómo hacer la entrega','Reconocimiento en la comunidad'].map(f => (
                  <li key={f} style={{ fontSize:14, color:'rgba(255,255,255,.85)', padding:'6px 0', display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ color:'#FCD34D', fontWeight:700 }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link to="/reportar-encontrado" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'white', color:'#0F172A', padding:'13px 24px', borderRadius:12, fontSize:14, fontWeight:700, transition:'all .2s' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,.2)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
                Reportar objeto encontrado →
              </Link>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.paths-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* CATEGORÍAS */}
      <section id="categorias" style={{ padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:2, color:'#0D9488', marginBottom:12 }}>Categorías</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,42px)', fontWeight:800, letterSpacing:'-1px', marginBottom:16 }}>¿Qué tipo de objeto?</h2>
          <p style={{ fontSize:17, color:'#475569', maxWidth:520, lineHeight:1.6 }}>Desde celulares hasta mascotas. Si se perdió, aquí lo puedes encontrar.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:16, marginTop:48 }} className="cats-grid">
            {cats.map(c => (
              <div key={c.label} style={{ background:'white', borderRadius:16, padding:'24px 16px', textAlign:'center', boxShadow:'0 4px 24px rgba(15,23,42,.08)', cursor:'pointer', transition:'all .2s', border:'1.5px solid transparent' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='#0D9488';e.currentTarget.style.transform='translateY(-2px)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='transparent';e.currentTarget.style.transform='translateY(0)'}}>
                <div style={{ fontSize:32, marginBottom:10 }}>{c.icon}</div>
                <div style={{ fontSize:13, fontWeight:500, color:'#475569' }}>{c.label}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){.cats-grid{grid-template-columns:repeat(3,1fr)!important}}@media(max-width:480px){.cats-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
      </section>

      {/* TESTIMONIOS */}
      <section style={{ background:'#F0FDFA', padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:2, color:'#0D9488', marginBottom:12 }}>Historias reales</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,42px)', fontWeight:800, letterSpacing:'-1px', marginBottom:48 }}>Personas que recuperaron<br/>lo que importa</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="testi-grid">
            {testimonios.map((t,i) => (
              <div key={i} style={{ background:'white', borderRadius:16, padding:28, boxShadow:'0 4px 24px rgba(15,23,42,.08)' }}>
                <div style={{ color:'#F59E0B', fontSize:16, marginBottom:14 }}>★★★★★</div>
                <p style={{ fontSize:14, color:'#475569', lineHeight:1.7, marginBottom:20, fontStyle:'italic' }}>{t.text}</p>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:40, height:40, borderRadius:'50%', background:'#F0FDFA', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>{t.av}</div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:600 }}>{t.name}</div>
                    <div style={{ fontSize:12, color:'#94A3B8' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){.testi-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* CTA FINAL */}
      <section style={{ padding:'96px 24px', textAlign:'center', background:'linear-gradient(135deg,#0D9488,#059669)' }}>
        <h2 style={{ fontSize:'clamp(28px,4vw,48px)', fontWeight:900, color:'white', letterSpacing:'-1px', marginBottom:16 }}>
          ¿Perdiste algo o<br/>encontraste algo?
        </h2>
        <p style={{ fontSize:18, color:'rgba(255,255,255,.8)', marginBottom:36 }}>
          En minutos puedes reportarlo. Es gratis y puede cambiar el día de alguien.
        </p>
        <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/reportar-perdido" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'white', color:'#0F172A', padding:'14px 28px', borderRadius:12, fontSize:15, fontWeight:700, transition:'all .2s' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,.2)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
            📦 Perdí algo
          </Link>
          <Link to="/reportar-encontrado" style={{ display:'inline-flex', alignItems:'center', gap:8, border:'2px solid rgba(255,255,255,.4)', color:'white', padding:'14px 28px', borderRadius:12, fontSize:15, fontWeight:600, transition:'all .2s' }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='white';e.currentTarget.style.background='rgba(255,255,255,.1)'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.4)';e.currentTarget.style.background='transparent'}}>
            🙌 Encontré algo
          </Link>
        </div>
      </section>
    </main>
  )
}
