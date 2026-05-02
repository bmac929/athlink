import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import schoolConfig from '../config/school'

const ROLES = [
  {
    id: 'athlete',
    title: 'Student-Athlete',
    subtitle: 'Discover your path',
    description:
      'Find internships, mentors, and financial guidance tailored to your sport and career goals.',
    emoji: '🏆',
    gradient: 'from-[#0033A0] to-blue-500',
    border: 'border-[#0033A0]/25',
    hoverBorder: 'hover:border-[#0033A0]/70',
    glow: 'hover:shadow-[0_0_40px_rgba(0,51,160,0.25)]',
    stats: ['500+ Opportunities', '100+ Alumni Mentors', 'NIL Support'],
  },
  {
    id: 'alumni',
    title: 'Alumni',
    subtitle: 'Give back to Mustangs',
    description:
      'Post opportunities, mentor current athletes, and stay connected to the Mustang family.',
    emoji: '🤝',
    gradient: 'from-[#CC0035] to-rose-400',
    border: 'border-[#CC0035]/25',
    hoverBorder: 'hover:border-[#CC0035]/70',
    glow: 'hover:shadow-[0_0_40px_rgba(204,0,53,0.2)]',
    stats: ['1,200+ Alumni Network', 'Post Opportunities', 'Mentor Athletes'],
  },
  {
    id: 'partner',
    title: 'Company / Partner',
    subtitle: 'Hire exceptional athletes',
    description:
      "Access SMU's top student-athlete talent pool and build your brand with tomorrow's leaders.",
    emoji: '🏢',
    gradient: 'from-[#B89650] to-amber-400',
    border: 'border-[#B89650]/25',
    hoverBorder: 'hover:border-[#B89650]/70',
    glow: 'hover:shadow-[0_0_40px_rgba(184,150,80,0.2)]',
    stats: ['50+ Company Partners', 'Smart Athlete Matching', 'CFP Events Access'],
  },
]

export default function Landing() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSelect = (roleId) => {
    login(roleId)
    navigate(`/${roleId}`)
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0A0A12] px-4 py-16">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#0033A0]/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#B89650]/10 blur-[80px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#CC0035]/8 blur-[80px]" />

      {/* Brand lockup */}
      <div className="relative z-10 mb-14 flex flex-col items-center text-center">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B89650] to-amber-500 text-xl font-black text-white shadow-lg">
            M
          </div>
          <div className="text-left">
            <p className="text-xl font-black leading-none tracking-tight text-white">
              {schoolConfig.pipelineName}
            </p>
            <p className="text-xs font-medium text-white/35">powered by AthLink</p>
          </div>
        </div>

        <h1 className="mb-4 text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl">
          Where Champions
          <br />
          <span className="bg-gradient-to-r from-[#B89650] to-amber-300 bg-clip-text text-transparent">
            Build Their Future
          </span>
        </h1>

        <p className="max-w-md text-base leading-relaxed text-white/50">
          Connecting {schoolConfig.name} student-athletes with career opportunities, alumni mentors,
          and financial literacy — all in one place.
        </p>
      </div>

      {/* Role cards */}
      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
        {ROLES.map((role) => (
          <button
            key={role.id}
            onClick={() => handleSelect(role.id)}
            className={`group rounded-2xl border bg-white/[0.04] p-6 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 ${role.border} ${role.hoverBorder} ${role.glow}`}
          >
            {/* Icon */}
            <div
              className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-2xl shadow-lg transition-transform duration-300 group-hover:scale-110 ${role.gradient}`}
            >
              {role.emoji}
            </div>

            <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-widest text-white/35">
              {role.subtitle}
            </p>
            <h2 className="mb-2 text-lg font-bold text-white">{role.title}</h2>
            <p className="mb-5 text-sm leading-relaxed text-white/55">{role.description}</p>

            {/* Stats */}
            <ul className="mb-5 space-y-1.5">
              {role.stats.map((s) => (
                <li key={s} className="flex items-center gap-2 text-xs text-white/45">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br ${role.gradient}`}
                  />
                  {s}
                </li>
              ))}
            </ul>

            {/* CTA bar */}
            <div
              className={`flex items-center justify-between rounded-xl bg-gradient-to-r px-4 py-2.5 transition-opacity group-hover:opacity-90 ${role.gradient}`}
            >
              <span className="text-sm font-semibold text-white">Enter as {role.title}</span>
              <svg
                className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Footer note */}
      <p className="relative z-10 mt-14 text-xs text-white/20">
        {schoolConfig.fullName} &nbsp;&middot;&nbsp; {schoolConfig.pipelineName} &nbsp;&middot;&nbsp; Powered
        by AthLink
      </p>
    </div>
  )
}
