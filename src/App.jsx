import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LoadingScreen from './components/ui/LoadingScreen'
import PageReveal from './components/ui/PageReveal'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Gallery from './pages/Gallery'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.28 },
  },
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/gallery"  element={<Gallery />} />
          <Route path="/catalog"  element={<Catalog />} />
          <Route path="/contact"  element={<Contact />} />
        </Routes>
        <Footer />
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  // Phase 1 — branded loading screen (logo + progress bar)
  const [loading,   setLoading]   = useState(true)
  // Phase 2 — panel-slide reveal (only once per session)
  const [revealing, setRevealing] = useState(() => {
    return !sessionStorage.getItem('akr-revealed')
  })

  // Start phase 1 timer
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2100)
    return () => clearTimeout(timer)
  }, [])

  const handleRevealComplete = () => {
    sessionStorage.setItem('akr-revealed', '1')
    setRevealing(false)
  }

  return (
    <BrowserRouter>
      <ScrollToTop />

      {/* Phase 1 — Loading screen */}
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {/* Phase 2 — Panel-slide reveal (over the already-rendered content) */}
      {!loading && revealing && (
        <PageReveal onComplete={handleRevealComplete} />
      )}

      {/* Main site — renders immediately but is revealed by the panels */}
      {!loading && (
        <>
          <Navbar />
          <AnimatedRoutes />
        </>
      )}
    </BrowserRouter>
  )
}
