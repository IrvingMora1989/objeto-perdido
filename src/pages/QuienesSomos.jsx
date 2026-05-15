import { Link } from 'react-router-dom'
export default function QuienesSomos() {
  return (
    <main style={{ minHeight:'100vh', paddingTop:80, background:'#F8FAFC' }}>
      <div style={{ maxWidth:800, margin:'0 auto', padding:'64px 24px' }}>
        <Link to="/" style={{ fontSize:14, color:'#0D9488', fontWeight:500 }}>← Volver al inicio</Link>
        <h1 style={{ fontSize:40, fontWeight:900, marginTop:24, marginBottom:16, letterSpacing:'-1px' }}>¿Quiénes somos?</h1>
        <p style={{ fontSize:18, color:'#475569', lineHeight:1.8, marginBottom:32 }}>
          Somos una plataforma mexicana que conecta a personas que perdieron algún objeto con personas que los encontraron y están dispuestas a devolverlos.
        </p>
        <div style={{ background:'white', borderRadius:20, padding:40, boxShadow:'0 4px 24px rgba(15,23,42,.08)', marginBottom:32 }}>
          <h2 style={{ fontSize:22, fontWeight:800, marginBottom:16, color:'#0D9488' }}>🎯 Nuestra misión</h2>
          <p style={{ fontSize:16, color:'#475569', lineHeight:1.8 }}>
            Facilitar la recuperación de objetos perdidos de forma segura y privada, creando una comunidad de personas honestas que se ayudan mutuamente.
          </p>
        </div>
        <div style={{ background:'white', borderRadius:20, padding:40, boxShadow:'0 4px 24px rgba(15,23,42,.08)', marginBottom:32 }}>
          <h2 style={{ fontSize:22, fontWeight:800, marginBottom:16, color:'#0D9488' }}>🔒 Privacidad primero</h2>
          <p style={{ fontSize:16, color:'#475569', lineHeight:1.8 }}>
            Tus datos personales siempre están seguros. Las transacciones son privadas y nunca compartimos tu información sin tu consentimiento.
          </p>
        </div>
        <div style={{ textAlign:'center', marginTop:48 }}>
          <Link to="/reportar-perdido" style={{ background:'#0D9488', color:'white', padding:'14px 32px', borderRadius:12, fontSize:16, fontWeight:700 }}>
            Reportar un objeto →
          </Link>
        </div>
      </div>
    </main>
  )
}
