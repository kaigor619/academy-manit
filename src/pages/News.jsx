const NEWS = [
  {
    id: 1,
    date: '2026-02-15',
    type: 'Article',
    title: 'MANIT Academy at Global Sustainability Summit 2026',
    excerpt: 'Our delegation presented latest developments in recycling and clean energy to an international audience in Geneva.',
  },
  {
    id: 2,
    date: '2026-02-10',
    type: 'Event',
    title: 'Webinar: Investment Readiness for Deep Tech',
    excerpt: 'Recording available: how to prepare research-based projects for investors and industrial partners.',
  },
  {
    id: 3,
    date: '2026-02-01',
    type: 'Update',
    title: 'New representative office in Warsaw',
    excerpt: 'MANIT Academy opens a representative office in Poland to strengthen cooperation with Central European partners.',
  },
  {
    id: 4,
    date: '2026-01-25',
    type: 'Article',
    title: 'Partnership with European Innovation Network renewed',
    excerpt: 'Extended cooperation will focus on joint calls and mobility of researchers and experts.',
  },
  {
    id: 5,
    date: '2026-01-18',
    type: 'Event',
    title: 'Annual Board meeting outcomes',
    excerpt: 'Strategic priorities for 2026: commercial pipeline, new focus on medicine and digital health, and youth programs.',
  },
  {
    id: 6,
    date: '2026-01-05',
    type: 'Update',
    title: 'Catalog update: 12 new entries in Ecology and IT',
    excerpt: 'New developments and technologies have been added to our public catalogs in ecology and information technology.',
  },
]

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function News() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-navy)]">
          News & information
        </h1>
        <p className="mt-2 text-[var(--color-navy)]/70">
          Articles, events, and informational updates from MANIT Academy and our partners.
        </p>
      </header>

      <div className="space-y-6">
        {NEWS.map((item) => (
          <article
            key={item.id}
            className="p-6 rounded-xl border border-[var(--color-navy)]/10 bg-white hover:border-[var(--color-accent)]/30 hover:shadow-sm transition-all"
          >
            <div className="flex flex-wrap items-baseline gap-2 mb-2">
              <time className="text-sm text-[var(--color-navy)]/60" dateTime={item.date}>
                {formatDate(item.date)}
              </time>
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                {item.type}
              </span>
            </div>
            <h2 className="font-serif text-xl font-semibold text-[var(--color-navy)]">
              {item.title}
            </h2>
            <p className="mt-2 text-[var(--color-navy)]/70">
              {item.excerpt}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
