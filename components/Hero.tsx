import Image from 'next/image'

const stats = [
  { value: '20+', label: 'Years Experience' },
  { value: '3', label: 'Continents' },
  { value: '100+', label: 'Projects Delivered' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-purple-700/20 blur-3xl animate-orb" />
        <div
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-cyan-600/20 blur-3xl animate-orb"
          style={{ animationDelay: '-5s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-700/10 blur-3xl" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-28">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-sm text-cyan-400 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Chief AI Officer @ SPACE AI — Singapore
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-none mb-4 tracking-tight">
              <span className="text-white">Thomas</span>
              <br />
              <span className="gradient-text">Jomon</span>
            </h1>

            <p className="text-xl sm:text-2xl text-slate-300 font-light mb-4">
              AI & AEC Technology Specialist
            </p>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-10">
              Two decades of experience pioneering AI-powered construction technology,
              enterprise transformation, and digital project platforms across America,
              the Middle East, and Asia.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-14">
              <a
                href="#experience"
                className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 transition-all duration-200 hover:scale-105 shadow-lg shadow-purple-900/30"
              >
                View Experience
              </a>
              <a
                href="#contact"
                className="px-8 py-4 rounded-xl font-semibold glass-card glass-card-hover text-slate-200"
              >
                Get In Touch
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10 justify-center lg:justify-start">
              {stats.map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="text-4xl font-extrabold gradient-text">{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile image */}
          <div className="relative flex-shrink-0">
            <div className="relative w-72 h-72 lg:w-[360px] lg:h-[360px]">
              {/* Spinning gradient ring */}
              <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-[#030712]" />
              </div>
              {/* Glow */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-600/20 blur-xl animate-pulse-glow" />
              {/* Photo */}
              <div className="absolute inset-[3px] rounded-full overflow-hidden">
                <Image
                  src="/profile.jpg"
                  alt="Thomas Jomon"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating badge — top right */}
              <div className="absolute -top-3 -right-3 glass-card border border-cyan-500/40 px-3 py-1.5 text-xs font-semibold text-cyan-300 animate-float whitespace-nowrap">
                Chief AI Officer
              </div>
              {/* Floating badge — bottom left */}
              <div
                className="absolute -bottom-3 -left-3 glass-card border border-purple-500/40 px-3 py-1.5 text-xs font-semibold text-purple-300 animate-float whitespace-nowrap"
                style={{ animationDelay: '-3s' }}
              >
                Singapore EP
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 animate-bounce">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
