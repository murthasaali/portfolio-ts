const degrees = [
  {
    degree: 'Graduate Diploma in AI for Business',
    institution: 'Singapore University of Social Sciences (SUSS)',
    year: 'Awarded July 17, 2025',
    detail: 'Certificate No: G003280',
    badge: null,
    icon: '🎓',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    degree: 'Bachelor of Technology',
    institution: 'Pondicherry University',
    year: '1998 – 2002 · Exam: November 2002',
    detail: 'Electronics & Communication Engineering',
    badge: 'First Class',
    icon: '🏛️',
    gradient: 'from-purple-500 to-indigo-600',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-28 relative">
      <div className="absolute inset-0 section-glow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs uppercase tracking-widest mb-4">
            Academic Background
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Education &amp; <span className="gradient-text">Qualifications</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {degrees.map((d) => (
            <div key={d.degree} className="glass-card glass-card-hover p-8 relative overflow-hidden group">
              <div
                className="absolute top-0 right-0 w-36 h-36 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }}
              />

              <div className={`inline-flex p-3.5 rounded-2xl bg-gradient-to-br ${d.gradient} mb-6 shadow-lg`}>
                <span className="text-3xl">{d.icon}</span>
              </div>

              <h3 className="text-white font-bold text-xl mb-2">{d.degree}</h3>
              <p className="text-cyan-400 font-medium mb-1">{d.institution}</p>
              <p className="text-slate-400 text-sm mb-4">{d.year}</p>

              {d.badge && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
                  ✓ {d.badge}
                </span>
              )}

              <p className="text-slate-500 text-sm">{d.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
