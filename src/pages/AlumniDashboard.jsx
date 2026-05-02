import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import schoolConfig from '../config/school'
import athletes from '../data/athletes'
import opportunities from '../data/opportunities'

const SPORTS = ['All Sports', 'Football', 'Basketball', 'Soccer', 'Tennis', 'Swimming', 'Golf', 'Track & Field', 'Volleyball', 'Baseball', 'Cross Country']

const OP_TYPES = ['Internship', 'Mentorship', 'Shadowing']

function Sidebar({ activeSection, onSectionChange, currentUser, onLogout }) {
  const NAV = [
    { id: 'overview', label: 'Overview' },
    { id: 'post', label: 'Post Opportunity' },
    { id: 'athletes', label: 'Browse Athletes' },
    { id: 'profile', label: 'My Profile' },
  ]
  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col bg-[#0A0A12]">
      <div className="flex items-center gap-2.5 border-b border-white/8 px-5 py-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#B89650] to-amber-500 text-base font-black text-white">
          M
        </div>
        <div>
          <p className="text-sm font-bold text-white">{schoolConfig.pipelineName}</p>
          <p className="text-[10px] text-white/30">powered by AthLink</p>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4">
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-white/25">
          Alumni Menu
        </p>
        <ul className="space-y-0.5">
          {NAV.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onSectionChange(item.id)}
                className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-[#CC0035] text-white'
                    : 'text-white/50 hover:bg-white/8 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-white/8 p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#CC0035] to-rose-500 text-sm font-semibold text-white">
            {currentUser?.name?.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{currentUser?.name}</p>
            <p className="truncate text-xs text-white/35">{currentUser?.role}</p>
          </div>
          <button onClick={onLogout} className="text-white/30 hover:text-white">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  )
}

function OverviewSection({ currentUser }) {
  const myOps = opportunities.filter((o) => o.postedById === currentUser?.id)
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Welcome back, {currentUser?.name?.split(' ')[0]} 👋</h1>
        <p className="text-sm text-gray-500">{currentUser?.role} · {currentUser?.company}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-rose-50 p-5">
          <p className="text-2xl font-black text-[#CC0035]">{myOps.length}</p>
          <p className="text-xs font-semibold text-rose-600">Posted Opportunities</p>
        </div>
        <div className="rounded-2xl bg-blue-50 p-5">
          <p className="text-2xl font-black text-[#0033A0]">{athletes.length}</p>
          <p className="text-xs font-semibold text-blue-600">Athletes in Pipeline</p>
        </div>
        <div className="rounded-2xl bg-amber-50 p-5">
          <p className="text-2xl font-black text-[#B89650]">{currentUser?.currentMentees || 0}</p>
          <p className="text-xs font-semibold text-amber-600">Current Mentees</p>
        </div>
      </div>
      {myOps.length > 0 && (
        <div>
          <h2 className="mb-3 text-base font-bold text-gray-900">Your Posted Opportunities</h2>
          <div className="space-y-3">
            {myOps.map((op) => (
              <div key={op.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{op.title}</p>
                  <p className="text-xs text-gray-500">{op.type} · {op.location}</p>
                </div>
                <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
                  {op.applicants} applicants
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function PostOpportunitySection({ currentUser }) {
  const [form, setForm] = useState({ type: 'Internship', title: '', location: '', duration: '', compensation: '', description: '' })
  const [submitted, setSubmitted] = useState(false)

  const handle = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Post an Opportunity</h2>
        <p className="text-sm text-gray-500">Share an internship, mentorship, or shadowing experience with {schoolConfig.name} athletes</p>
      </div>
      {submitted && (
        <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-medium text-emerald-700">
          ✓ Opportunity posted successfully! Athletes will see it in their dashboard.
        </div>
      )}
      <form onSubmit={submit} className="max-w-xl space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500">Type</label>
          <div className="flex gap-2">
            {OP_TYPES.map((t) => (
              <button key={t} type="button" onClick={() => handle('type', t)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${form.type === t ? 'bg-[#CC0035] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        {[
          { key: 'title', label: 'Title', placeholder: 'e.g. Investment Banking Summer Analyst' },
          { key: 'location', label: 'Location', placeholder: 'e.g. Dallas, TX or Remote' },
          { key: 'duration', label: 'Duration', placeholder: 'e.g. 10 weeks, 6 months' },
          { key: 'compensation', label: 'Compensation', placeholder: 'e.g. $3,000/month or Free' },
        ].map((f) => (
          <div key={f.key}>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500">{f.label}</label>
            <input value={form[f.key]} onChange={(e) => handle(f.key, e.target.value)} placeholder={f.placeholder} required
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#CC0035] focus:outline-none focus:ring-2 focus:ring-[#CC0035]/15" />
          </div>
        ))}
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500">Description</label>
          <textarea value={form.description} onChange={(e) => handle('description', e.target.value)} rows={4}
            placeholder="Describe the opportunity, what athletes will learn, and requirements…"
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#CC0035] focus:outline-none focus:ring-2 focus:ring-[#CC0035]/15" />
        </div>
        <button type="submit" className="w-full rounded-xl bg-[#CC0035] py-3 text-sm font-semibold text-white hover:bg-rose-700">
          Post Opportunity
        </button>
      </form>
    </div>
  )
}

function BrowseAthletesSection() {
  const [sport, setSport] = useState('All Sports')
  const filtered = sport === 'All Sports' ? athletes : athletes.filter((a) => a.sport === sport)

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Browse Athletes</h2>
        <p className="text-sm text-gray-500">Find {schoolConfig.name} student-athletes by sport and career goals</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {SPORTS.map((s) => (
          <button key={s} onClick={() => setSport(s)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${sport === s ? 'bg-[#CC0035] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#CC0035] hover:text-[#CC0035]'}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <div key={a.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0033A0] to-blue-500 font-bold text-white">
                {a.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{a.name}</p>
                <p className="text-xs text-gray-500">{a.position} · {a.sport} · {a.year}</p>
              </div>
            </div>
            <p className="mb-2 text-xs font-medium text-[#0033A0]">{a.major}</p>
            <div className="mb-3 flex flex-wrap gap-1">
              {a.careerInterests.slice(0, 2).map((i) => (
                <span key={i} className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">{i}</span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">GPA {a.gpa}</span>
              {a.nilStatus && <span className="rounded-full bg-purple-100 px-2 py-0.5 font-medium text-purple-700">NIL Active</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AlumniProfileSection({ currentUser }) {
  const [mentoring, setMentoring] = useState(currentUser?.mentorshipAvailable ?? true)
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">My Alumni Profile</h2>
        <p className="text-sm text-gray-500">Visible to {schoolConfig.name} athletes on the platform</p>
      </div>
      <div className="max-w-xl space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#CC0035] to-rose-500 text-xl font-black text-white">
            {currentUser?.name?.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{currentUser?.name}</h3>
            <p className="text-sm text-gray-500">{currentUser?.role}</p>
            <p className="text-sm font-medium text-[#CC0035]">{currentUser?.company}</p>
          </div>
        </div>
        <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700">{currentUser?.bio}</div>
        <div className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">Mentorship Availability</p>
            <p className="text-xs text-gray-500">Toggle to open / close mentorship spots</p>
          </div>
          <button onClick={() => setMentoring((m) => !m)}
            className={`relative h-6 w-11 rounded-full transition-colors ${mentoring ? 'bg-[#CC0035]' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${mentoring ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Areas of Expertise</p>
          <div className="flex flex-wrap gap-1.5">
            {currentUser?.areasOfExpertise?.map((a) => (
              <span key={a} className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-700">{a}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Sport</p>
            <p className="font-semibold text-gray-800">{currentUser?.sport} · {currentUser?.position}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Class of</p>
            <p className="font-semibold text-gray-800">{currentUser?.graduationYear}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AlumniDashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('overview')

  const handleLogout = () => { logout(); navigate('/') }

  const renderContent = () => {
    switch (activeSection) {
      case 'post': return <PostOpportunitySection currentUser={currentUser} />
      case 'athletes': return <BrowseAthletesSection />
      case 'profile': return <AlumniProfileSection currentUser={currentUser} />
      default: return <OverviewSection currentUser={currentUser} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F7FE]">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} currentUser={currentUser} onLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto">{renderContent()}</main>
    </div>
  )
}
