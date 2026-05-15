import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ReportarPerdido from './pages/ReportarPerdido'
import ReportarEncontrado from './pages/ReportarEncontrado'
import QuienesSomos from './pages/QuienesSomos'
import Contacto from './pages/Contacto'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reportar-perdido" element={<ReportarPerdido />} />
        <Route path="/reportar-encontrado" element={<ReportarEncontrado />} />
        <Route path="/quienes-somos" element={<QuienesSomos />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer />
    </>
  )
}
