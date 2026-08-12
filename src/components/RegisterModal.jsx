import { useState, useEffect, useRef } from 'react'
import { User, Check } from 'lucide-react'

export default function RegisterModal({ phone, onSubmit, onCancel, isLoading }) {
  const [name, setName] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit(name.trim())
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>New Visitor</h2>
          <p>We don't recognize {phone}. Please enter your name to register.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name" className="input-label">Full Name</label>
            <User className="input-icon" size={18} />
            <input
              ref={inputRef}
              id="name"
              type="text"
              className="input-field"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <div className="modal-actions">
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: 'auto' }}
              disabled={isLoading || !name.trim()}
            >
              {isLoading ? <div className="spinner"></div> : <><Check size={18} /> Register</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
