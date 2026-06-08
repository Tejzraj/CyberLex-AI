import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-slate-900/80 p-10 shadow-glow">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-cyan-300 uppercase tracking-[0.3em]">CyberLex AI</p>
            <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Next-gen cybercrime detection, legal guidance, and evidence workflow.</h1>
            <p className="mt-6 max-w-xl text-slate-300">Empower your team with AI-powered phishing detection, OCR-based evidence analysis, compliance retrieval, and complaint generation for modern cybercrime prevention.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/dashboard" className="inline-flex items-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Open Dashboard</Link>
              <Link to="/chat" className="inline-flex items-center rounded-full border border-white/10 px-6 py-3 text-sm text-white transition hover:bg-white/5">Start Chat</Link>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Live Insights</p>
            <div className="mt-6 grid gap-4">
              <div className="rounded-3xl bg-slate-950/80 p-5 shadow-lg">
                <p className="text-sm text-slate-400">Threat score</p>
                <p className="mt-2 text-3xl font-semibold text-white">92%</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 shadow-lg">
                <p className="text-sm text-slate-400">Legal retrieval</p>
                <p className="mt-2 text-3xl font-semibold text-white">31 Sections</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'AI Legal Chat', description: 'Cybercrime and IT Act guidance in English, Hindi, and Kannada.' },
          { title: 'Scam Detection', description: 'Analyze URLs, messages and classify phishing risk.' },
          { title: 'FIR Builder', description: 'Generate polished complaint drafts and downloadable reports.' },
        ].map((card) => (
          <div key={card.title} className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white">{card.title}</h3>
            <p className="mt-3 text-slate-300">{card.description}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
