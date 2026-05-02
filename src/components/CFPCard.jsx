const GRAD_PALETTE = [
  'from-[#0033A0] to-[#B89650]',
  'from-[#CC0035] to-[#B89650]',
  'from-purple-700 to-[#0033A0]',
  'from-emerald-600 to-[#0033A0]',
  'from-[#0033A0] to-[#CC0035]',
]

export default function CFPCard({ advisor, index = 0 }) {
  const grad = GRAD_PALETTE[index % GRAD_PALETTE.length]

  return (
    <div className="flex w-64 shrink-0 flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      {/* Video thumbnail area */}
      <div className={`relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${grad}`}>
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 flex flex-col items-center gap-2 px-3 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
            <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p className="text-xs font-medium leading-tight text-white/90">{advisor.videoTitle}</p>
        </div>
        {/* Rating */}
        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-white/90 px-2 py-0.5 backdrop-blur">
          <svg className="h-3 w-3 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-bold text-gray-700">{advisor.rating}</span>
        </div>
      </div>

      {/* Advisor info */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900">{advisor.name}</h4>
        <p className="text-xs font-medium text-[#0033A0]">
          {advisor.credentials} &middot; {advisor.specialty}
        </p>
      </div>

      {/* Topics */}
      <div className="flex flex-wrap gap-1">
        {advisor.topics.slice(0, 2).map((t) => (
          <span key={t} className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">
            {t}
          </span>
        ))}
      </div>

      {/* Sessions count */}
      <p className="text-xs text-gray-400">{advisor.totalSessions} sessions completed</p>

      {/* CTA */}
      <button className="mt-auto w-full rounded-xl bg-[#0033A0] py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800">
        Book a Session &middot; {advisor.sessionDuration}min
      </button>
    </div>
  )
}
