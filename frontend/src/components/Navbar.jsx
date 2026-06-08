import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <motion.header
      className="glass-card sticky top-4 z-20 mx-auto mb-6 flex max-w-[1600px] items-center justify-between gap-4 px-6 py-4 backdrop-blur-xl"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <p className="text-sky-300 text-xs uppercase tracking-[0.3em]">CyberLex AI</p>
        <h1 className="text-2xl font-semibold text-white">Intelligent Prevention & Legal Defense</h1>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-300">
        <Link to="/" className="hover:text-white">Home</Link>
        <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
        <Link to="/chat" className="hover:text-white">Chatbot</Link>
      </div>
    </motion.header>
  )
}
