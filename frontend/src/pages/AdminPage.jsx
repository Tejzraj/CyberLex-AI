import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminPage() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await axios.get('http://localhost:8000/admin/stats', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
        })
        setStats(response.data)
      } catch (err) {
        setError('Unable to retrieve admin stats. Ensure you are logged in as admin.')
      }
    }
    fetchStats()
  }, [])

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-2xl font-semibold text-white">Admin Dashboard</h2>
        <p className="mt-2 text-slate-300">Authorized admin insights on platform usage and incident flow.</p>
      </div>
      {error && <div className="glass-card p-6 text-rose-300">{error}</div>}
      {stats ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="glass-card p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{key.replace('_', ' ')}</p>
              <p className="mt-4 text-4xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-6 text-slate-300">Loading admin metrics...</div>
      )}
    </div>
  )
}
