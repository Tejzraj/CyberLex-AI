import { useState } from 'react'
import axios from 'axios'

export default function ChatbotPage() {
  const [message, setMessage] = useState('')
  const [language, setLanguage] = useState('en')
  const [chatLog, setChatLog] = useState([])
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!message.trim()) return
    setLoading(true)
    const userMessage = { role: 'user', text: message }
    setChatLog((prev) => [...prev, userMessage])
    try {
      const response = await axios.post('http://localhost:8000/ai/chat', {
        message,
        language,
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
      })
      setChatLog((prev) => [...prev, { role: 'assistant', text: response.data.answer }])
    } catch (error) {
      setChatLog((prev) => [...prev, { role: 'assistant', text: 'Unable to reach CyberLex AI backend.' }])
    } finally {
      setLoading(false)
      setMessage('')
    }
  }

  async function handleVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Voice input is not supported by your browser.')
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = language
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setMessage(transcript)
    }
    recognition.onerror = () => {
      alert('Voice recognition failed. Please try again.')
    }
    recognition.start()
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-2xl font-semibold text-white">CyberLex Assistant</h2>
        <p className="mt-2 text-slate-300">Ask questions about cybercrime, IT Act compliance, fraud evidence, and FIR drafting.</p>
      </div>
      <div className="glass-card p-6">
        <div className="space-y-4">
          {chatLog.length === 0 ? (
            <p className="text-slate-400">Start by typing your question or tap voice input for multilingual assistance.</p>
          ) : (
            chatLog.map((entry, index) => (
              <div key={index} className={`rounded-3xl p-4 ${entry.role === 'user' ? 'bg-slate-800 text-cyan-200' : 'bg-slate-900 text-slate-100'}`}>
                <p className="font-semibold uppercase tracking-[0.18em] text-xs text-slate-400">{entry.role}</p>
                <p className="mt-2">{entry.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="glass-card p-6">
        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-[1fr_auto]">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your legal or scam query..."
              className="flex-1 rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none focus:border-cyan-400"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleVoiceInput}
                className="rounded-3xl border border-white/10 bg-slate-900 px-5 py-3 text-sm text-white transition hover:border-cyan-400"
              >
                Voice Input
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Send'}
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none focus:border-cyan-400"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="kn">Kannada</option>
            </select>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-slate-300">
              <p className="text-sm">Speech support uses browser voice recognition.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
