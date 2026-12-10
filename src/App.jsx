import { useState } from 'react'
import './App.css'
import logo from './demtons-logo.jpg'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="navbar">
        <a href="#home" className="nav-brand">
          <img src={logo} alt="Demton's Spa logo" className="nav-logo" />
          <span>Demton's Spa</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="#book" className="book-link" onClick={() => setMenuOpen(false)}>Book Now</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <p className="hero-label">Demton's Spa and Beauty Place</p>
          <h1>Luxury Skin & Body Wellness</h1>
          <p className="hero-slogan">Relax • Rejuvenate • Glow</p>

          <div className="hero-buttons">
            <a href="#book" className="button primary">Book Now</a>
            <a href="#services" className="button">View Services</a>
          </div>
        </section>
      </main>
    </>
  )
}

export default App