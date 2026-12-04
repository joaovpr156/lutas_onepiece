import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import './App.css'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import Home from './paginas/Home'
import Lutas from './paginas/Lutas'
import Dualidade from './paginas/Dualidade'
import JEM from './paginas/JEM'
import Herois from './paginas/Herois'
import Racismo from './paginas/Racismo'
import Feminismo from './paginas/Feminismo'
import Homofobia from './paginas/Homofobia'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <div className="appContainer">
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jem" element={<JEM />} />
          <Route path="/lutas" element={<Lutas />} />
          <Route path="/dualidade" element={<Dualidade />} />
          <Route path="/herois" element={<Herois />} />
          <Route path="/racismo" element={<Racismo />} />
          <Route path="/feminismo" element={<Feminismo />} />
          <Route path="/homofobia" element={<Homofobia />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
