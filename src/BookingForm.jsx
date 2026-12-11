import { useState } from 'react'

const options = [
  { name: 'Basic Facial', price: 20000 },
  { name: 'Relaxation Massage', price: 30000 },
  { name: 'Swedish Massage', price: 35000 },
  { name: 'Body Scrub', price: 30000 },
  { name: 'Teeth Whitening', price: 35000 },
]

function BookingForm() {
  const [choice, setChoice] = useState('')
  const selected = options.find((item) => item.name === choice)

  return (
    <section id="booking">
      <h2>Book an Appointment</h2>

      <label>
        Choose a service
        <select value={choice} onChange={(e) => setChoice(e.target.value)}>
          <option value="">-- Select --</option>
          {options.map((item) => (
            <option key={item.name} value={item.name}>{item.name}</option>
          ))}
        </select>
      </label>

      {selected && (
        <p>
          Price: ₦{selected.price.toLocaleString()} <br />
          Deposit (50%): ₦{(selected.price / 2).toLocaleString()}
        </p>
      )}
    </section>
  )
}

export default BookingForm