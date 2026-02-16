import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimationProvider } from './context/AnimationContext'
import Cursor from './components/Cursor'
import NavSticky from './components/NavSticky'
import Home from './pages/Home'
import Personal from './pages/Personal'

function ReloadHandler() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Force reset to home and top on initial mount/reload
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = 'manual'
    }

    // Always navigate back to root on reload
    navigate('/', { replace: true })
    window.scrollTo(0, 0)
  }, []) // Empty dependency array ensures this only runs once on app start

  return null
}

export default function App() {
  return (
    <AnimationProvider>
      <Router>
        <ReloadHandler />
        <div className="min-h-screen bg-brand-dark text-brand-white selection:bg-white selection:text-black">
          <Cursor />
          <NavSticky />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/personal" element={<Personal />} />
          </Routes>
        </div>
      </Router>
    </AnimationProvider>
  )
}
