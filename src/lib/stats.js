import { DAYS, BASELINE, GOAL_KM, YEAR, PLAN_START } from '../data/plan'

export const BIKE_TYPES = ['Ride', 'VirtualRide', 'GravelRide']
// VTT (trajets vers la salle) exclus du cumul
export const isCountedRide = (a, excluded = []) => BIKE_TYPES.includes(a.sport_type) && !excluded.includes(a.id)
export const isBike = (a) => /Ride$/.test(a.sport_type)

export const localDate = (a) => a.start_local.slice(0, 10)

export function todayISO() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const addDays = (iso, n) => {
  const d = new Date(iso + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

export const diffDays = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000)

const fmtDay = new Intl.DateTimeFormat('fr-BE', { weekday: 'short', day: '2-digit', month: '2-digit' })
const fmtLong = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' })
export const dayLabel = (iso) => fmtDay.format(new Date(iso + 'T12:00:00'))
export const dayLong = (iso) => fmtLong.format(new Date(iso + 'T12:00:00'))

export const km = (m) => (m || 0) / 1000
export const fmtKm = (v, d = 1) => v.toLocaleString('fr-BE', { minimumFractionDigits: d, maximumFractionDigits: d })
export const fmtDur = (s) => {
  if (!s) return '—'
  const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60)
  return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`
}
export const fmtSpeed = (ms) => (ms ? (ms * 3.6).toFixed(1).replace('.', ',') + ' km/h' : '—')

// Construit toutes les métriques à partir des activités Strava (ou de la base si non connecté)
export function computeStats(activities, excluded) {
  const connected = activities && activities.length > 0
  const rides = connected ? activities.filter((a) => isCountedRide(a, excluded)) : []
  const kmByDay = {}
  rides.forEach((a) => {
    const d = localDate(a)
    kmByDay[d] = (kmByDay[d] || 0) + km(a.distance)
  })

  const today = todayISO()
  const yearRides = rides.filter((a) => a.start_local.startsWith(String(YEAR)))
  const yearKm = connected ? yearRides.reduce((s, a) => s + km(a.distance), 0) : BASELINE.km
  const yearHours = yearRides.reduce((s, a) => s + (a.moving_time || 0), 0) / 3600
  const yearElev = yearRides.reduce((s, a) => s + (a.elevation || 0), 0)

  // Cumul avant le début du plan (réel si connecté)
  const beforePlan = connected
    ? yearRides.filter((a) => localDate(a) < PLAN_START).reduce((s, a) => s + km(a.distance), 0)
    : BASELINE.km

  // Cumul prévu / réel jour par jour
  let plannedCum = beforePlan, actualCum = beforePlan
  const days = DAYS.map((d) => {
    const inYear = d.date.startsWith(String(YEAR))
    if (inYear) plannedCum += d.km
    const actual = kmByDay[d.date] || 0
    const past = d.date < today
    if (inYear && d.date <= today) actualCum += actual
    const status = d.date === today ? 'today' : past ? (d.km === 0 ? (actual > 0 ? 'extra' : 'rest') : actual >= d.km * 0.85 ? 'done' : actual > 0 ? 'partial' : 'missed') : 'upcoming'
    return { ...d, actual, plannedCum: inYear ? plannedCum : null, actualCum: inYear && d.date <= today ? actualCum : null, status }
  })

  const remaining = Math.max(0, GOAL_KM - yearKm)
  const endOfYear = `${YEAR}-12-31`
  const daysLeft = Math.max(0, diffDays(today, endOfYear) + (kmByDay[today] ? 0 : 1))
  const required = daysLeft ? remaining / daysLeft : 0

  // Prévu à date (jusqu'à aujourd'hui inclus) vs réalisé
  const plannedToDate = beforePlan + DAYS.filter((d) => d.date <= today && d.date.startsWith(String(YEAR))).reduce((s, d) => s + d.km, 0)
  const delta = yearKm - plannedToDate

  // Volume par semaine (lundi → dimanche), 12 dernières semaines
  const weeks = {}
  rides.forEach((a) => {
    const d = new Date(localDate(a) + 'T12:00:00')
    const monday = new Date(d); monday.setDate(d.getDate() - ((d.getDay() + 6) % 7))
    const key = monday.toISOString().slice(0, 10)
    weeks[key] = weeks[key] || { km: 0, h: 0, elev: 0, n: 0 }
    weeks[key].km += km(a.distance); weeks[key].h += (a.moving_time || 0) / 3600; weeks[key].elev += a.elevation || 0; weeks[key].n++
  })
  const thisMonday = (() => { const d = new Date(today + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10) })()
  const weekList = Array.from({ length: 12 }, (_, i) => {
    const k = addDays(thisMonday, -7 * (11 - i))
    return { monday: k, ...(weeks[k] || { km: 0, h: 0, elev: 0, n: 0 }) }
  })

  const done = yearKm >= GOAL_KM
  const goalDate = (() => {
    let c = 0
    for (const a of [...yearRides].sort((x, y) => x.start_local.localeCompare(y.start_local))) {
      c += km(a.distance)
      if (c >= GOAL_KM) return localDate(a)
    }
    return null
  })()

  return { connected, rides, kmByDay, yearKm, yearHours, yearElev, yearCount: yearRides.length, remaining, daysLeft, required, plannedToDate, delta, days, weekList, today, done, goalDate, beforePlan }
}
