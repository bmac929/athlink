import { useState } from 'react'
import MatchScoreBadge from './MatchScoreBadge'

const TYPE_CONFIG = {
  Internship: { bg: 'bg-blue-100', text: 'text-blue-700' },
  Mentorship: { bg: 'bg-rose-100', text: 'text-rose-700' },
  Shadowing: { bg: 'bg-amber-100', text: 'text-amber-700' },
}

const COMPANY_COLORS = {
  'Goldman Sachs': 'from-blue-800 to-blue-600',
  Google: 'from-red-500 to-yellow-400',
  Deloitte: 'from-green-700 to-emerald-500',
  'Dallas Cowboys': 'from-[#0033A0] to-[#B89650]',
  StartupDFW: 'from-purple-600 to-pink-500',
}

export default function OpportunityCard({ opportunity, matchScore }) {
  const [saved, setSaved] = useState(false)
  const typeStyle = TYPE_CONFIG[opportunity.type] || { bg: 'bg-gray-100', text: 'text-gray-600' }
  const companyGradient = COMPANY_COLORS[opportunity.company] || 'from-[#0033A0] to-blue-600'

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${companyGradient} text-sm font-bold text-white`}
          >
            {opportunity.company.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-gray-400">{opportunity.company}</p>
            <h3 className="text-sm font-semibold leading-tight text-gray-900">{opportunity.title}</h3>
          </div>
        </div>
        <button
          onClick={() => setSaved((s) => !s)}
          className={`shrink-0 rounded-lg p-1.5 transition-colors ${
            saved ? 'text-[#CC0035]' : 'text-gray-300 hover:text-gray-500'
          }`}
          aria-label={saved ? 'Unsave' : 'Save'}
        >
          <svg className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </div>

      {/* Match score */}
      {matchScore !== undefined && <MatchScoreBadge score={matchScore} />}

      {/* Meta */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {opportunity.location}
        </span>
        <span className="flex items-center gap-1">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {opportunity.duration}
        </span>
        {opportunity.compensation && opportunity.compensation !== 'Free' && (
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {opportunity.compensation}
          </span>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeStyle.bg} ${typeStyle.text}`}>
          {opportunity.type}
        </span>
        {opportunity.nilFriendly && (
          <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-700">
            NIL-Friendly
          </span>
        )}
        {opportunity.remote && (
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            Remote OK
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-50 pt-2">
        <span className="text-xs text-gray-400">{opportunity.applicants} applicants</span>
        <button className="flex items-center gap-1 text-xs font-semibold text-[#0033A0] transition-colors hover:text-blue-800">
          View Details
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
