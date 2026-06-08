const legalCards = [
  { title: 'IT Act Guidance', description: 'Sections 66, 66C, 72 and 75 for cyber fraud and data breach.' },
  { title: 'FIR Templates', description: 'Professional complaint formats for regulators and police.' },
  { title: 'Evidence Best Practices', description: 'How to capture phishing evidence and matter records.' },
]

export default function LegalDocsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-2xl font-semibold text-white">Legal Knowledge Hub</h2>
        <p className="mt-2 text-slate-300">Search cyber law excerpts, view recommended sections, and compare complaint templates.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {legalCards.map((card) => (
          <div key={card.title} className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white">{card.title}</h3>
            <p className="mt-3 text-slate-300">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
