import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { validatePhone } from '../utils/validatePhone.js'

export default function Login(){
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()
  const { login } = useAuth()
  const DEMO = '+254712345678'

  function onSubmit(e){
    e.preventDefault()
    if(!validatePhone(phone)){ setError('Enter phone like +254XXXXXXXXX'); return }
    if(phone !== DEMO){ setError('Invalid phone'); return }
    login()
    nav('/', { replace: true })
  }

  return (
    <main className="center">
      <form className="card" onSubmit={onSubmit}>
        <h1>Login</h1>
        <input
          placeholder="+254712345678"
          value={phone}
          onChange={e => { setPhone(e.target.value); setError('') }}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </main>
  )
}
