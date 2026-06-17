const certs = [
  {
    short: 'CCNA',
    full: 'Cisco Certified Network Associate',
    issuer: 'Cisco Systems',
    icon: '🔧',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    short: 'Prolog Certified',
    full: 'Trimble Prolog Manager',
    issuer: 'Trimble Meridian USA',
    icon: '⚙️',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    short: 'Primavera P6',
    full: 'Oracle Primavera Certification',
    issuer: 'Oracle Corporation USA',
    icon: '📊',
    gradient: 'from-orange-500 to-red-500',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs uppercase tracking-widest mb-4">
            Professional Credentials
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Industry-recognized credentials validating expertise across networking, construction
            management, and project scheduling
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {certs.map((c) => (
            <div key={c.short} className="glass-card glass-card-hover p-8 text-center group">
              <div
                className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${c.gradient} mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <span className="text-3xl">{c.icon}</span>
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{c.short}</h3>
              <p className="text-slate-300 text-sm mb-3">{c.full}</p>
              <p className="text-slate-500 text-xs">{c.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
