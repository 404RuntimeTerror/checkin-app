import { useState } from 'react'
import { Phone, ArrowRight } from 'lucide-react'

export default function CheckInForm({ onSubmit, isLoading }) {
  const [phone, setPhone] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!phone.trim()) return
    onSubmit(phone.trim())
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="phone" className="input-label">Phone Number</label>
        <Phone className="input-icon" size={18} />
        <input
          id="phone"
          type="tel"
          className="input-field"
          placeholder="(555) 123-4567"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      <button 
        type="submit" 
        className="btn-primary" 
        disabled={isLoading || !phone.trim()}
      >
        {isLoading ? (
          <div className="spinner"></div>
        ) : (
          <>
            Check In <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  )
}
