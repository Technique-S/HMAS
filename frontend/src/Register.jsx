import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import Button from './components/Button'

const Register = ({ setIsAuthenticated }) => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (password !== confirm) {
      setError('Passwords do not match.')
      setIsLoading(false)
      return
    }

    try {
      const response = await axios.post('http://localhost:5000/user/register', {
        name,
        email,
        password,
        role: 'user',
        isVerified: false,
        accountStatus: 'active',
      })
      const { token } = response.data
      localStorage.setItem('token', token)
      setIsAuthenticated(true)
      navigate('/home', { replace: true })
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.'
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-sm rounded-2xl bg-white/10 p-8 shadow-2xl backdrop-blur-lg border border-white/10"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-white">Sign Up</h2>

        {error && (
          <p className="mb-4 rounded-lg bg-red-500/20 px-4 py-2 text-center text-sm text-red-300 border border-red-500/30">
            {error}
          </p>
        )}

        <input
          type="text"
          placeholder="Username"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={isLoading}
          className="mb-3 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition-all duration-200 focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/30 disabled:opacity-50"
        />

        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={isLoading}
          className="mb-3 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition-all duration-200 focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/30 disabled:opacity-50"
        />

        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={isLoading}
          className="mb-3 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition-all duration-200 focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/30 disabled:opacity-50"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          required
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          disabled={isLoading}
          className="mb-3 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition-all duration-200 focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/30 disabled:opacity-50"
        />

        <Button isLoading={isLoading}>Submit & Grant Access</Button>

        <p className="mt-4 text-center text-sm text-white/60">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[#3b82f6] transition-colors hover:text-[#60a5fa]">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Register
