import './App.css'
import Navbar from './components/navbar'
import { Routes, Route, useLocation } from 'react-router-dom'  // ← add useLocation
import { Home } from './page/Home'
import { Contact } from './page/Contact'
import { Service } from './page/Service'
import { About } from './page/About'
import { Landing } from './page/Landing'

function App() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <>
      {!isLanding && <Navbar />}   {/* ← this hides Navbar on landing page */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App