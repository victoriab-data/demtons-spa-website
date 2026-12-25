import { useState } from 'react'
import './App.css'
import logo from './demtons-logo.jpg'
import PriceList from './PriceList.jsx'
import BookingInfo from './BookingInfo.jsx'
import BookingForm from './BookingForm.jsx'
import Welcome from './Welcome.jsx'
import facials from './assets/facials.png'
import massage from './assets/massage.png'
import bodywash from './assets/bodywash.png'
import nails from './assets/nails.png'
import teeth from './assets/teeth.png'
import waxing from './assets/waxing.png'
const whatsapp =
  "https://wa.me/2348167015937?text=Hello%20Demton's%20Spa%2C%20I%20would%20like%20to%20book%20an%20appointment."

const services = [
  { name: 'Facials', image: facials, text: 'Care for fresh, glowing skin.', price: '₦20,000' },
  { name: 'Massage', image: massage, text: 'Unwind and ease body tension.', price: '₦30,000' },
  { name: 'Body Wash', image: bodywash, text: 'Scrubs, washes and polish for smooth skin.', price: '₦30,000' },
  { name: 'Manicure & Pedicure', image: nails, text: 'Neat, pampered hands and feet.', price: '₦5,000' },
  { name: 'Teeth Care', image: teeth, text: 'Whitening, scaling and polish.', price: '₦35,000' },
  { name: 'Waxing', image: waxing, text: 'Face and body hair removal.', price: '₦10,000' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Welcome />    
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
          <a href={whatsapp} target="_blank" rel="noreferrer" className="book-link" onClick={() => setMenuOpen(false)}>Book Now</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <p className="hero-label">Demton's Spa and Beauty Place</p>
          <h1>Luxury Skin<br />& Body Wellness</h1>
          <p className="hero-slogan">Relax • Rejuvenate • Glow</p>

          <div className="hero-buttons">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="button primary">Book Now</a>
            <a href="#services" className="button">View Services</a>
          </div>
        </section>
        <section id="mobile-spa" className="mobile-spa">
  <h2>We Come To You</h2>
  <p>Enjoy your spa treatment wherever you are.</p>

  <div className="mobile-boxes">
    <div className="mobile-box">
      <h3>Home Service</h3>
      <p>Relax and be pampered in your own home.</p>
    </div>
    <div className="mobile-box">
      <h3>Hotel Spa</h3>
      <p>Staying at a hotel? We bring the spa to you.</p>
    </div>
  </div>

  <p>Mobile service: 24 hours • Walk-ins close at 9 PM</p>
  <a className="mobile-button" href={whatsapp} target="_blank" rel="noreferrer">
    Book on WhatsApp
  </a>
</section>

        <section id="services" className="services">
          <h2>Our Services</h2>
          <div className="cards">
            {services.map((service) => (
              <article key={service.name} className="card">
<img src={service.image} alt={service.name} className="card-image" />                
                <h3>{service.name}</h3>
                <p>{service.text}</p>
                <p className="price">From {service.price}</p>
              </article>
            ))}
          </div>
                    <PriceList />
                    <BookingInfo />
                    <BookingForm />
        </section>
        <section id="about" className="about">
  <h2>About Us</h2>
  <p>
    Demton's Spa and Beauty Place is a beauty and wellness spa in Ikotun, Lagos.
    We offer facials, massage, body treatments, nail care, teeth whitening,
    waxing and more.
  </p>
  <p>
    Visit us at the spa, or book us for home service or hotel spa.
    Relax • Rejuvenate • Glow.
  </p>
</section>

        <section id="contact" className="contact">
          <h2>Contact Us</h2><p>
  A deposit is paid by bank transfer.
  We send account details only from our WhatsApp, 08167015937.
  We never ask for your PIN, OTP or card details.
</p>
          
          <div className="contact-details">
            <div>
              <h3>Visit Us</h3>
              <p>No. 1 Audu Street, Second Junction, Governor Road, Ikotun, Lagos</p>
            </div>
            <div>
              <h3>Opening Hours</h3>
              <p>Walk-in: 8 AM to 9 PM</p>
              <p>Mobile services: 24 hours</p>
            </div>
            <div>
              <h3>Reach Us</h3>
              <p>Call: <a href="tel:+2348167015937">08167015937</a> / <a href="tel:+2348144074843">08144074843</a></p>
              <p>WhatsApp: <a href={whatsapp} target="_blank" rel="noreferrer">08167015937</a></p>
              <p>Email: <a href="mailto:demtonspa@gmail.com">demtonspa@gmail.com</a></p>
            </div>
          </div>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="button primary">Book on WhatsApp</a>
        </section>
      </main>
    </>
  )
}

export default App