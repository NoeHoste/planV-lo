// Ravito par séance pour Plan Vélo 5 000 km
import { load, save } from './storage'
import { buildFuel } from './fuelCore'
export { fmtClock, itemsLabel, packLabel } from './fuelCore'

export const DEFAULT_FUEL = {
  isoMax: 90,               // g max d'iso dans un bidon de 550 ml
  bottles: [550, 550, 950], // l'iso ne va que dans les 550, le 950 reste à l'eau
  every: 45,
  firstAt: 30
}
export const getFuelPrefs = () => {
  const p = { ...DEFAULT_FUEL, ...load('fuel', {}) }
  delete p.isoPer550
  return p
}
export const setFuelPrefs = (p) => save('fuel', p)

function carbsPerHour(day) {
  const easy = /récup|souple/i.test(day.title) || /^Z1/.test(day.target)
  const q = ['tempo', 'vo2'].includes(day.key)
  if (day.min < 60) return 0
  if (day.min < 120) return easy ? (day.min <= 90 ? 0 : 30) : q ? 45 : 40
  if (day.min < 180) return easy ? 40 : 60
  return 70
}

export function fuelPlan(day, prefs = getFuelPrefs()) {
  if (!day || !['road', 'ht'].includes(day.type) || !day.min) return null
  const indoor = day.type === 'ht'
  let carbs = Math.round(carbsPerHour(day) * (day.min / 60))
  if (indoor && carbs === 0) carbs = 30 // en salle : 1 bidon d'iso léger
  let pre = null
  if (['tempo', 'vo2'].includes(day.key)) pre = { t: 15, note: '10 min avant le 1er bloc' }
  if (day.key === 'test') { pre = { t: 10, note: 'pendant l\'échauffement, 10 min avant le test' }; carbs += 30 }
  return buildFuel({ min: day.min, carbs, rate: indoor ? 750 : 500, bottles: prefs.bottles, isoMax: prefs.isoMax, every: prefs.every, firstAt: prefs.firstAt, pre, indoor })
}
