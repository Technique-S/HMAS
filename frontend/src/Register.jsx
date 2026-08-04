import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Button from './components/Button'
import { api } from './api'

const Register = ({ onLogin }) => {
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
      const response = await api.post('/user/register', {
        name,
        email,
        password,
        role: 'user',
        isVerified: false,
        accountStatus: 'active',
      })
      const { token, user } = response.data
      localStorage.setItem('token', token)
      onLogin(user)
      navigate('/home', { replace: true })
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.'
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
        onSubmit={handleRegister}
        className="auth-card w-full max-w-md rounded-[24px] p-6 sm:p-12"
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#2a75ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <i className="fa-solid fa-shield-halved text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-white">Create Account</h2>
          <p className="mt-1 text-sm text-[#b3b7bd]">Sign up for your Harm Aware System account</p>
        </div>

        {error && (
          <p role="alert" className="auth-error">
            {error}
          </p>
        )}

        <label htmlFor="register-name" className="auth-label">
          Username
        </label>
        <input
          id="register-name"
          type="text"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={isLoading}
          autoComplete="name"
          className="auth-input mb-7"
        />

        <label htmlFor="register-email" className="auth-label">
          Email Address
        </label>
        <input
          id="register-email"
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={isLoading}
          autoComplete="email"
          className="auth-input mb-7"
        />

        <label htmlFor="register-password" className="auth-label">
          Password
        </label>
        <input
          id="register-password"
          type="password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={isLoading}
          autoComplete="new-password"
          className="auth-input mb-7"
        />

        <label htmlFor="register-confirm" className="auth-label">
          Confirm Password
        </label>
        <input
          id="register-confirm"
          type="password"
          required
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          disabled={isLoading}
          autoComplete="new-password"
          className="auth-input mb-8"
        />

        <Button isLoading={isLoading}>Create Account</Button>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
          <Link to="/" className="text-xs text-[#b3b7bd] transition-colors hover:text-white">
            <i className="fa-solid fa-arrow-left mr-2"></i>Back to home
          </Link>
          <p className="text-sm text-[#b3b7bd]">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#2a75ff] transition-colors hover:text-[#5b96ff]">
              Sign in
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}

export default Register