type Exp = {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  desc: string
  highlights: string[]
}

const experiences: Exp[] = [
  {
    role: 'Chief AI Officer',
    company: 'SPACE AI',
    location: 'Singapore',
    period: 'July 2025 – Present',
    current: true,
    desc: 'Leading enterprise AI strategy and implementation for construction technology, pioneering contextual intelligence solutions that redefine the future of project management.',
    highlights: [
      'Leading next-gen contextual intelligence solutions',
      'Pioneering AI-powered AEC technology in Asia',
      'Enterprise automation across Asia-Pacific region',
    ],
  },
  {
    role: 'Director – Digital Project Platform',
    company: 'Optimum Technology Pte',
    location: 'Singapore',
    period: 'July 2022 – June 2025',
    desc: 'Led Project Management Data System implementation for all AEC stakeholders, driving digital transformation across Singapore\'s construction sector.',
    highlights: [
      'Derived roll-out plans and managed budgeting',
      'Resource allocation & progress measurement',
      'Change management across enterprise clients',
    ],
  },
  {
    role: 'Technical Manager',
    company: 'Asite Solutions Inc',
    location: 'Dubai, UAE',
    period: 'Feb 2022 – June 2022',
    desc: 'Technical leadership for Asite\'s construction collaboration platform, managing pre-sales and implementation across the Middle East region.',
    highlights: [
      'Technical pre-sales support across Middle East',
      'Primary contact for customer implementation',
      'Scope development & functional analysis',
    ],
  },
  {
    role: 'Principal Consultant',
    company: 'Asite Solutions Inc',
    location: 'Dubai, UAE',
    period: 'March 2020 – Jan 2022',
    desc: 'Primary technical contact for implementation and professional services for Asite customers across the Middle East.',
    highlights: [
      'Lead consultancy & business process mapping',
      'Liaised with development teams for custom solutions',
      'Best practices advisory for enterprise clients',
    ],
  },
  {
    role: 'Head – Business Solution Consulting',
    company: 'SGE Software LLC',
    location: 'Dubai, UAE',
    period: 'Nov 2018 – Feb 2020',
    desc: 'Trained the sales team and helped prospective clients understand Enterprise Asset Management Processes and build automation cases.',
    highlights: [
      'Shortened RFP response process with estimation tools',
      'Improved product understanding of market trends',
      'Smoother coordination between sales and operations',
    ],
  },
  {
    role: 'Vice President – Operations & Business',
    company: 'Wrench Solutions Pvt LTD',
    location: 'Dubai, UAE',
    period: 'Jan 2018 – Oct 2018',
    desc: 'Oversaw Customer Success, Account Management, and Services Delivery for Wrench\'s enterprise software solutions.',
    highlights: ['99% Renewals Achieved', '15% License Increase', '20% Increase in Services Revenue'],
  },
  {
    role: 'Senior Technical Consultant',
    company: 'Newforma Inc.',
    location: 'Dubai, UAE',
    period: 'April 2012 – Sep 2017',
    desc: 'Focal technical contact for MEA region, delivering Newforma\'s project information management solutions and enabling rapid customer adoption.',
    highlights: [
      'Faster Customer Onboarding',
      'Shortened Implementation Roll-Out',
      'Industry Best Practice Expertise in MEA',
    ],
  },
  {
    role: 'Projects Manager (MS SharePoint, PCM)',
    company: 'ENS Consultants',
    location: 'Kuwait',
    period: 'Sep 2009 – Mar 2012',
    desc: 'Managed project schedules, resource allocation, budget planning, and risk management for enterprise software implementations.',
    highlights: [
      'Project On Time Delivery',
      'High Quality Implementation Roll-outs',
      'Process Standardization',
    ],
  },
  {
    role: 'Software & Systems Engineer (Trimble-Prolog)',
    company: 'Ultimate Solutions LLC',
    location: 'Kuwait',
    period: 'Sep 2004 – Aug 2009',
    desc: 'Implementation planning, software configuration, data migration, and system administration for Trimble Prolog construction management solutions.',
    highlights: [
      'Fast Track Execution & Implementations',
      'Business Process Improvement',
      'Delivered ROI for Customers',
    ],
  },
]

function Card({ exp }: { exp: Exp }) {
  return (
    <div className={`glass-card glass-card-hover p-6 relative ${exp.current ? 'border-cyan-500/40' : ''}`}>
      {exp.current && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 text-xs text-cyan-400">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Current
        </div>
      )}

      <h3 className="text-white font-bold text-lg mb-1 pr-16">{exp.role}</h3>
      <div className="flex flex-wrap items-center gap-2 text-sm mb-4">
        <span className="text-cyan-400 font-medium">{exp.company}</span>
        <span className="text-slate-700">·</span>
        <span className="text-slate-400">{exp.location}</span>
        <span className="text-slate-700">·</span>
        <span className="text-slate-500">{exp.period}</span>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-4">{exp.desc}</p>

      <ul className="space-y-1.5">
        {exp.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-slate-400">
            <span className="text-cyan-500 mt-0.5 flex-shrink-0">→</span>
            {h}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative">
      <div className="absolute inset-0 section-glow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs uppercase tracking-widest mb-4">
            Career Journey
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            20+ years of progressive leadership across Singapore, UAE, Kuwait, and beyond
          </p>
        </div>

        {/* Desktop alternating timeline */}
        <div className="hidden lg:block relative">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div key={`${exp.company}-${i}`} className="relative flex items-start gap-0">
                {/* Left slot */}
                <div className="w-[calc(50%-28px)] pr-8">
                  {i % 2 === 0 && <Card exp={exp} />}
                </div>

                {/* Dot */}
                <div className="flex flex-col items-center flex-shrink-0 w-14 pt-6">
                  <div
                    className={`w-4 h-4 rounded-full border-2 z-10 ${
                      exp.current
                        ? 'bg-cyan-400 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.7)]'
                        : 'bg-[#030712] border-slate-600'
                    }`}
                  />
                </div>

                {/* Right slot */}
                <div className="w-[calc(50%-28px)] pl-8">
                  {i % 2 === 1 && <Card exp={exp} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile single-column timeline */}
        <div className="lg:hidden relative pl-8">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent" />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={`mobile-${i}`} className="relative">
                <div className="absolute -left-5 top-5 w-3 h-3 rounded-full border-2 border-cyan-500 bg-[#030712]" />
                <Card exp={exp} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
