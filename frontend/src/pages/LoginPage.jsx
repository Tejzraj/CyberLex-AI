import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleLogin(event) {
    event.preventDefault()
    setError('')
    try {
      const payload = new URLSearchParams()
      payload.append('username', email)
      payload.append('password', password)
      const response = await axios.post('http://localhost:8000/auth/token', payload, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      })
      localStorage.setItem('token', response.data.access_token)
      navigate('/dashboard')
    } catch (err) {
      setError('Invalid credentials or server unavailable.')
    }
  }

  return (
    <div className="space-y-8">
      <div className="glass-card p-8">
        <h2 className="text-2xl font-semibold text-white">Sign in to CyberLex AI</h2>
        <p className="mt-2 text-slate-300">Use JWT login to access AI workflows, evidence upload, and admin insights.</p>
      </div>
      <form onSubmit={handleLogin} className="glass-card p-8 space-y-5">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Email"
          className="w-full rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none focus:border-cyan-400"
          required
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          className="w-full rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none focus:border-cyan-400"
          required
        />
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <button type="submit" className="w-full rounded-3xl bg-cyan-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Login</button>
      </form>
    </div>
  )
}
