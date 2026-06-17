const contacts = [
  {
    icon: '📞',
    label: 'Phone',
    value: '+65 86 111 900',
    href: 'tel:+6586111900',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: '✉️',
    label: 'Email',
    value: 'kuwaitthoma@gmail.com',
    href: 'mailto:kuwaitthoma@gmail.com',
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    icon: '🔗',
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://linkedin.com/in/thomasjomon-45475327',
    gradient: 'from-purple-500 to-pink-600',
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs uppercase tracking-widest mb-6">
          Get In Touch
        </span>

        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Let&#39;s <span className="gradient-text">Connect</span>
        </h2>

        <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto mb-14">
          Looking to drive AI-powered transformation in your organization? I&#39;d love to discuss
          how my expertise in enterprise AI, AEC technology, and digital transformation can
          create measurable impact for your business.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              className="glass-card glass-card-hover p-6 group block"
            >
              <div
                className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${c.gradient} mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <span className="text-2xl">{c.icon}</span>
              </div>
              <p className="text-slate-500 text-xs mb-1">{c.label}</p>
              <p className="text-white font-medium text-sm break-all">{c.value}</p>
            </a>
          ))}
        </div>

        {/* Location card */}
        <div className="glass-card gradient-border p-8 inline-block w-full">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-xl">📍</span>
              <span>Based in <strong className="text-white">Singapore</strong></span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-white/[0.1]" />
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-xl">🌏</span>
              <span>Singapore EP · USA B1/B2 Visa</span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-white/[0.1]" />
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-xl">✈️</span>
              <span>Open to Global Opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
