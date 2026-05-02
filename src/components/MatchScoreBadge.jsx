import { getMatchMeta } from '../utils/matchScore'

export default function MatchScoreBadge({ score, size = 'sm' }) {
  const meta = getMatchMeta(score)

  if (size === 'lg') {
    return (
      <div className={`inline-flex flex-col items-center justify-center w-16 h-16 rounded-2xl ring-2 ${meta.ring} ${meta.bg}`}>
        <span className={`text-xl font-black ${meta.text}`}>{score}</span>
        <span className={`text-[10px] font-semibold ${meta.text} opacity-80`}>match</span>
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${meta.bg} ${meta.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dot}`} />
      {score}% &middot; {meta.label}
    </div>
  )
}
