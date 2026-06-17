const skills = [
  { name: 'ASITE', category: 'Project Collaboration', level: 9 },
  { name: 'Aladdin EAM', category: 'Enterprise Asset Management', level: 9 },
  { name: 'Newforma Project Center', category: 'Document Management', level: 9 },
  { name: 'Trimble Prolog Manager', category: 'Construction Management', level: 9 },
  { name: 'Oracle Primavera', category: 'Project Scheduling', level: 8 },
  { name: 'MS SharePoint', category: 'Collaboration Platform', level: 8 },
]

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs uppercase tracking-widest mb-4">
            Technical Proficiency
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Software <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Hands-on expertise with industry-leading AEC and enterprise management platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {skills.map((s) => (
            <div key={s.name} className="glass-card glass-card-hover p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-white font-semibold">{s.name}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{s.category}</p>
                </div>
                <div className="text-2xl font-extrabold gradient-text">{s.level}<span className="text-slate-600 text-base font-normal">/10</span></div>
              </div>
              <div className="h-2 bg-white/[0.07] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"
                  style={{ width: `${s.level * 10}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional tech tags */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm mb-5 uppercase tracking-wider">Also experienced with</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              'AI Strategy', 'BIM/CDE', 'Change Management', 'Pre-Sales',
              'Data Migration', 'System Administration', 'Risk Management',
              'Cisco Networking', 'Enterprise Architecture', 'Digital Transformation',
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full text-xs glass-card border-white/[0.1] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
