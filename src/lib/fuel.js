// Plan de ravitaillement par séance, calculé avec tes produits et tes bidons.
import { load, save } from './storage'

export const DEFAULT_FUEL = {
  isoPer550: 33,          // g de glucides dans un bidon d'iso de 550 ml (≈ 30 g / 500 ml)
  bottles: [550, 550, 950],
  every: 45,              // minutes entre deux prises solides
  firstAt: 30             // première prise
}
export const getFuelPrefs = () => ({ ...DEFAULT_FUEL, ...load('fuel', {}) })
export const setFuelPrefs = (p) => save('fuel', p)

const BAR = { name: 'barre', g: 20 }
const GEL30 = { name: 'gel 30', g: 30 }
const GEL45 = { name: 'gel 45', g: 45 }
// Combinaisons possibles à une prise
const OPTIONS = [[BAR], [GEL30], [BAR, BAR], [GEL45], [GEL30, BAR], [GEL45, BAR], [GEL45, GEL30]]

const QUALITY = ['tempo', 'vo2']

export const fmtClock = (m) => `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, '0')}`

function carbsPerHour(day) {
  const easy = /récup|souple/i.test(day.title) || /^Z1/.test(day.target)
  const q = QUALITY.includes(day.key)
  if (day.min < 60) return 0
  if (day.min < 120) return easy ? (day.min <= 90 ? 0 : 30) : q ? 45 : 40
  if (day.min < 180) return easy ? 40 : 60
  return 70
}

export function fuelPlan(day, prefs = getFuelPrefs()) {
  if (!day || !['road', 'ht'].includes(day.type) || !day.min) return null
  const indoor = day.type === 'ht'
  const h = day.min / 60
  const rate = indoor ? 750 : 500 // ml/h : hiver dehors / home trainer en salle
  const fluid = Math.round((rate * h) / 50) * 50
  let carbs = Math.round(carbsPerHour(day) * h)

  // Bidons : plus petite combinaison qui couvre le besoin, sinon tout + remplissage
  const bottles = prefs.bottles
  let best = null
  for (let mask = 1; mask < 1 << bottles.length; mask++) {
    const set = bottles.filter((_, i) => mask & (1 << i))
    const sum = set.reduce((s, v) => s + v, 0)
    if (sum >= fluid * 0.9 && (!best || sum < best.sum)) best = { set, sum }
  }
  const all = bottles.reduce((s, v) => s + v, 0)
  if (!best) best = { set: [...bottles], sum: all }
  const gap = fluid - best.sum
  const refill = gap > 150 ? Math.round(gap / 50) * 50 : 0

  // Iso dans les plus gros bidons tant qu'on ne dépasse pas le besoin en glucides
  const gPerMl = prefs.isoPer550 / 550
  let isoCarbs = 0
  const chosen = [...best.set].sort((a, b) => b - a).map((ml) => {
    const g = Math.round(ml * gPerMl)
    if (carbs > 0 && isoCarbs + g <= carbs + 10) { isoCarbs += g; return { ml, content: 'iso', g } }
    return { ml, content: 'eau', g: 0 }
  })
  if (indoor && carbs === 0 && day.min >= 45) { chosen[0] = { ...chosen[0], content: 'iso', g: Math.round(chosen[0].ml * gPerMl) }; isoCarbs = chosen[0].g; carbs = isoCarbs }

  // Prises solides toutes les `every` minutes
  const intakes = []
  const q = QUALITY.includes(day.key)
  let remaining = indoor && day.min < 60 ? 0 : carbs - isoCarbs
  if (day.key === 'test') {
    intakes.push({ t: 10, items: [GEL30], note: '10 min avant le test (pendant l\'échauffement)' })
    carbs += 30
  }
  const times = []
  for (let t = q ? 15 : prefs.firstAt; t <= day.min - 20; t += prefs.every) times.push(t)
  if (remaining > 12 && times.length) {
    times.forEach((t, i) => {
      const left = times.length - i
      const tgt = remaining / left
      if (tgt < 10) return
      const firstHalf = t < day.min / 2
      let pick = null, bestScore = Infinity
      for (const opt of OPTIONS) {
        const g = opt.reduce((s, x) => s + x.g, 0)
        const hasBar = opt.includes(BAR), onlyBars = opt.every((x) => x === BAR)
        let score = Math.abs(g - tgt)
        if (firstHalf && !hasBar) score += 10       // barres dans la 1re moitié (digestion plus facile)
        if (!firstHalf && onlyBars) score += 10     // gels dans la 2de moitié
        if (q && i === 0 && hasBar) continue      // avant les intervalles : un gel seul
        if (score < bestScore) { bestScore = score; pick = opt }
      }
      const g = pick.reduce((s, x) => s + x.g, 0)
      remaining -= g
      intakes.push({ t, items: pick, note: q && i === 0 ? '10 min avant le 1er bloc' : '' })
    })
  }

  const solid = intakes.reduce((s, x) => s + x.items.reduce((a, b) => a + b.g, 0), 0)
  const total = isoCarbs + solid
  const pack = { 'gel 45': 0, 'gel 30': 0, barre: 0 }
  intakes.forEach((x) => x.items.forEach((it) => pack[it.name]++))
  const sip = Math.round((rate / 60) * 12 / 10) * 10 // ml toutes les ~12 min

  return { indoor, fluid, rate, bottles: chosen, refill, isoCarbs, intakes, total, perHour: Math.round(total / h), target: carbs, pack, sip }
}

export const itemsLabel = (items) => {
  const c = {}
  items.forEach((i) => (c[i.name] = (c[i.name] || 0) + 1))
  return Object.entries(c).map(([n, k]) => (k > 1 ? `${k} ${n.replace('barre', 'barres').replace('gel', 'gels')}` : `1 ${n}`)).join(' + ')
}
