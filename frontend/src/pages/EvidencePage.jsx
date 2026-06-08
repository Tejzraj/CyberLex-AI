import { useState } from 'react'
import axios from 'axios'

export default function EvidencePage() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleUpload(event) {
    event.preventDefault()
    if (!file) return
    const upload = new FormData()
    upload.append('file', file)
    upload.append('language', 'en')
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:8000/ocr/upload', upload, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
        },
      })
      setResult(response.data.analysis)
    } catch (error) {
      setResult({ summary: 'Unable to analyze evidence at this time.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-2xl font-semibold text-white">Evidence Analyzer</h2>
        <p className="mt-2 text-slate-300">Upload screenshots or document images to extract text and automatically detect suspicious fraud patterns.</p>
      </div>
      <form onSubmit={handleUpload} className="glass-card p-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <input type="file" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white" />
          <button type="submit" disabled={loading} className="rounded-3xl bg-cyan-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? 'Uploading...' : 'Analyze File'}
          </button>
        </div>
      </form>
      {result && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white">Analysis Summary</h3>
          <p className="mt-3 text-slate-300">{result.summary}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Fraud score</p>
              <p className="mt-2 text-3xl font-semibold text-white">{result.fraud_score ?? 'N/A'}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Verdict</p>
              <p className="mt-2 text-3xl font-semibold text-white">{result.verdict ?? 'N/A'}</p>
            </div>
          </div>
          <div className="mt-4 rounded-3xl bg-slate-950/80 p-4 text-slate-300">
            <p className="font-semibold text-white">Extracted evidence</p>
            <pre className="mt-3 whitespace-pre-wrap text-sm leading-6">{result.ocr_text ?? 'No text extracted yet.'}</pre>
          </div>
        </div>
      )}
    </div>
  )
}
