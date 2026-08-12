import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { supabase } from '../supabase'
import App from '../App'

// Mock the supabase client
vi.mock('../supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        maybeSingle: vi.fn(() => Promise.resolve({ data: null, error: null }))
      })),
      insert: vi.fn(() => Promise.resolve({ error: null }))
    }))
  }
}))

describe('CheckInApp', () => {
  it('renders the check-in form', () => {
    render(<App />)
    expect(screen.getByText('Check In')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('(555) 123-4567')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Check In' })).toBeInTheDocument()
  })

  it('shows success alert when user is already checked in', async () => {
    // Mock existing user
    supabase.from.mockImplementationOnce(() => ({
      select: () => ({
        maybeSingle: () => Promise.resolve({
          data: { name: 'John Doe' },
          error: null
        })
      })
    }))

    render(<App />)
    
    const phoneInput = screen.getByPlaceholderText('(555) 123-4567')
    const checkInButton = screen.getByRole('button', { name: 'Check In' })
    
    fireEvent.change(phoneInput, { target: { value: '(555) 123-4567' } })
    fireEvent.click(checkInButton)
    
    await waitFor(() => {
      expect(screen.getByText('Welcome back, John Doe!')).toBeInTheDocument()
    })
  })

  it('shows register modal when user is not checked in', async () => {
    // Mock new user
    supabase.from.mockImplementationOnce(() => ({
      select: () => ({
        maybeSingle: () => Promise.resolve({ data: null, error: null })
      }),
      insert: () => Promise.resolve({ error: null })
    }))

    render(<App />)
    
    const phoneInput = screen.getByPlaceholderText('(555) 123-4567')
    const checkInButton = screen.getByRole('button', { name: 'Check In' })
    
    fireEvent.change(phoneInput, { target: { value: '(555) 123-4567' } })
    fireEvent.click(checkInButton)
    
    await waitFor(() => {
      expect(screen.getByText('New Visitor')).toBeInTheDocument()
    })
  })
})