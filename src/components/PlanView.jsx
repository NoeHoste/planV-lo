import { useState } from 'react'
import { TYPE_META, KEY_SESSIONS, LEG_DAY, WEEK_LOAD } from '../data/plan'
import { dayLabel, fmtKm, localDate, km, fmtDur } from '../lib/stats'
import Fuel from './Fuel'

const STATUS = {
  done: ['✅', 'Fait'],
  partial: ['🟡', 'Partiel'],
  missed: ['⭕', 'Manqué'],
  today: ['📍', "Aujourd'hui"],
  upcoming: ['', ''],
  rest: ['', ''],
  extra: ['➕', 'Bonus']
}

export function DayDetail({ day, open: forceOpen }) {
  const [open, setOpen] = useState(false)
  const show = forceOpen || open
  const key = day.key && KEY_SESSIONS[day.key]
  const meta = TYPE_META[day.type]
  return (
    <div className="day-detail">
      <div className="day-title">
        <span className="tag" style={{ background: meta.color }}>{meta.icon} {meta.label}</span>
        {day.quality && <span className="tag q">Qualité</span>}
        {day.risk && <span className="tag risk" title="Jour à risque pour le genou ou le tibia">⚠️ Genou</span>}
        {day.margin && <span className="tag margin">Marge</span>}
      </div>
      <h3>{day.title}</h3>
      <div className="facts">
        <div><span>Durée</span><b>{day.duration}</b></div>
        <div><span>Distance</span><b>{day.km ? `${day.km} km` : '—'}</b></div>
        <div className="wide"><span>Cible</span><b>{day.target}</b></div>
      </div>
      {(key || day.gym) && !forceOpen && (
        <button className="link" onClick={() => setOpen(!open)}>{open ? 'Masquer le détail' : 'Voir le détail de la séance'}</button>
      )}
      <Fuel day={day} />
      {show && key && (
        <div className="session">
          <h4>{key.title}</h4>
          <dl>{key.items.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}</dl>
        </div>
      )}
      {show && day.gym === 'legs' && (
        <div className="session">
          <h4>💪 Jambes allégées</h4>
          <ul>{LEG_DAY.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      )}
    </div>
  )
}

export default function PlanView({ stats, onOpenActivity }) {
  const [sel, setSel] = useState(stats.today)
  const ridesByDay = {}
  stats.rides.forEach((a) => { (ridesByDay[localDate(a)] ||= []).push(a) })
  const weeks = []
  stats.days.forEach((d) => {
    const isMonday = new Date(d.date + 'T12:00:00').getDay() === 1
    if (isMonday || !weeks.length) weeks.push([])
    weeks[weeks.length - 1].push(d)
  })

  return (
    <div className="stack">
      <section className="card">
        <h2>Charge par semaine</h2>
        <div className="load">
          {WEEK_LOAD.map((w) => (
            <div key={w.label} className="load-item">
              <div className="load-bar"><i style={{ height: `${(w.km / Math.max(...WEEK_LOAD.map((x) => x.km))) * 100}%` }} /></div>
              <b>{w.km}</b><span>{w.label}</span>
            </div>
          ))}
        </div>
      </section>

      {weeks.map((wk, i) => {
        const planned = wk.reduce((s, d) => s + d.km, 0)
        const actual = wk.reduce((s, d) => s + d.actual, 0)
        return (
          <section key={i} className="card">
            <div className="week-head">
              <h2>Semaine {wk[0].date.slice(8, 10)}/{wk[0].date.slice(5, 7)} → {wk[wk.length - 1].date.slice(8, 10)}/{wk[wk.length - 1].date.slice(5, 7)}</h2>
              <span className="muted">{fmtKm(actual, 0)} / {planned} km</span>
            </div>
            <div className="days">
              {wk.map((d) => {
                const meta = TYPE_META[d.type]
                const [icon, label] = STATUS[d.status]
                const isSel = sel === d.date
                return (
                  <div key={d.date} className={`day ${d.status} ${isSel ? 'sel' : ''}`} style={{ '--type': meta.color }}>
                    <button className="day-row" onClick={() => setSel(isSel ? null : d.date)} aria-expanded={isSel}>
                      <span className="day-date">{dayLabel(d.date)}</span>
                      <span className="day-name">{meta.icon} {d.title}{d.risk ? ' ⚠️' : ''}</span>
                      <span className="day-km">
                        {d.km || d.actual ? <><b>{d.actual ? fmtKm(d.actual, 0) : '–'}</b>/{d.km}</> : ''}
                        {icon && <span title={label}> {icon}</span>}
                      </span>
                    </button>
                    {d.km > 0 && <div className="day-progress"><i style={{ width: `${Math.min(100, (d.actual / d.km) * 100)}%` }} /></div>}
                    {isSel && (
                      <div className="day-body">
                        <DayDetail day={d} />
                        {(ridesByDay[d.date] || []).map((a) => (
                          <button key={a.id} className="ride-chip" onClick={() => onOpenActivity(a)}>
                            🚴 {a.name} · {fmtKm(km(a.distance))} km · {fmtDur(a.moving_time)}{a.avg_hr ? ` · ${Math.round(a.avg_hr)} bpm` : ''}
                          </button>
                        ))}
                        {d.plannedCum && <div className="muted small">Cumul prévu fin de journée : {fmtKm(d.plannedCum, 0)} km{d.actualCum ? ` · réel : ${fmtKm(d.actualCum, 0)} km` : ''}</div>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
      <p className="muted small center">Toutes les séances vélo se font sur route. Course à pied (26/12) : footing facile, palpation du tibia avant.</p>
    </div>
  )
}
