import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ecology', label: 'Ecology' },
  { id: 'energy', label: 'Energy' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'recycling', label: 'Recycling' },
  { id: 'it', label: 'Information Technology' },
  { id: 'medicine', label: 'Medicine' },
]

const CATALOG_ITEMS = [
  { id: 1, category: 'ecology', title: 'Smart Air Quality Monitoring Network', desc: 'IoT-based air quality sensors deployed across 12 cities for real-time environmental monitoring.' },
  { id: 2, category: 'energy', title: 'Next-Gen Solar Panel Coatings', desc: 'Nano-coating technology increasing photovoltaic efficiency by 18%.' },
  { id: 3, category: 'engineering', title: 'Autonomous Bridge Inspection Drones', desc: 'AI-powered drones for non-destructive structural analysis of bridges and tunnels.' },
  { id: 4, category: 'recycling', title: 'Plastic-to-Fuel Conversion System', desc: 'Pyrolysis-based reactor converting mixed plastic waste into clean fuel.' },
  { id: 5, category: 'it', title: 'Blockchain-Based Research Data Platform', desc: 'Decentralized platform ensuring integrity and traceability of scientific data.' },
  { id: 6, category: 'medicine', title: 'AI-Assisted Diagnostic Imaging', desc: 'Deep-learning models for early cancer detection from radiology scans.' },
  { id: 7, category: 'ecology', title: 'Urban Wetland Restoration Project', desc: 'Restoring urban wetlands to improve biodiversity and flood resilience.' },
  { id: 8, category: 'energy', title: 'Hydrogen Fuel Cell Prototyping', desc: 'Compact hydrogen fuel cells for portable and automotive applications.' },
  { id: 9, category: 'engineering', title: 'Robotic Welding Automation', desc: 'Vision-guided robotic welding systems for precision manufacturing.' },
  { id: 10, category: 'recycling', title: 'E-Waste Rare Metal Recovery', desc: 'Chemical-free extraction of gold and platinum group metals from circuit boards.' },
  { id: 11, category: 'it', title: 'Quantum-Safe Encryption Library', desc: 'Post-quantum cryptographic algorithms for secure communications.' },
  { id: 12, category: 'medicine', title: 'Wearable Cardiac Monitor', desc: 'Continuous ECG monitoring patch with AI-driven arrhythmia alerts.' },
]

export default function Catalogs() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category') || 'all'
  const [category, setCategory] = useState(categoryFromUrl)

  useEffect(() => {
    setCategory(categoryFromUrl)
  }, [categoryFromUrl])

  const setCategoryAndUrl = (id) => {
    setCategory(id)
    const next = new URLSearchParams(searchParams)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setSearchParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    return category === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === category)
  }, [category])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-navy)]">
          Catalogs & Projects
        </h1>
        <p className="mt-2 text-[var(--color-navy)]/70">
          Explore developments, technologies, and research projects organized by field of innovation.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setCategoryAndUrl(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              category === id
                ? 'bg-[var(--color-navy)] text-white'
                : 'bg-[var(--color-cream)] text-[var(--color-navy)] hover:bg-[var(--color-navy)]/10 border border-[var(--color-navy)]/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="p-6 rounded-xl border border-[var(--color-navy)]/10 bg-white hover:border-[var(--color-accent)]/40 hover:shadow-md transition-all"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
              {CATEGORIES.find((c) => c.id === item.category)?.label}
            </span>
            <h2 className="font-serif text-lg font-semibold text-[var(--color-navy)] mt-2">
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-navy)]/70">
              {item.desc}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
