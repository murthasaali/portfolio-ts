const areas = [
  {
    icon: '🧠',
    title: 'Enterprise AI Visionary',
    desc: 'Two decades of experience pioneering AI-powered construction technology, project management, and enterprise automation across America, the Middle East, and Asia.',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: '🏗️',
    title: 'AEC & BIM Expertise',
    desc: 'Deep expertise in BIM-integrated ecosystems, Common Data Environments (CDE), AI-enabled analytics, and cloud-based collaboration platforms.',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    icon: '💡',
    title: 'Contextual Intelligence Pioneer',
    desc: 'Leads next-generation contextual intelligence solutions at SPACE AI, redefining the future of construction technology and decision-making.',
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    icon: '🏛️',
    title: 'Enterprise System Architecture',
    desc: 'Successfully led complex digital transformation programs encompassing strategic planning, enterprise system architecture, and large-scale stakeholder collaboration.',
    gradient: 'from-purple-500 to-violet-600',
  },
  {
    icon: '🚀',
    title: 'Digital Transformation Leadership',
    desc: 'Senior executive and consultancy roles at globally recognized organizations including Asite Solutions, Newforma, Wrench, and Trimble.',
    gradient: 'from-violet-500 to-pink-600',
  },
  {
    icon: '🎓',
    title: 'AI Strategy & Certifications',
    desc: 'Graduate Diploma in AI for Business (SUSS Singapore), certifications in Cisco Networking, Oracle Primavera, and Trimble Prolog technologies.',
    gradient: 'from-pink-500 to-cyan-500',
  },
]

export default function Expertise() {
  return (
    <section id="expertise" className="py-28 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs uppercase tracking-widest mb-4">
            Core Expertise
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Areas of <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Two decades of innovation across AI, digital transformation, and enterprise technology
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((a) => (
            <div
              key={a.title}
              className="glass-card glass-card-hover p-6 group relative overflow-hidden"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(circle at top left, rgba(6,182,212,0.06), transparent 65%)' }}
              />

              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${a.gradient} mb-5 shadow-lg`}>
                <span className="text-2xl">{a.icon}</span>
              </div>

              <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-cyan-300 transition-colors">
                {a.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
