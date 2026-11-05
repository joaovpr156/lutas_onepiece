import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import Home from './paginas/Home'
import Lutas from './paginas/Lutas'
import Dualidade from './paginas/Dualidade'
import JEM from './paginas/JEM'

function App() {
  return (
    <div className="appContainer">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jem" element={<JEM />} />
          <Route path="/lutas" element={<Lutas />} />
          <Route path="/dualidade" element={<Dualidade />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div> 
  )
}

export default App
