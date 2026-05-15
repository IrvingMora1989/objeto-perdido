import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Logo = () => (
  <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="10" fill="#0D9488"/>
      <circle cx="15" cy="14" r="7" fill="#0F766E" stroke="white" strokeWidth="2"/>
      <circle cx="15" cy="14" r="4" fill="#14B8A6" stroke="white" strokeWidth="1.5"/>
      <circle cx="15" cy="14" r="1.5" fill="white"/>
      <line x1="20" y1="19" x2="27" y2="27" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
    <span style={{ fontWeight:800, fontSize:17, color:'#0F172A' }}>
      Objeto<span style={{ color:'#0D9488' }}>Perdido</span>
    </span>
  </Link>
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const links = [
    { to: '/#como-funciona', label: '¿Cómo funciona?' },
    { to: '/quienes-somos', label: 'Nosotros' },
    { to: '/contacto', label: 'Contacto' },
  ]

  return (
    <nav style={{
      position:'fixed', top:0, width:'100%', zIndex:100,
      background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.85)',
      backdropFilter:'blur(12px)',
      borderBottom: scrolled ? '1px solid rgba(15,23,42,.08)' : '1px solid transparent',
      transition:'all .3s'
    }}>
      <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 24px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <Logo />
        {/* Desktop links */}
        <div style={{ display:'flex', alignItems:'center', gap:6 }} className="nav-links-desktop">
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{
              fontSize:14, fontWeight:500, color:'#475569', padding:'8px 14px',
              borderRadius:8, transition:'all .2s',
            }}
            onMouseEnter={e => { e.target.style.color='#0F172A'; e.target.style.background='#F0FDFA' }}
            onMouseLeave={e => { e.target.style.color='#475569'; e.target.style.background='transparent' }}
            >{l.label}</Link>
          ))}
          <Link to="/reportar-perdido" style={{
            background:'#0D9488', color:'white', padding:'9px 20px',
            borderRadius:10, fontSize:14, fontWeight:600,
            boxShadow:'0 2px 8px rgba(13,148,136,.3)', marginLeft:8, transition:'all .2s'
          }}
          onMouseEnter={e => e.target.style.background='#0F766E'}
          onMouseLeave={e => e.target.style.background='#0D9488'}
          >Reportar objeto</Link>
        </div>
        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} style={{
          display:'none', background:'none', border:'none', cursor:'pointer', padding:8
        }} className="hamburger">
          <div style={{ width:22, height:2, background:'#0F172A', margin:'4px 0', transition:'all .3s', transform: open ? 'rotate(45deg) translate(4px,4px)' : 'none' }}/>
          <div style={{ width:22, height:2, background:'#0F172A', margin:'4px 0', opacity: open ? 0 : 1 }}/>
          <div style={{ width:22, height:2, background:'#0F172A', margin:'4px 0', transition:'all .3s', transform: open ? 'rotate(-45deg) translate(4px,-4px)' : 'none' }}/>
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div style={{ background:'white', borderTop:'1px solid rgba(15,23,42,.08)', padding:'16px 24px 24px' }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{ display:'block', padding:'12px 0', fontSize:16, fontWeight:500, color:'#475569', borderBottom:'1px solid #F1F5F9' }}>{l.label}</Link>
          ))}
          <Link to="/reportar-perdido" style={{ display:'block', marginTop:16, background:'#0D9488', color:'white', padding:'13px 20px', borderRadius:12, fontSize:15, fontWeight:600, textAlign:'center' }}>Reportar objeto</Link>
        </div>
      )}
      <style>{`
        @media(max-width:768px){
          .nav-links-desktop{display:none!important}
          .hamburger{display:block!important}
        }
      `}</style>
    </nav>
  )
}
