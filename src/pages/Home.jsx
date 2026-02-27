import { Link } from 'react-router-dom'

const stats = [
  { value: '40+', label: 'Member Countries' },
  { value: '200+', label: 'Research Projects' },
  { value: '500+', label: 'Academic Members' },
  { value: '25+', label: 'Years of Excellence' },
]

const aboutCards = [
  {
    title: 'Academic Excellence',
    desc: 'Bringing together top-tier scientists and researchers across disciplines.',
  },
  {
    title: 'Innovation & R&D',
    desc: 'Developing cutting-edge technologies for ecology, energy, medicine, and IT.',
  },
  {
    title: 'Global Impact',
    desc: 'Operating through representative offices and partnerships across 6 continents.',
  },
]

const boardMembers = [
  { name: 'Prof. Dr. Alexander Petrov', role: 'President', specialty: 'Information Technologies' },
  { name: 'Dr. Maria Gonzalez', role: 'Vice President', specialty: 'Ecology & Environment' },
  { name: 'Prof. Hiroshi Tanaka', role: 'Secretary General', specialty: 'Engineering Sciences' },
  { name: 'Dr. Elena Fischer', role: 'Treasurer', specialty: 'Medicine & Biotechnology' },
]

const partners = [
  'European Research Council',
  'UNESCO Science Division',
  'World Federation of Engineering',
  'International Energy Agency',
  'Global Health Initiative',
  'Digital Innovation Alliance',
]

const offices = [
  { city: 'Vienna', country: 'Austria' },
  { city: 'Berlin', country: 'Germany' },
  { city: 'Tokyo', country: 'Japan' },
  { city: 'São Paulo', country: 'Brazil' },
  { city: 'New York', country: 'USA' },
  { city: 'Nairobi', country: 'Kenya' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[var(--color-navy)] text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy-light)]/80 to-[var(--color-navy)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-center max-w-4xl mx-auto leading-tight">
            International Academy of New Information Technologies
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[var(--color-cream)]/90 text-center max-w-2xl mx-auto">
            Uniting scientists, engineers, and innovators worldwide to drive technological progress and sustainable development.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-8">
            <Link
              to="/catalogs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-white font-medium rounded-lg hover:bg-[var(--color-accent-light)] transition-colors"
            >
              Explore Catalogs
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              to="/contacts"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/60 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
          <div className="mt-14 flex flex-wrap justify-center gap-8 md:gap-12">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-accent-light)]">{value}</div>
                <div className="text-sm uppercase tracking-wider text-[var(--color-cream)]/70 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the Academy */}
      <section className="py-16 md:py-24 bg-[var(--color-warm-white)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-navy)] text-center mb-4">
            About the Academy
          </h2>
          <p className="max-w-3xl mx-auto text-center text-[var(--color-navy)]/80 text-lg">
            MANIT is a leading international non-governmental scientific organization dedicated to advancing new information technologies, fostering cross-border research, and promoting innovation.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {aboutCards.map(({ title, desc }) => (
              <div key={title} className="p-6 rounded-xl border border-[var(--color-navy)]/10 bg-white">
                <h3 className="font-serif text-lg font-semibold text-[var(--color-navy)] mb-2">{title}</h3>
                <p className="text-[var(--color-navy)]/70 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-16 md:py-24 bg-[var(--color-cream)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-navy)] text-center mb-2">
            Board of Directors
          </h2>
          <p className="text-center text-[var(--color-navy)]/70 mb-12">
            Leadership guiding MANIT&apos;s strategic vision and scientific mission.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {boardMembers.map(({ name, role, specialty }) => (
              <div key={name} className="p-6 rounded-xl border border-[var(--color-navy)]/10 bg-white text-center">
                <h3 className="font-serif text-lg font-semibold text-[var(--color-navy)]">{name}</h3>
                <p className="text-[var(--color-accent)] font-medium text-sm mt-1">{role}</p>
                <p className="text-[var(--color-navy)]/70 text-sm mt-1">{specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Collaborators */}
      <section className="py-16 md:py-24 bg-[var(--color-warm-white)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-navy)] text-center mb-12">
            Partners & Collaborators
          </h2>
          <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
            {partners.map((p) => (
              <li key={p} className="px-5 py-3 rounded-lg bg-[var(--color-cream)] border border-[var(--color-navy)]/10 text-[var(--color-navy)] font-medium text-sm">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Representative Offices */}
      <section className="py-16 md:py-24 bg-[var(--color-cream)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-navy)] text-center mb-12">
            Representative Offices
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {offices.map(({ city, country }) => (
              <div key={city} className="p-4 rounded-lg bg-white border border-[var(--color-navy)]/10 text-center">
                <span className="font-medium text-[var(--color-navy)]">{city}</span>, <span className="text-[var(--color-navy)]/70">{country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
