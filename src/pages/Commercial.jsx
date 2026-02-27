import { Link } from 'react-router-dom'

const INVESTMENT_PROJECTS = [
  {
    id: 1,
    title: 'Solar Thermal Industrial Scale-Up',
    sector: 'Energy',
    stage: 'Pilot completed',
    summary: 'High-efficiency solar thermal technology ready for industrial deployment. Seeking strategic partner for manufacturing and market expansion.',
    amount: '€2–5M',
  },
  {
    id: 2,
    title: 'Plastic-to-Fuel Commercial Plant',
    sector: 'Recycling',
    stage: 'TRL 7',
    summary: 'Pyrolysis process validated at pilot scale. Investment required for first commercial facility and licensing.',
    amount: '€5–15M',
  },
  {
    id: 3,
    title: 'Medical AI Diagnostic Platform',
    sector: 'Medicine / IT',
    stage: 'Clinical validation',
    summary: 'AI-assisted diagnostic tool for medical imaging. Seeking healthcare partners and regulatory pathway support.',
    amount: '€1–3M',
  },
  {
    id: 4,
    title: 'Smart Grid SaaS for Utilities',
    sector: 'Energy / IT',
    stage: 'MVP',
    summary: 'Software platform for grid optimization and demand response. Looking for utility pilots and growth capital.',
    amount: '€0.5–2M',
  },
  {
    id: 5,
    title: 'Battery Recycling Facility',
    sector: 'Recycling / Engineering',
    stage: 'Feasibility done',
    summary: 'Recovery of lithium, cobalt, and nickel from end-of-life batteries. Project finance and offtake agreements sought.',
    amount: '€10–25M',
  },
]

export default function Commercial() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-navy)]">
          Projects for investment
        </h1>
        <p className="mt-2 text-[var(--color-navy)]/70 max-w-2xl">
          Commercial projects from MANIT Academy and partners seeking investment, co-development, or licensing. Contact us to discuss terms and due diligence.
        </p>
      </header>

      <div className="space-y-8">
        {INVESTMENT_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="p-6 md:p-8 rounded-xl border border-[var(--color-navy)]/10 bg-[var(--color-cream)]/50 hover:border-[var(--color-accent)]/40 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                {project.sector}
              </span>
              <span className="text-xs text-[var(--color-navy)]/60">·</span>
              <span className="text-sm text-[var(--color-navy)]/70">{project.stage}</span>
              <span className="ml-auto text-sm font-semibold text-[var(--color-navy)]">{project.amount}</span>
            </div>
            <h2 className="font-serif text-xl font-semibold text-[var(--color-navy)]">
              {project.title}
            </h2>
            <p className="mt-3 text-[var(--color-navy)]/80">
              {project.summary}
            </p>
            <div className="mt-4">
              <Link
                to="/contacts"
                className="inline-flex items-center gap-2 text-[var(--color-accent)] font-medium hover:underline"
              >
                Express interest
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 p-6 md:p-8 rounded-xl bg-[var(--color-navy)] text-white text-center">
        <p className="font-serif text-lg font-semibold mb-2">Have a project to propose?</p>
        <p className="text-[var(--color-cream)]/80 mb-4">
          We welcome proposals from research groups and companies for inclusion in our commercial portfolio.
        </p>
        <Link
          to="/contacts"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-white font-medium rounded-lg hover:bg-[var(--color-accent-light)] transition-colors"
        >
          Contact us
        </Link>
      </div>
    </div>
  )
}
