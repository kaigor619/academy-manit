import { useState } from 'react'

export default function Contacts() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Feedback:', form)
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-navy)]">
          Contact Us
        </h1>
        <p className="mt-2 text-[var(--color-navy)]/70">
          We welcome inquiries from potential partners, investors, and collaborators.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <h2 className="font-serif text-xl font-semibold text-[var(--color-navy)] mb-6">
            Get in Touch
          </h2>
          <ul className="space-y-5">
            <li>
              <span className="block text-sm font-medium text-[var(--color-navy)]/70 uppercase tracking-wider mb-1">Email</span>
              <a href="mailto:info@manit-academy.org" className="text-[var(--color-accent)] font-medium hover:underline">
                info@manit-academy.org
              </a>
            </li>
            <li>
              <span className="block text-sm font-medium text-[var(--color-navy)]/70 uppercase tracking-wider mb-1">Phone</span>
              <a href="tel:+15550000000" className="text-[var(--color-navy)] font-medium">
                +1 (555) 000-0000
              </a>
            </li>
            <li>
              <span className="block text-sm font-medium text-[var(--color-navy)]/70 uppercase tracking-wider mb-1">Headquarters</span>
              <p className="text-[var(--color-navy)]">Vienna, Austria</p>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <div className="p-6 md:p-8 rounded-xl bg-[var(--color-cream)]/60 border border-[var(--color-navy)]/10">
            {sent ? (
              <div className="py-8 text-center">
                <p className="text-[var(--color-navy)] font-medium">Thank you. Your message has been sent.</p>
                <p className="text-sm text-[var(--color-navy)]/70 mt-1">We will respond to your email as soon as possible.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 text-[var(--color-accent)] font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--color-navy)] mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-navy)]/20 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--color-navy)] mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-navy)]/20 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[var(--color-navy)] mb-1">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-navy)]/20 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--color-navy)] mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-navy)]/20 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 outline-none resize-y min-h-[120px]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 bg-[var(--color-navy)] text-white font-medium rounded-lg hover:bg-[var(--color-navy-light)] transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
