import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background:'#0F172A', padding:'64px 24px 32px' }}>
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:48, marginBottom:48 }} className="footer-grid">
          <div>
            <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', marginBottom:16 }}>
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                <rect width="36" height="36" rx="10" fill="#0D9488"/>
                <circle cx="15" cy="14" r="7" fill="#0F766E" stroke="white" strokeWidth="2"/>
                <circle cx="15" cy="14" r="4" fill="#14B8A6" stroke="white" strokeWidth="1.5"/>
                <circle cx="15" cy="14" r="1.5" fill="white"/>
                <line x1="20" y1="19" x2="27" y2="27" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <span style={{ fontWeight:800, fontSize:17, color:'white' }}>Objeto<span style={{ color:'#2DD4BF' }}>Perdido</span></span>
            </Link>
            <p style={{ fontSize:14, color:'#64748B', lineHeight:1.7, maxWidth:280 }}>
              Plataforma mexicana para conectar personas que perdieron objetos con quienes los encontraron. Seguro, privado y gratuito.
            </p>
            <div style={{ display:'flex', gap:10, marginTop:20 }}>
              <a href="https://www.instagram.com/objetoperdido_mx/" target="_blank" rel="noreferrer"
                style={{ width:36, height:36, borderRadius:8, background:'#1E293B', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, transition:'background .2s', textDecoration:'none' }}
                onMouseEnter={e=>e.currentTarget.style.background='#0D9488'}
                onMouseLeave={e=>e.currentTarget.style.background='#1E293B'}>📸</a>
              <a href="https://www.facebook.com/Objeto-Perdido-102626715558137" target="_blank" rel="noreferrer"
                style={{ width:36, height:36, borderRadius:8, background:'#1E293B', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, transition:'background .2s', textDecoration:'none' }}
                onMouseEnter={e=>e.currentTarget.style.background='#0D9488'}
                onMouseLeave={e=>e.currentTarget.style.background='#1E293B'}>👍</a>
            </div>
          </div>
          {[
            { title:'Plataforma', links:[{to:'/reportar-perdido',l:'Reportar perdido'},{to:'/reportar-encontrado',l:'Reportar encontrado'},{to:'/#categorias',l:'Categorías'},{to:'/#como-funciona',l:'Cómo funciona'}] },
            { title:'Empresa', links:[{to:'/quienes-somos',l:'Quiénes somos'},{to:'/contacto',l:'Contacto'}] },
            { title:'Legal', links:[{to:'/terminos',l:'Términos y condiciones'},{to:'/privacidad',l:'Aviso de privacidad'},{to:'/cookies',l:'Política de cookies'}] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize:12, fontWeight:700, color:'white', marginBottom:16, textTransform:'uppercase', letterSpacing:1 }}>{col.title}</h4>
              {col.links.map(lk => (
                <Link key={lk.to} to={lk.to} style={{ display:'block', fontSize:14, color:'#64748B', marginBottom:10, transition:'color .2s', textDecoration:'none' }}
                  onMouseEnter={e=>e.target.style.color='white'}
                  onMouseLeave={e=>e.target.style.color='#64748B'}
                >{lk.l}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:'1px solid #1E293B', paddingTop:24, display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:13, color:'#475569', flexWrap:'wrap', gap:12 }}>
          <span>© 2026 Objeto Perdido. Todos los derechos reservados.</span>
          <span>Hecho con ❤️ en México</span>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){ .footer-grid{ grid-template-columns:1fr 1fr!important; gap:32px!important } }
        @media(max-width:480px){ .footer-grid{ grid-template-columns:1fr!important } }
      `}</style>
    </footer>
  )
}
