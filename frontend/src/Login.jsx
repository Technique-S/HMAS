import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import Button from './components/Button'

export default function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await axios.post('http://localhost:5000/user/login', { email, password })
      const { token, user } = response.data
      localStorage.setItem('token', token)
      setIsAuthenticated(true)
      navigate('/home', { replace: true })
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please try again.'
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm rounded-2xl bg-white/10 p-8 shadow-2xl backdrop-blur-lg border border-white/10"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-white">Sign In</h2>

        {error && (
          <p className="mb-4 rounded-lg bg-red-500/20 px-4 py-2 text-center text-sm text-red-300 border border-red-500/30">
            {error}
          </p>
        )}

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

        <Button isLoading={isLoading}>Submit & Grant Access</Button>

        <p className="mt-4 text-center text-sm text-white/60">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-[#3b82f6] transition-colors hover:text-[#60a5fa]">
            Register now
          </Link>
        </p>
      </form>
    </div>
  )
}
