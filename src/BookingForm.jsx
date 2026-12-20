import { useState } from 'react'
import { priceGroups } from './PriceList.jsx'

function BookingForm() {
  const [choice, setChoice] = useState('')

  // Put all services in one list, without the "+" extras
  const options = priceGroups.flatMap(([group, items]) =>
    items
      .filter(([, price]) => !price.startsWith('+'))
      .map(([name, price]) => ({ id: `${group}: ${name}`, price }))
  )

  const selected = options.find((item) => item.id === choice)

  // "20K" becomes 20000, then we take half for the deposit
  const deposit = selected && (Number(selected.price.match(/\d+/)[0]) * 1000) / 2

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

      {selected && (
        <p>
          Price: {selected.price} <br />
          Deposit (50%): {selected.price.startsWith('From') && 'from '}
          ₦{deposit.toLocaleString()}
        </p>
      )}
    </section>
  )
}

export default BookingForm