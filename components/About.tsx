const highlights = [
  {
    icon: '🤖',
    title: 'Enterprise AI Visionary',
    desc: 'Pioneering AI-powered construction technology and enterprise automation across America, the Middle East, and Asia.',
  },
  {
    icon: '🏗️',
    title: 'AEC Domain Expert',
    desc: 'Deep expertise in BIM-integrated ecosystems, Common Data Environments (CDE), and AI-enabled analytics.',
  },
  {
    icon: '💡',
    title: 'Contextual Intelligence',
    desc: 'Leading next-generation contextual intelligence solutions redefining construction technology decision-making.',
  },
  {
    icon: '📈',
    title: 'Measurable Business Impact',
    desc: 'Consistently delivered accelerated project delivery, optimized operational workflows, and customer retention.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="absolute inset-0 section-glow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs uppercase tracking-widest mb-4">
            About Me
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Enterprise AI &amp;{' '}
            <span className="gradient-text">Digital Transformation</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            A trained AI &amp; AEC technology specialist with a strong technical background who has
            delivered value to client organizations across various software technologies. A quick
            learner with an entrepreneurial spirit, always looking for ways to improve the current
            way of doing things and create a massively positive impact on the business.
          </p>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {highlights.map((h) => (
            <div key={h.title} className="glass-card glass-card-hover p-6 group">
              <div className="text-3xl mb-4">{h.icon}</div>
              <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                {h.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="glass-card p-6 flex flex-wrap gap-8 justify-center">
          {[
            { icon: '📍', primary: 'Singapore', secondary: 'EP · USA B1/B2 Visa' },
            { icon: '📞', primary: '+65 86 111 900', secondary: 'WhatsApp Available' },
            { icon: '✉️', primary: 'kuwaitthoma@gmail.com', secondary: 'Response within 24 h' },
            {
              icon: '🔗',
              primary: 'linkedin.com/in/thomasjomon-45475327',
              secondary: 'Connect on LinkedIn',
            },
          ].map((c) => (
            <div key={c.primary} className="flex items-center gap-3">
              <span className="text-xl flex-shrink-0">{c.icon}</span>
              <div>
                <p className="text-white text-sm font-medium">{c.primary}</p>
                <p className="text-slate-500 text-xs">{c.secondary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
