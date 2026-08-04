import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Button from './components/Button'
import { api } from './api'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForgotHint, setShowForgotHint] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await api.post('/user/login', { email, password })
      const { token, user } = response.data
      localStorage.setItem('token', token)
      onLogin(user)
      navigate('/home', { replace: true })
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please try again.'
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-backdrop relative flex min-h-screen items-center justify-center p-6 auth-page">
      <div className="auth-glow" aria-hidden="true" />
      <div className="auth-glow-second" aria-hidden="true" />

      <form
        onSubmit={handleLogin}
        className="auth-card w-full max-w-md rounded-[24px] p-6 sm:p-12"
      >
        <div className="mb-10 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#2a75ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <i className="fa-solid fa-shield-halved text-2xl"></i>
          </div>
        </div>

        {error && (
          <p role="alert" className="auth-error">
            {error}
          </p>
        )}

        <label htmlFor="login-email" className="auth-label">
          Email Address
        </label>
        <input
          id="login-email"
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={isLoading}
          autoComplete="email"
          className="auth-input mb-7"
        />

        <label htmlFor="login-password" className="auth-label">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={isLoading}
          autoComplete="current-password"
          className="auth-input mb-8"
        />

        <div className="mb-8 flex items-center justify-between text-xs text-[#b3b7bd]">
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
            <input type="checkbox" defaultChecked className="accent-[#2a75ff]" /> Remember me
          </label>
          <button
            type="button"
            onClick={() => setShowForgotHint((v) => !v)}
            aria-expanded={showForgotHint}
            className="inline-flex min-h-[44px] cursor-pointer items-center border-none bg-transparent px-3 py-2 font-medium text-[#2a75ff] hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {showForgotHint && (
          <p className="mb-8 rounded-xl bg-white/5 px-4 py-3 text-center text-sm text-[#b3b7bd]">
            Contact your system administrator to reset your password.
          </p>
        )}

        <Button isLoading={isLoading}>Sign In</Button>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
          <Link to="/" className="text-xs text-[#b3b7bd] transition-colors hover:text-white">
            <i className="fa-solid fa-arrow-left mr-2"></i>Back to home
          </Link>
          <p className="text-sm text-[#b3b7bd]">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-[#2a75ff] transition-colors hover:text-[#5b96ff]">
              Register
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}
