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
        <img
          src={logo}
          alt="Demton's Spa and Beauty Place logo"
          className="logo"
        />
        <h1>Demton's Spa and Beauty Place</h1>
        <p>Luxury Skin & Body Wellness</p>
        <p>Relax • Rejuvenate • Glow</p>
      </main>
    </>
  )
}

export default App