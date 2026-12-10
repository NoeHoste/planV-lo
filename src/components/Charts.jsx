import { GOAL_KM } from '../data/plan'
import { dayLabel, fmtKm } from '../lib/stats'

// Anneau de progression vers 5 000 km
export function ProgressRing({ value, goal = GOAL_KM, size = 180 }) {
  const r = size / 2 - 14
  const c = 2 * Math.PI * r
  const p = Math.min(1, value / goal)
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="ring" role="img" aria-label={`${Math.round(p * 100)} % de l'objectif`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--track)" strokeWidth="14" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent)" strokeWidth="14" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dashoffset .8s ease' }} />
      <text x="50%" y="46%" textAnchor="middle" className="ring-big">{fmtKm(value, 0)}</text>
      <text x="50%" y="62%" textAnchor="middle" className="ring-small">/ {fmtKm(goal, 0)} km · {Math.round(p * 100)} %</text>
    </svg>
  )
}

// Cumul prévu vs réel du 11/12 au 31/12
export function CumulChart({ days, today }) {
  const pts = days.filter((d) => d.plannedCum != null)
  const W = 640, H = 220, L = 44, R = 12, T = 12, B = 26
  const min = Math.floor((pts[0].plannedCum - pts[0].km - 50) / 100) * 100
  const max = Math.max(GOAL_KM + 100, ...pts.map((d) => d.plannedCum), ...pts.map((d) => d.actualCum || 0))
  const x = (i) => L + (i / (pts.length - 1)) * (W - L - R)
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B)
  const planned = pts.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.plannedCum)}`).join('')
  const act = pts.filter((d) => d.actualCum != null)
  const actual = act.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.actualCum)}`).join('')
  const ticks = []
  for (let v = Math.ceil(min / 200) * 200; v <= max; v += 200) ticks.push(v)
  const ti = pts.findIndex((d) => d.date === today)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Cumul prévu et réel">
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="grid" />
          <text x={L - 6} y={y(v) + 4} textAnchor="end" className="axis">{v}</text>
        </g>
      ))}
      <line x1={L} x2={W - R} y1={y(GOAL_KM)} y2={y(GOAL_KM)} className="goal-line" />
      <text x={W - R} y={y(GOAL_KM) - 5} textAnchor="end" className="goal-text">5 000 km</text>
      {ti >= 0 && <line x1={x(ti)} x2={x(ti)} y1={T} y2={H - B} className="today-line" />}
      <path d={planned} className="line-plan" />
      {actual && <path d={actual} className="line-actual" />}
      {act.length > 0 && <circle cx={x(act.length - 1)} cy={y(act[act.length - 1].actualCum)} r="5" className="dot-actual" />}
      {pts.map((d, i) => (i % 4 === 0 || i === pts.length - 1) && (
        <text key={d.date} x={x(i)} y={H - 6} textAnchor="middle" className="axis">{d.date.slice(8, 10)}/{d.date.slice(5, 7)}</text>
      ))}
    </svg>
  )
}

// Barres de volume hebdo
export function WeekBars({ weeks, target = 290 }) {
  const W = 640, H = 170, L = 34, B = 24, T = 14
  const max = Math.max(target * 1.1, ...weeks.map((w) => w.km))
  const bw = (W - L) / weeks.length
  const y = (v) => T + (1 - v / max) * (H - T - B)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Volume par semaine">
      <line x1={L} x2={W} y1={y(target)} y2={y(target)} className="goal-line" />
      <text x={W - 2} y={y(target) - 4} textAnchor="end" className="goal-text">{target} km/sem.</text>
      {weeks.map((w, i) => (
        <g key={w.monday}>
          <rect x={L + i * bw + bw * 0.18} y={y(w.km)} width={bw * 0.64} height={Math.max(0, H - B - y(w.km))} rx="4"
            className={i === weeks.length - 1 ? 'bar bar-current' : 'bar'}>
            <title>{`Semaine du ${dayLabel(w.monday)} : ${fmtKm(w.km, 0)} km, ${w.h.toFixed(1)} h, ${Math.round(w.elev)} m D+`}</title>
          </rect>
          {w.km > 0 && <text x={L + i * bw + bw / 2} y={y(w.km) - 4} textAnchor="middle" className="bar-label">{Math.round(w.km)}</text>}
          <text x={L + i * bw + bw / 2} y={H - 6} textAnchor="middle" className="axis">{w.monday.slice(8, 10)}/{w.monday.slice(5, 7)}</text>
        </g>
      ))}
    </svg>
  )
}

