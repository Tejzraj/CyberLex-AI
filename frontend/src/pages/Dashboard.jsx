const cards = [
  { title: 'Active Threats', value: '84', description: 'Recent scam campaigns detected' },
  { title: 'Evidence Analyzed', value: '128', description: 'OCR reports generated this month' },
  { title: 'Legal Matches', value: '42', description: 'Relevant IT Act sections surfaced' },
  { title: 'FIR Templates', value: '17', description: 'Smart complaint drafts ready' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.title} className="glass-card p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">{card.title}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{card.value}</p>
            <p className="mt-3 text-sm text-slate-400">{card.description}</p>
          </div>
        ))}
      </div>
      <div className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white">Platform health</h2>
        <p className="mt-3 text-slate-300">CyberLex AI keeps your legal workflow connected to threat detection, OCR evidence extraction, and compliance retrieval.</p>
      </div>
    </div>
  )
}
