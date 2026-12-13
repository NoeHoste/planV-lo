// Ce que chaque séance du plan 5 000 km attend, pour la review
import { DAYS } from '../data/plan'
import { isCountedRide, isBike, localDate, addDays } from './stats'

// Zones FC Karvonen du plan (bornes basses)
export const ZONES = [
  { id: 'Z1', bpmLo: 0, bpmHi: 146 },
  { id: 'Z2', bpmLo: 146, bpmHi: 161 },
  { id: 'Z3', bpmLo: 161, bpmHi: 177 },
  { id: 'Z4', bpmLo: 177, bpmHi: 192 },
  { id: 'Z5', bpmLo: 192, bpmHi: 250 }
]

export function specFor(day) {
  if (!day) return null
  const b = { title: day.title, min: day.min, km: day.km || null }
  if (day.type === 'rest' || day.type === 'gym') return { ...b, kind: 'rest' }
  if (day.type === 'run') return { ...b, kind: 'run', capHr: 160, km: null }
  if (day.key === 'test') return { ...b, kind: 'test', testDur: 1200, ftp: 272, maxZone: 4 }
  if (day.key === 'tempo') return { ...b, kind: 'tempo', maxZone: 1, reps: { n: 3, dur: 720, zone: 2, hrLo: 166, hrHi: 176 } }
  if (day.key === 'vo2') return { ...b, kind: 'vo2', maxZone: 1, reps: { n: 5, dur: 240, zone: 4, hrLo: 185 } }
  if (day.key === 'z2ht') return { ...b, kind: 'endu', maxZone: 1, watts: [160, 190], cad: [90, 95] }
  if (day.key === 'long') return { ...b, kind: 'long', maxZone: 1, avgHr: [140, 155], capHr: 175, cad: [85, 95] }
  if (/Z1 </.test(day.target) || /Récup/i.test(day.title)) return { ...b, kind: 'recup', maxZone: 0 }
  return { ...b, kind: 'endu', maxZone: 1, cad: [85, 95] }
}

const OTHER = {
  WeightTraining: ['Musculation', 'Force et gainage : protège les genoux et améliore la transmission de puissance.'],
  Workout: ['Séance', 'Travail complémentaire.'],
  Walk: ['Marche', 'Activité douce : favorise la récupération.'],
  Hike: ['Randonnée', 'Endurance douce, mais de la fatigue en plus pour les jambes.'],
  Swim: ['Natation', 'Cardio sans impact, bonne récupération active.'],
  Yoga: ['Yoga', 'Mobilité et récupération.']
}

function nextOf(date) {
  const d = DAYS.find((x) => x.date === addDays(date, 1))
  if (!d) return null
  return { title: d.title, min: d.min, rest: ['rest', 'gym'].includes(d.type), hard: ['long', 'tempo', 'vo2', 'test'].includes(d.key) }
}

const isRunAct = (a) => /Run$/.test(a.sport_type)

// Regroupe les activités d'une journée : la séance prévue (toutes les sorties comptées) + chaque activité hors plan
export function groupsForDate(date, activities, excluded = []) {
  const day = DAYS.find((d) => d.date === date)
  const acts = activities.filter((a) => localDate(a) === date).sort((a, b) => a.start.localeCompare(b.start))
  if (!acts.length) return []
  const spec = specFor(day)
  const next = nextOf(date)
  let planned = []
  if (day && ['road', 'ht'].includes(day.type)) planned = acts.filter((a) => isCountedRide(a, excluded))
  else if (day?.type === 'run') planned = acts.filter(isRunAct)
  const groups = []
  if (planned.length) groups.push({ key: `${date}:plan`, date, spec, acts: planned, sport: day.type === 'run' ? 'run' : 'bike', next })
  acts.filter((a) => !planned.includes(a)).forEach((a) => {
    const sport = isRunAct(a) ? 'run' : isBike(a) ? 'bike' : 'other'
    const [label, why] = OTHER[a.sport_type] || [a.sport_type === 'MountainBikeRide' ? 'VTT' : a.name, 'Activité complémentaire.']
    groups.push({
      key: `${date}:${a.id}`, date, spec: null, acts: [a], sport, next,
      otherLabel: label, otherWhy: why,
      restDay: !!day && ['rest', 'gym'].includes(day.type) && sport !== 'other',
      extraOnPlanned: planned.length > 0
    })
  })
  return groups
}

export const groupForActivity = (a, activities, excluded) =>
  groupsForDate(localDate(a), activities, excluded).find((g) => g.acts.some((x) => x.id === a.id)) || null
