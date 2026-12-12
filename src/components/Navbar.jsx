import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logoMark from '../assets/logo-mark.png'
import './Navbar.css'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButton = useRef(null)
  const closeMenu = () => setMobileOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // While the menu is open, a tap anywhere else or the Escape key closes it.
  useEffect(() => {
    if (!mobileOpen) return
    const onPointerDown = (e) => {
      if (!e.target.closest('.mobile-menu, .hamburger')) setMobileOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <img src={logoMark} alt="" className="navbar-logo-img" />
          <span className="navbar-logo-words">
            <span className="navbar-logo-name">Assurance</span>
            <span className="navbar-logo-tagline">Residential Services</span>
          </span>
        </Link>

        <div className="navbar-links">
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`navbar-link${location.pathname === path ? ' active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </div>

        <Link to="/join-our-team" className="btn-primary navbar-cta">
          Join Our Team
        </Link>

        <button
          ref={menuButton}
          className={`hamburger${mobileOpen ? ' open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={closeMenu}
                className={`mobile-link${location.pathname === path ? ' active' : ''}`}
              >
                {label}
              </Link>
            ))}
            <Link to="/join-our-team" onClick={closeMenu} className="btn-primary mobile-cta">
              Join Our Team
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
