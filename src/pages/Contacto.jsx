import { useState } from 'react'
import { Link } from 'react-router-dom'
export default function Contacto() {
  const [enviado, setEnviado] = useState(false)
  return (
    <main style={{ minHeight:'100vh', paddingTop:80, background:'#F8FAFC' }}>
      <div style={{ maxWidth:600, margin:'0 auto', padding:'64px 24px' }}>
        <Link to="/" style={{ fontSize:14, color:'#0D9488', fontWeight:500 }}>← Volver al inicio</Link>
        <h1 style={{ fontSize:40, fontWeight:900, marginTop:24, marginBottom:8, letterSpacing:'-1px' }}>Contacto</h1>
        <p style={{ fontSize:16, color:'#475569', marginBottom:40 }}>¿Tienes dudas o sugerencias? Escríbenos.</p>
        {enviado ? (
          <div style={{ background:'#F0FDFA', border:'1.5px solid #0D9488', borderRadius:16, padding:32, textAlign:'center' }}>
            <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
            <h2 style={{ fontSize:20, fontWeight:700 }}>¡Mensaje enviado!</h2>
            <p style={{ color:'#475569', marginTop:8 }}>Te responderemos pronto.</p>
          </div>
        ) : (
          <div style={{ background:'white', borderRadius:20, padding:40, boxShadow:'0 4px 24px rgba(15,23,42,.08)' }}>
            {[{k:'nombre',l:'Tu nombre',p:'Juan García',t:'text'},{k:'email',l:'Tu correo',p:'juan@correo.com',t:'email'},{k:'asunto',l:'Asunto',p:'¿En qué podemos ayudarte?',t:'text'}].map(f=>(
              <div key={f.k} style={{ marginBottom:20 }}>
                <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>{f.l}</label>
                <input type={f.t} placeholder={f.p} style={{ width:'100%', padding:'12px 16px', borderRadius:12, border:'1.5px solid rgba(15,23,42,.12)', fontSize:15, fontFamily:'Inter,sans-serif', outline:'none' }}
                  onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor='rgba(15,23,42,.12)'}/>
              </div>
            ))}
            <div style={{ marginBottom:28 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, marginBottom:8 }}>Mensaje</label>
              <textarea rows={5} placeholder="Escribe tu mensaje aquí..." style={{ width:'100%', padding:'12px 16px', borderRadius:12, border:'1.5px solid rgba(15,23,42,.12)', fontSize:15, fontFamily:'Inter,sans-serif', resize:'vertical', outline:'none' }}
                onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor='rgba(15,23,42,.12)'}/>
            </div>
            <button onClick={()=>setEnviado(true)} style={{ width:'100%', padding:14, background:'#0D9488', color:'white', border:'none', borderRadius:12, fontSize:16, fontWeight:700, cursor:'pointer' }}>
              Enviar mensaje
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
