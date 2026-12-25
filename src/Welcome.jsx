import { useState } from 'react'

const styles = `
.welcome {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
  background: #5c0f33;
  animation: welcomeOut 0.8s ease 2.6s forwards;
}
.welcome h2 {
  margin: 0 0 12px;
  color: white;
  font-size: clamp(2rem, 8vw, 3.5rem);
  animation: welcomeUp 1s ease both;
}
.welcome p {
  margin: 0;
  color: #d4af37;
  font-size: clamp(1rem, 4.5vw, 1.5rem);
  animation: welcomeUp 1s ease 0.7s both;
}
@keyframes welcomeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes welcomeOut {
  to { opacity: 0; visibility: hidden; }
}
`

function Welcome() {
  const [show, setShow] = useState(true)

  if (!show) return null

  return (
    <div
      className="welcome"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setShow(false)
      }}
    >
      <style>{styles}</style>
      <h2>Welcome to Demton's Spa</h2>
      <p>Luxury Skin & Body Wellness</p>
    </div>
  )
}

export default Welcome