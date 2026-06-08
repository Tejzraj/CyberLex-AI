import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const items = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Chatbot', path: '/chat' },
  { label: 'Evidence', path: '/evidence' },
  { label: 'Legal Docs', path: '/legal' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Admin', path: '/admin' },
]

export default function Sidebar() {
  const location = useLocation()
  return (
    <motion.aside
      className="glass-card basis-80 space-y-6 p-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Workspace</p>
        <h2 className="text-xl font-semibold">CyberLex Controls</h2>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block rounded-2xl px-4 py-3 text-sm transition ${location.pathname === item.path ? 'bg-cyan-500/20 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </motion.aside>
  )
}
