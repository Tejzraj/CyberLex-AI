const analytics = [
  { label: 'Phishing events', value: '260' },
  { label: 'OCR uploads', value: '142' },
  { label: 'FIR drafts', value: '50' },
  { label: 'RAG matches', value: '38' },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-2xl font-semibold text-white">Cybercrime Analytics</h2>
        <p className="mt-2 text-slate-300">A quick snapshot of evidence intake, fraud trends, and retrieval performance.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {analytics.map((item) => (
          <div key={item.label} className="glass-card p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{item.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="glass-card p-6">
        <p className="text-slate-300">CyberLex AI combines realtime threat signals with legal retrieval to help you make fast decisions on suspicious activity and complaint filing.</p>
      </div>
    </div>
  )
}