// Courbe d'un stream (FC, puissance, altitude…) en fonction de la distance
export function StreamChart({ x, y, color, label, unit, bands }) {
  if (!x || !y || !y.length) return null
  const W = 640, H = 140, L = 38, T = 8, B = 18
  const step = Math.max(1, Math.floor(y.length / 400))
  const xs = [], ys = []
  for (let i = 0; i < y.length; i += step) { xs.push(x[i]); ys.push(y[i]) }
  const minY = Math.min(...ys), maxY = Math.max(...ys)
  const lo = bands ? Math.min(minY, bands[0].lo) : minY
  const hi = Math.max(maxY, lo + 1)
  const maxX = xs[xs.length - 1] || 1
  const px = (v) => L + (v / maxX) * (W - L - 4)
  const py = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B)
  const d = xs.map((v, i) => `${i ? 'L' : 'M'}${px(v).toFixed(1)},${py(ys[i]).toFixed(1)}`).join('')
  const avg = Math.round(y.reduce((s, v) => s + v, 0) / y.length)
  return (
    <div className="stream">
      <div className="stream-head"><span style={{ color }}>{label}</span><span className="muted">moy. {avg} {unit} · max {Math.round(maxY)} {unit}</span></div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart">
        {bands && bands.map((b, i) => b.hi > lo && b.lo < hi && (
          <rect key={i} x={L} width={W - L - 4} y={py(Math.min(b.hi, hi))} height={Math.max(0, py(Math.max(b.lo, lo)) - py(Math.min(b.hi, hi)))} fill={b.color} opacity="0.09" />
        ))}
        <text x={L - 6} y={T + 8} textAnchor="end" className="axis">{Math.round(hi)}</text>
        <text x={L - 6} y={H - B} textAnchor="end" className="axis">{Math.round(lo)}</text>
        <path d={d} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
        <text x={W - 4} y={H - 4} textAnchor="end" className="axis">{(maxX / 1000).toFixed(0)} km</text>
      </svg>
    </div>
  )
}

// Tracé GPS en SVG (sans fond de carte)
export function RouteMap({ coords, height = 220 }) {
  if (!coords || coords.length < 2) return null
  const lats = coords.map((c) => c[0]), lngs = coords.map((c) => c[1])
  const minLat = Math.min(...lats), maxLat = Math.max(...lats), minLng = Math.min(...lngs), maxLng = Math.max(...lngs)
  const k = Math.cos(((minLat + maxLat) / 2) * Math.PI / 180)
  const w = (maxLng - minLng) * k || 0.001, h = maxLat - minLat || 0.001
  const W = 640, H = height, pad = 14
  const s = Math.min((W - 2 * pad) / w, (H - 2 * pad) / h)
  const ox = (W - w * s) / 2, oy = (H - h * s) / 2
  const d = coords.map(([la, ln], i) => `${i ? 'L' : 'M'}${(ox + (ln - minLng) * k * s).toFixed(1)},${(oy + (maxLat - la) * s).toFixed(1)}`).join('')
  const [sl, sg] = coords[0], [el, eg] = coords[coords.length - 1]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart map">
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={ox + (sg - minLng) * k * s} cy={oy + (maxLat - sl) * s} r="6" fill="#3fbf7f" />
      <circle cx={ox + (eg - minLng) * k * s} cy={oy + (maxLat - el) * s} r="6" fill="#e5484d" />
    </svg>
  )
}
