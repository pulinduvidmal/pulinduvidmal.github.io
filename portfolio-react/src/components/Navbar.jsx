import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark')
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const theme = isDark ? 'dark' : 'light'
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [isDark])

    const toggleTheme = () => setIsDark(!isDark)

    const isHome = location.pathname === '/'

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <Link to="/" className="nav-logo">
                    <span className="logo-text">P</span><span className="logo-accent">V</span>
                </Link>

                <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                    {[['news', 'News'], ['experience', 'Research'], ['projects', 'Projects'], ['skills', 'Skills'], ['contact', 'Contact']].map(([id, label]) => (
                        <li key={id}>
                            {isHome
                                ? <a href={`#${id}`} className="nav-link">{label}</a>
                                : <Link to={`/#${id}`} className="nav-link">{label}</Link>}
                        </li>
                    ))}
                    <li>
                        <a href="/CV_Pulindu_Vidmal_.pdf" className="nav-link" target="_blank" rel="noopener noreferrer">CV</a>
                    </li>
                </ul>

                <div className="nav-actions">
                    <button className="theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isDark ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            )}
                        </svg>
                    </button>

                    <button
                        className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        aria-label="Toggle menu"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
