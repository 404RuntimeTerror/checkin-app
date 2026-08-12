import { useState, useEffect, useCallback } from 'react'
import { Users, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from './lib/supabase'
import CheckInForm from './components/CheckInForm'
import RegisterModal from './components/RegisterModal'
import './index.css'

function App() {
  const [totalCount, setTotalCount] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState(null)
  
  // Modal state
  const [showModal, setShowModal] = useState(false)
  const [pendingPhone, setPendingPhone] = useState('')

  // Fetch initial count
  const fetchCount = useCallback(async () => {
    try {
      const { count, error } = await supabase
        .from('check_ins')
        .select('*', { count: 'exact', head: true })
      
      if (error) throw error
      if (count !== null) setTotalCount(count)
    } catch (err) {
      console.error('Error fetching count:', err)
      showAlert('error', 'Failed to load total check-ins.')
    }
  }, [])

  useEffect(() => {
    fetchCount()
  }, [fetchCount])

  const showAlert = (type, message) => {
    setAlert({ type, message })
    setTimeout(() => setAlert(null), 5000)
  }

  const handlePhoneSubmit = async (phone) => {
    setIsLoading(true)
    setAlert(null)
    try {
      // Check if phone exists
      const { data, error } = await supabase
        .from('check_ins')
        .select('name')
        .eq('phone_number', phone)
        .maybeSingle()

      if (error) throw error

      if (data) {
        // User exists, they are checked in!
        showAlert('success', `Welcome back, ${data.name}! Checked in successfully.`)
        // In a real app we might insert a new log record, but based on the schema, 
        // if they are checking in again, they might just be confirming their presence.
        // Wait, the prompt says: "enforce uniqueness to avoid duplicate entries for the same person".
        // So they only get inserted once, and if they exist, we just display their name.
      } else {
        // User doesn't exist, show register modal
        setPendingPhone(phone)
        setShowModal(true)
      }
    } catch (err) {
      console.error('Error during check-in:', err)
      showAlert('error', 'An error occurred during check-in.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegisterSubmit = async (name) => {
    setIsLoading(true)
    try {
      // Insert new user
      const { error } = await supabase
        .from('check_ins')
        .insert([{ phone_number: pendingPhone, name }])

      if (error) {
        if (error.code === '23505') { // Unique violation
          showAlert('error', 'This phone number is already registered.')
        } else {
          throw error
        }
      } else {
        showAlert('success', `Welcome, ${name}! You are now checked in.`)
        setTotalCount(prev => prev + 1)
        setShowModal(false)
        setPendingPhone('')
      }
    } catch (err) {
      console.error('Error registering:', err)
      showAlert('error', 'Failed to register. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-container">
      <div className="glass-card">
        <h1>Check In</h1>
        
        <div className="stats-container">
          <div className="stat-badge">
            <Users size={16} />
            <span>{totalCount} Total Visitor{totalCount !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {alert && (
          <div className={`alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`}>
            {alert.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            {alert.message}
          </div>
        )}

        <CheckInForm 
          onSubmit={handlePhoneSubmit} 
          isLoading={isLoading && !showModal} 
        />
      </div>

      {showModal && (
        <RegisterModal
          phone={pendingPhone}
          onSubmit={handleRegisterSubmit}
          onCancel={() => {
            setShowModal(false)
            setPendingPhone('')
          }}
          isLoading={isLoading}
        />
      )}
    </div>
  )
}

export default App
