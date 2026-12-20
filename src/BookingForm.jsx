import { useState } from 'react'
import { priceGroups } from './PriceList.jsx'

function BookingForm() {
  const [choice, setChoice] = useState('')
  const [place, setPlace] = useState('In-spa')
  const [address, setAddress] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  // Today's date, so customers cannot pick a day that has passed
  const today = new Date().toISOString().split('T')[0]

  // Put all services in one list, without the "+" extras
  const options = priceGroups.flatMap(([group, items]) =>
    items
      .filter(([, price]) => !price.startsWith('+'))
      .map(([name, price]) => ({ id: `${group}: ${name}`, price }))
  )

  const selected = options.find((item) => item.id === choice)

  // "20K" becomes 20000, then we take half for the deposit
  const deposit = selected && (Number(selected.price.match(/\d+/)[0]) * 1000) / 2
  const depositText = selected
    ? `${selected.price.startsWith('From') ? 'from ' : ''}₦${deposit.toLocaleString()}`
    : ''

  function sendBooking() {
    // Check that everything is filled in
    if (!selected || !date || !time || !name.trim() || !phone.trim()) {
      setError('Please fill in the service, date, time, name and phone number.')
      return
    }
    if (place !== 'In-spa' && !address.trim()) {
      setError('Please enter your address for home or hotel service.')
      return
    }
    setError('')

    // Build the WhatsApp message
    const lines = [
      "Hello Demton's Spa, I would like to book an appointment.",
      '',
      `Service: ${selected.id}`,
      `Price: ${selected.price}`,
      `Deposit (50%): ${depositText}`,
      `Where: ${place}`,
      place !== 'In-spa' ? `Address: ${address}` : null,
      `Date: ${date}`,
      `Time: ${time}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
    ].filter((line) => line !== null)

    const link =
      'https://wa.me/2348167015937?text=' + encodeURIComponent(lines.join('\n'))
    window.open(link, '_blank')
  }

  return (
    <section id="booking">
      <h2>Book an Appointment</h2>

      <label>
        Choose a service
        <select value={choice} onChange={(e) => setChoice(e.target.value)}>
          <option value="">-- Select --</option>
          {options.map((item) => (
            <option key={item.id} value={item.id}>{item.id}</option>
          ))}
        </select>
      </label>

      <label>
        Where do you want the service?
        <select value={place} onChange={(e) => setPlace(e.target.value)}>
          <option>In-spa</option>
          <option>Home service</option>
          <option>Hotel spa</option>
        </select>
      </label>

      {place !== 'In-spa' && (
        <label>
          Your address
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full address"
          />
        </label>
      )}

      <label>
        Date
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      <label>
        Time
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </label>

      <label>
        Your name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </label>

      <label>
        Phone number
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 08012345678"
        />
      </label>

      {selected && (
        <p>
          Price: {selected.price} <br />
          Deposit (50%): {depositText}
        </p>
      )}

      {error && <p className="form-error">{error}</p>}

      <button type="button" className="button primary" onClick={sendBooking}>
        Send Booking on WhatsApp
      </button>
    </section>
  )
}

export default BookingForm