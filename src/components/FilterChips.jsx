const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Internship', label: 'Internships' },
  { id: 'Mentorship', label: 'Mentorship' },
  { id: 'Shadowing', label: 'Shadowing' },
  { id: 'nil', label: 'NIL-Friendly' },
  { id: 'remote', label: 'Remote' },
]

export default function FilterChips({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          onClick={() => onChange(f.id)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
            active === f.id
              ? 'bg-[#0033A0] text-white shadow-sm shadow-blue-200'
              : 'bg-white text-gray-500 border border-gray-200 hover:border-[#0033A0] hover:text-[#0033A0]'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
