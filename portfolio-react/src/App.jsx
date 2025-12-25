import { useEffect, useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './style.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import NewsPage from './pages/NewsPage'
import ProjectDetail from './pages/ProjectDetail'
import ProjectsPage from './pages/ProjectsPage'

// Component to handle scroll animations
function ScrollAnimationHandler() {
  const location = useLocation()

  const initScrollAnimations = useCallback(() => {
    const fadeElements = document.querySelectorAll('.fade-in:not(.visible)')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    })

    fadeElements.forEach(el => observer.observe(el))

    return observer
  }, [])

  useEffect(() => {
    // Initial setup with delay to ensure DOM is ready
    const timer = setTimeout(() => {
      initScrollAnimations()
    }, 200)

    // Also watch for new elements being added to DOM
    const mutationObserver = new MutationObserver(() => {
      initScrollAnimations()
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    })

    return () => {
      clearTimeout(timer)
      mutationObserver.disconnect()
    }
  }, [location, initScrollAnimations])

  return null
}

function App() {
  return (
    <Router>
      <div className="app" data-theme="dark">
        <ScrollAnimationHandler />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/:projectId" element={<ProjectDetail />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
