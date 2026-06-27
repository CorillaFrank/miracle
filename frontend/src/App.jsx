import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Backlight } from "./components/Backlight"
import Navbar from "./components/Navbar/Navbar"
import Home from "./pages/Home/Home"
import MallaCurricular from "./pages/MallaCurricular/MallaCurricular"
import DetalleCurso from "./pages/DetalleCurso/DetalleCurso"
function App() {
     return (
    <Router>  {/* ← Usa Router en lugar de BrowserRouter */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/malla" element={<MallaCurricular />} />
        <Route path="/curso/:cursoId" element={<DetalleCurso />} />
      </Routes>
    </Router>
  )
}
export default App


 /*<div className="min-h-screen flex items-center justify-center p-4 writer:bg-gradient-to-br from-purple-500 to-pink-500">
      <Backlight blur={40} className="w-full max-w-2xl">
        <div className="relative aspect-video w-full">
          <iframe
            className="absolute inset-0 w-full h-full rounded-xl"
            src="https://www.youtube.com/embed/WTJSt4wP2ME"
            title="K'NAAN - Wavin' Flag (Coca-Cola Celebration Mix)"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </Backlight>
    </div>*/ 