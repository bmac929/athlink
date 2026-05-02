// Computes a 0-100 match score between an opportunity and an athlete profile.
// Three signals: career interest overlap, sport/athlete connection, location match.
export function calculateMatchScore(opportunity, athlete) {
  if (!athlete || !opportunity) return 0

  let score = 0

  // Career interest overlap — up to 40 pts
  const opIndustries = opportunity.industries || []
  const athleteInterests = athlete.careerInterests || []
  const overlap = opIndustries.filter(i => athleteInterests.includes(i)).length
  score += Math.min(overlap * 20, 40)

  // Sport / athlete connection — up to 30 pts
  const preferredSports = opportunity.preferredSports || []
  if (preferredSports.length > 0 && preferredSports.includes(athlete.sport)) {
    score += 30
  } else if (opportunity.athleteFriendly) {
    score += 12
  }

  // Location match — up to 30 pts
  const athleteCity = (athlete.preferredLocation || '').split(',')[0].trim().toLowerCase()
  const opCity = (opportunity.location || '').split(',')[0].trim().toLowerCase()
  if (athleteCity && opCity && opCity === athleteCity) {
    score += 30
  } else if (opportunity.remote) {
    score += 15
  }

  return Math.min(score, 100)
}

export function getMatchMeta(score) {
  if (score >= 90) return { label: 'Excellent Match', bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500', ring: 'ring-emerald-200' }
  if (score >= 70) return { label: 'Strong Match', bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', ring: 'ring-blue-200' }
  if (score >= 50) return { label: 'Good Match', bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', ring: 'ring-amber-200' }
  return { label: 'Fair Match', bg: 'bg-gray-100', text: 'text-gray-500', dot: 'bg-gray-400', ring: 'ring-gray-200' }
}
