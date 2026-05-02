import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import schoolConfig from '../config/school'
import { calculateMatchScore } from '../utils/matchScore'
import opportunities from '../data/opportunities'
import alumni from '../data/alumni'
import cfpAdvisors from '../data/cfpAdvisors'
import SearchBar from '../components/SearchBar'
import FilterChips from '../components/FilterChips'
import OpportunityCard from '../components/OpportunityCard'
import CFPCard from '../components/CFPCard'

// ─── Sidebar nav config ──────────────────────────────────────────────────────

const NAV = [
  {
    id: 'opportunities',
    label: 'Opportunities',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'network',
    label: 'My Network',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: 'financial',
    label: 'Financial Hub',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'My Profile',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
]

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ activeSection, onSectionChange, currentUser, onLogout }) {
  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col bg-[#0A0A12]">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-white/8 px-5 py-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#B89650] to-amber-500 text-base font-black text-white">
          M
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white">{schoolConfig.pipelineName}</p>
          <p className="text-[10px] text-white/30">powered by AthLink</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-white/25">
          Main Menu
        </p>
        <ul className="space-y-0.5">
          {NAV.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onSectionChange(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-[#0033A0] text-white'
                    : 'text-white/50 hover:bg-white/8 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Divider */}
        <div className="my-4 border-t border-white/8" />

        {/* Quick stats */}
        <div className="rounded-xl bg-white/5 p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-white/30">
            Your Stats
          </p>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-white/40">Sport</span>
              <span className="font-medium text-white/70">{currentUser?.sport}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/40">Year</span>
              <span className="font-medium text-white/70">{currentUser?.year}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/40">Major</span>
              <span className="max-w-[96px] truncate text-right font-medium text-white/70">
                {currentUser?.major}
              </span>
            </div>
            {currentUser?.nilStatus && (
              <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-purple-500/15 px-2 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                <span className="text-xs font-medium text-purple-300">NIL Active</span>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* User footer */}
      <div className="border-t border-white/8 p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0033A0] to-blue-500 text-sm font-semibold text-white">
            {currentUser?.name?.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{currentUser?.name}</p>
            <p className="truncate text-xs text-white/35">
              {currentUser?.year} · {currentUser?.sport}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="shrink-0 text-white/30 transition-colors hover:text-white"
            title="Sign out"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  )
}

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, accent }) {
  const accents = {
    blue: 'bg-blue-50 text-[#0033A0]',
    red: 'bg-rose-50 text-[#CC0035]',
    gold: 'bg-amber-50 text-[#B89650]',
    green: 'bg-emerald-50 text-emerald-600',
  }
  return (
    <div className={`flex flex-col gap-0.5 rounded-2xl ${accents[accent] || accents.blue} px-5 py-4`}>
      <p className="text-2xl font-black">{value}</p>
      <p className="text-xs font-semibold opacity-75">{label}</p>
      {sub && <p className="text-[11px] opacity-50">{sub}</p>}
    </div>
  )
}

// ─── Network section ──────────────────────────────────────────────────────────

function NetworkSection({ currentUser }) {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">My Network</h2>
        <p className="text-sm text-gray-500">Alumni mentors available for your career track</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {alumni.map((person) => (
          <div key={person.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0033A0] to-blue-500 text-base font-bold text-white">
                {person.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{person.name}</p>
                <p className="text-xs text-gray-500">{person.role}</p>
                <p className="text-xs font-medium text-[#0033A0]">{person.company}</p>
              </div>
            </div>
            <div className="mb-3 flex flex-wrap gap-1">
              {person.areasOfExpertise.slice(0, 3).map((a) => (
                <span key={a} className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">
                  {a}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Played: {person.sport}</span>
              {person.mentorshipAvailable ? (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-medium text-emerald-700">
                  Available
                </span>
              ) : (
                <span className="rounded-full bg-gray-100 px-2 py-0.5 font-medium text-gray-500">
                  Full
                </span>
              )}
            </div>
            {person.mentorshipAvailable && (
              <button className="mt-3 w-full rounded-xl bg-[#0033A0] py-2 text-xs font-semibold text-white hover:bg-blue-800">
                Request Mentorship
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Profile section ──────────────────────────────────────────────────────────

function ProfileSection({ currentUser }) {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">My Profile</h2>
        <p className="text-sm text-gray-500">Your athlete profile visible to alumni and partners</p>
      </div>
      <div className="max-w-xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0033A0] to-blue-500 text-2xl font-black text-white">
            {currentUser?.name?.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{currentUser?.name}</h3>
            <p className="text-sm text-gray-500">
              {currentUser?.position} · {currentUser?.sport} · {currentUser?.year}
            </p>
            <p className="text-sm font-medium text-[#0033A0]">{currentUser?.major}</p>
          </div>
        </div>
        <div className="mb-4 rounded-xl bg-gray-50 p-4">
          <p className="text-sm text-gray-700">{currentUser?.bio}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">GPA</p>
            <p className="font-semibold text-gray-800">{currentUser?.gpa}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Hometown</p>
            <p className="font-semibold text-gray-800">{currentUser?.hometown}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">NIL Status</p>
            <p className={`font-semibold ${currentUser?.nilStatus ? 'text-purple-600' : 'text-gray-400'}`}>
              {currentUser?.nilStatus ? 'Active' : 'Inactive'}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Location Pref.</p>
            <p className="font-semibold text-gray-800">{currentUser?.preferredLocation}</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Career Interests
          </p>
          <div className="flex flex-wrap gap-1.5">
            {currentUser?.careerInterests?.map((i) => (
              <span key={i} className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {i}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Achievements
          </p>
          <ul className="space-y-1">
            {currentUser?.achievements?.map((a) => (
              <li key={a} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B89650]" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// ─── Financial section ────────────────────────────────────────────────────────

function FinancialSection() {
  return (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Financial Literacy Hub</h2>
        <p className="text-sm text-gray-500">
          Expert guidance from certified financial planners who understand athlete finances
        </p>
      </div>

      {/* Featured banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0A0A12] to-[#0033A0] p-6 text-white">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#B89650]/20 blur-3xl" />
        <div className="relative z-10 max-w-sm">
          <span className="mb-3 inline-block rounded-full bg-[#B89650]/20 px-3 py-1 text-xs font-semibold text-[#B89650]">
            Featured Resource
          </span>
          <h3 className="mb-2 text-xl font-bold">NIL & Your Money: The Complete Playbook</h3>
          <p className="mb-4 text-sm text-white/60">
            A comprehensive guide to managing NIL income, tax planning, and long-term wealth for
            college athletes.
          </p>
          <button className="rounded-xl bg-[#B89650] px-5 py-2 text-sm font-semibold text-white hover:bg-amber-600">
            Download Free Guide
          </button>
        </div>
      </div>

      {/* CFP cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Book a 1:1 Session with a CFP®</h3>
          <button className="text-sm font-semibold text-[#0033A0] hover:text-blue-800">
            View all advisors →
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {cfpAdvisors.map((adv, i) => (
            <CFPCard key={adv.id} advisor={adv} index={i} />
          ))}
        </div>
      </div>

      {/* Topics grid */}
      <div>
        <h3 className="mb-4 font-semibold text-gray-900">Browse by Topic</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: 'Budgeting Basics', emoji: '📊', color: 'bg-blue-50 text-blue-700' },
            { label: 'NIL Planning', emoji: '💰', color: 'bg-purple-50 text-purple-700' },
            { label: 'Investing 101', emoji: '📈', color: 'bg-emerald-50 text-emerald-700' },
            { label: 'Student Debt', emoji: '🎓', color: 'bg-amber-50 text-amber-700' },
            { label: 'Career Transition', emoji: '🔄', color: 'bg-rose-50 text-rose-700' },
            { label: 'Entrepreneurship', emoji: '🚀', color: 'bg-indigo-50 text-indigo-700' },
          ].map((t) => (
            <button
              key={t.label}
              className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-left text-sm font-medium transition-opacity hover:opacity-80 ${t.color}`}
            >
              <span className="text-lg">{t.emoji}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main opportunities view ───────────────────────────────────────────────────

function OpportunitiesSection({ currentUser }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const allWithScores = useMemo(
    () =>
      opportunities
        .map((op) => ({ ...op, matchScore: calculateMatchScore(op, currentUser) }))
        .sort((a, b) => b.matchScore - a.matchScore),
    [currentUser]
  )

  const displayed = useMemo(() => {
    const q = search.toLowerCase()
    return allWithScores.filter((op) => {
      const matchesSearch =
        !q ||
        op.title.toLowerCase().includes(q) ||
        op.company.toLowerCase().includes(q) ||
        op.location.toLowerCase().includes(q) ||
        op.industries.some((i) => i.toLowerCase().includes(q)) ||
        op.tags.some((t) => t.toLowerCase().includes(q))

      let matchesFilter = true
      if (filter === 'Internship') matchesFilter = op.type === 'Internship'
      else if (filter === 'Mentorship') matchesFilter = op.type === 'Mentorship'
      else if (filter === 'Shadowing') matchesFilter = op.type === 'Shadowing'
      else if (filter === 'nil') matchesFilter = op.nilFriendly
      else if (filter === 'remote') matchesFilter = op.remote

      return matchesSearch && matchesFilter
    })
  }, [allWithScores, search, filter])

  const avgScore =
    allWithScores.length > 0
      ? Math.round(allWithScores.reduce((s, o) => s + o.matchScore, 0) / allWithScores.length)
      : 0

  return (
    <div className="p-6">
      {/* Welcome */}
      <div className="mb-7">
        <h1 className="text-2xl font-black text-gray-900">
          Good morning, {currentUser?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-gray-500">
          Here are opportunities matched to your profile — sorted by your personal match score.
        </p>
      </div>

      {/* Stats row */}
      <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Opportunities" value={opportunities.length} sub="across all types" accent="blue" />
        <StatCard label="Avg Match Score" value={`${avgScore}%`} sub="based on your profile" accent="gold" />
        <StatCard label="Alumni Mentors" value={alumni.length} sub="available to connect" accent="red" />
        <StatCard label="CFP Advisors" value={cfpAdvisors.length} sub="free sessions" accent="green" />
      </div>

      {/* Search */}
      <div className="mb-3">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Filters */}
      <div className="mb-6">
        <FilterChips active={filter} onChange={setFilter} />
      </div>

      {/* Results header */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">
          {displayed.length} {displayed.length === 1 ? 'result' : 'results'}
          {filter !== 'all' && (
            <span className="ml-1 font-normal text-gray-400">
              · filtered by <span className="font-medium text-[#0033A0]">{filter}</span>
            </span>
          )}
        </p>
        <p className="text-xs text-gray-400">Sorted by match score</p>
      </div>

      {/* Cards grid */}
      {displayed.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {displayed.map((op) => (
            <OpportunityCard key={op.id} opportunity={op} matchScore={op.matchScore} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
          <p className="text-4xl">🔍</p>
          <p className="mt-3 text-sm font-semibold text-gray-700">No matches found</p>
          <p className="text-xs text-gray-400">Try adjusting your search or clearing the filter</p>
          <button
            onClick={() => { setSearch(''); setFilter('all') }}
            className="mt-4 rounded-xl bg-[#0033A0] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Financial Hub teaser */}
      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Financial Literacy Hub</h2>
            <p className="text-xs text-gray-500">
              Certified financial planners who understand athlete finances
            </p>
          </div>
          <button className="rounded-xl border border-[#0033A0] px-4 py-2 text-xs font-semibold text-[#0033A0] hover:bg-blue-50">
            Book a 1:1 CFP Session
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {cfpAdvisors.map((adv, i) => (
            <CFPCard key={adv.id} advisor={adv} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Dashboard shell ──────────────────────────────────────────────────────────

export default function AthleteDashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('opportunities')

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'network':
        return <NetworkSection currentUser={currentUser} />
      case 'financial':
        return <FinancialSection />
      case 'profile':
        return <ProfileSection currentUser={currentUser} />
      default:
        return <OpportunitiesSection currentUser={currentUser} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F7FE]">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-y-auto">{renderContent()}</main>
    </div>
  )
}
