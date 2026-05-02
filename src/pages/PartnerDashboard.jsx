import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import schoolConfig from '../config/school'
import athletes from '../data/athletes'
import cfpAdvisors from '../data/cfpAdvisors'
import opportunities from '../data/opportunities'

const SPORTS = ['All Sports', 'Football', 'Basketball', 'Soccer', 'Tennis', 'Swimming', 'Golf', 'Track & Field', 'Volleyball', 'Baseball', 'Cross Country']
const INTERESTS = ['All Interests', 'Finance', 'Technology', 'Marketing', 'Consulting', 'Law', 'Sports Management', 'Data Science', 'Entrepreneurship']

function Sidebar({ activeSection, onSectionChange, currentUser, onLogout }) {
  const NAV = [
    { id: 'overview', label: 'Overview' },
    { id: 'post', label: 'Post a Role' },
    { id: 'athletes', label: 'Browse Athletes' },
    { id: 'cfp', label: 'CFP Content Hub' },
    { id: 'profile', label: 'Company Profile' },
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
          Partner Menu
        </p>
        <ul className="space-y-0.5">
          {NAV.map((item) => (
            <li key={item.id}>
              <button onClick={() => onSectionChange(item.id)}
                className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                  activeSection === item.id ? 'bg-[#B89650] text-white' : 'text-white/50 hover:bg-white/8 hover:text-white'
                }`}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-white/8 p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B89650] to-amber-500 text-sm font-semibold text-white">
            {currentUser?.name?.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{currentUser?.name}</p>
            <p className="truncate text-xs text-white/35">{currentUser?.industry}</p>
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
  const myOps = opportunities.filter((o) => o.postedById === currentUser?.id || o.companyId === currentUser?.id)
  const totalApplicants = myOps.reduce((s, o) => s + o.applicants, 0)
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Welcome, {currentUser?.name} 🏢</h1>
        <p className="text-sm text-gray-500">{currentUser?.industry} · {currentUser?.location}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-amber-50 p-5">
          <p className="text-2xl font-black text-[#B89650]">{myOps.length}</p>
          <p className="text-xs font-semibold text-amber-600">Active Postings</p>
        </div>
        <div className="rounded-2xl bg-blue-50 p-5">
          <p className="text-2xl font-black text-[#0033A0]">{totalApplicants}</p>
          <p className="text-xs font-semibold text-blue-600">Total Applicants</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-5">
          <p className="text-2xl font-black text-emerald-600">{athletes.length}</p>
          <p className="text-xs font-semibold text-emerald-600">Athletes in Pipeline</p>
        </div>
      </div>
      <div>
        <h2 className="mb-3 text-base font-bold text-gray-900">Active Postings</h2>
        {myOps.length > 0 ? (
          <div className="space-y-3">
            {myOps.map((op) => (
              <div key={op.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{op.title}</p>
                  <p className="text-xs text-gray-500">{op.type} · {op.location} · Deadline {op.deadline}</p>
                </div>
                <div className="text-right">
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                    {op.applicants} applicants
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">No active postings yet. Post your first role!</p>
        )}
      </div>
    </div>
  )
}

function PostRoleSection({ currentUser }) {
  const [form, setForm] = useState({ type: 'Internship', title: '', location: '', duration: '', compensation: '', nilFriendly: false, description: '' })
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
        <h2 className="text-xl font-bold text-gray-900">Post a Role or Internship</h2>
        <p className="text-sm text-gray-500">Reach {schoolConfig.name}'s top student-athlete talent pool</p>
      </div>
      {submitted && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
          ✓ Role posted! Athletes will see it matched to their profile.
        </div>
      )}
      <form onSubmit={submit} className="max-w-xl space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500">Type</label>
          <div className="flex gap-2">
            {['Internship', 'Mentorship', 'Shadowing', 'Full-Time'].map((t) => (
              <button key={t} type="button" onClick={() => handle('type', t)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${form.type === t ? 'bg-[#B89650] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        {[
          { key: 'title', label: 'Role Title', placeholder: 'e.g. Marketing Intern' },
          { key: 'location', label: 'Location', placeholder: 'e.g. Dallas, TX or Remote' },
          { key: 'duration', label: 'Duration', placeholder: 'e.g. 10 weeks, Full-Time' },
          { key: 'compensation', label: 'Compensation', placeholder: 'e.g. $25/hr or $60,000/yr' },
        ].map((f) => (
          <div key={f.key}>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500">{f.label}</label>
            <input value={form[f.key]} onChange={(e) => handle(f.key, e.target.value)} placeholder={f.placeholder} required
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm placeholder-gray-400 focus:border-[#B89650] focus:outline-none focus:ring-2 focus:ring-[#B89650]/20" />
          </div>
        ))}
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => handle('nilFriendly', !form.nilFriendly)}
            className={`relative h-6 w-11 rounded-full transition-colors ${form.nilFriendly ? 'bg-purple-500' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${form.nilFriendly ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
          <label className="text-sm font-medium text-gray-700">NIL-Friendly Role</label>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-500">Description & Requirements</label>
          <textarea value={form.description} onChange={(e) => handle('description', e.target.value)} rows={4}
            placeholder="Describe the role, responsibilities, and what you're looking for in a candidate…"
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm placeholder-gray-400 focus:border-[#B89650] focus:outline-none focus:ring-2 focus:ring-[#B89650]/20" />
        </div>
        <button type="submit" className="w-full rounded-xl bg-[#B89650] py-3 text-sm font-semibold text-white hover:bg-amber-700">
          Post Role
        </button>
      </form>
    </div>
  )
}

function BrowseAthletesSection() {
  const [sport, setSport] = useState('All Sports')
  const [interest, setInterest] = useState('All Interests')

  const filtered = athletes.filter((a) => {
    const matchSport = sport === 'All Sports' || a.sport === sport
    const matchInterest = interest === 'All Interests' || a.careerInterests.includes(interest)
    return matchSport && matchInterest
  })

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Browse Matched Athletes</h2>
        <p className="text-sm text-gray-500">Filter {schoolConfig.name} student-athletes by sport and career interests</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {SPORTS.map((s) => (
          <button key={s} onClick={() => setSport(s)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${sport === s ? 'bg-[#B89650] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#B89650] hover:text-[#B89650]'}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {INTERESTS.map((i) => (
          <button key={i} onClick={() => setInterest(i)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${interest === i ? 'bg-[#0033A0] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#0033A0] hover:text-[#0033A0]'}`}>
            {i}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500">{filtered.length} athletes match your filters</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <div key={a.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B89650] to-amber-500 font-bold text-white">
                {a.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{a.name}</p>
                <p className="text-xs text-gray-500">{a.sport} · {a.year}</p>
              </div>
            </div>
            <p className="mb-2 text-xs font-medium text-[#0033A0]">{a.major}</p>
            <div className="mb-3 flex flex-wrap gap-1">
              {a.careerInterests.slice(0, 2).map((i) => (
                <span key={i} className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700">{i}</span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>GPA {a.gpa}</span>
              {a.nilStatus && <span className="rounded-full bg-purple-100 px-2 py-0.5 font-medium text-purple-700">NIL Active</span>}
            </div>
            <button className="mt-3 w-full rounded-xl border border-[#B89650] py-2 text-xs font-semibold text-[#B89650] hover:bg-amber-50">
              View Full Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function CFPHubSection() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">CFP Content Hub & Booking Calendar</h2>
        <p className="text-sm text-gray-500">Sponsor financial literacy sessions and connect your brand with athletes</p>
      </div>
      <div className="rounded-2xl border border-[#B89650]/30 bg-gradient-to-r from-[#0A0A12] to-[#0033A0] p-6 text-white">
        <div className="mb-2 inline-block rounded-full bg-[#B89650]/20 px-3 py-1 text-xs font-semibold text-[#B89650]">
          Partner Opportunity
        </div>
        <h3 className="mb-2 text-lg font-bold">Sponsor a CFP Session Series</h3>
        <p className="mb-4 text-sm text-white/60">
          Sponsor financial literacy sessions and get your company in front of highly engaged student-athletes in a positive, educational context.
        </p>
        <button className="rounded-xl bg-[#B89650] px-5 py-2 text-sm font-semibold text-white hover:bg-amber-600">
          Inquire About Sponsorship
        </button>
      </div>
      <div>
        <h3 className="mb-4 font-semibold text-gray-900">Available CFP Advisors</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cfpAdvisors.map((adv) => (
            <div key={adv.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-3">
                <p className="font-semibold text-gray-900">{adv.name}</p>
                <p className="text-xs font-medium text-[#0033A0]">{adv.credentials}</p>
                <p className="text-xs text-gray-500">{adv.specialty}</p>
              </div>
              <div className="mb-3 flex flex-wrap gap-1">
                {adv.topics.slice(0, 2).map((t) => (
                  <span key={t} className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700">{t}</span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{adv.totalSessions} sessions</span>
                <span className="flex items-center gap-1">
                  <svg className="h-3 w-3 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {adv.rating}
                </span>
              </div>
              <button className="mt-3 w-full rounded-xl bg-[#B89650] py-2 text-xs font-semibold text-white hover:bg-amber-700">
                Schedule Booking
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CompanyProfileSection({ currentUser }) {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Company Profile</h2>
        <p className="text-sm text-gray-500">Your company's presence on {schoolConfig.pipelineName}</p>
      </div>
      <div className="max-w-xl space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B89650] to-amber-500 text-xl font-black text-white">
            {currentUser?.name?.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{currentUser?.name}</h3>
            <p className="text-sm text-gray-500">{currentUser?.industry}</p>
            <p className="text-sm font-medium text-[#B89650]">{currentUser?.location}</p>
          </div>
        </div>
        <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700">{currentUser?.description}</div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Size</p>
            <p className="font-semibold text-gray-800">{currentUser?.size}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">NIL-Friendly</p>
            <p className={`font-semibold ${currentUser?.nilFriendly ? 'text-purple-600' : 'text-gray-400'}`}>
              {currentUser?.nilFriendly ? 'Yes' : 'No'}
            </p>
          </div>
        </div>
        {currentUser?.athletePrograms && (
          <div className="flex items-center gap-2 rounded-xl bg-blue-50 p-3">
            <span className="h-2 w-2 rounded-full bg-[#0033A0]" />
            <span className="text-xs font-medium text-[#0033A0]">Athlete-Friendly Programs Available</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function PartnerDashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('overview')

  const handleLogout = () => { logout(); navigate('/') }

  const renderContent = () => {
    switch (activeSection) {
      case 'post': return <PostRoleSection currentUser={currentUser} />
      case 'athletes': return <BrowseAthletesSection />
      case 'cfp': return <CFPHubSection />
      case 'profile': return <CompanyProfileSection currentUser={currentUser} />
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
