import { useState } from 'react'
import { ProgressRing, CumulChart, WeekBars } from './Charts'
import { DayDetail } from './PlanView'
import { TYPE_META, GOAL_KM, PLAN_START, PLAN_END } from '../data/plan'
import { fmtKm, dayLong, fmtDur, km, localDate, addDays } from '../lib/stats'
import { load, save } from '../lib/storage'
import { DayReviews } from './Review'
import { ZONES, groupsForDate } from '../lib/reviewSpec'

function CheckIn({ today }) {
  const [all, setAll] = useState(() => load('checkins', {}))
  const c = all[today] || {}
  const set = (k, v) => { const next = { ...all, [today]: { ...c, [k]: v } }; setAll(next); save('checkins', next) }
  const yesterday = all[addDays(today, -1)] || {}
  const knee2 = (c.knee ?? 0) >= 3 && (yesterday.knee ?? 0) >= 3
  const hr2 = (c.hr ?? 0) >= 60 && (yesterday.hr ?? 0) >= 60
  return (
    <section className="card">
      <h2>Check-in du matin</h2>
      <div className="checkin">
        <label>Douleur genou droit <b>{c.knee ?? 0}/10</b>
          <input type="range" min="0" max="10" value={c.knee ?? 0} onChange={(e) => set('knee', +e.target.value)} />
        </label>
        <label>FC repos
          <input type="number" inputMode="numeric" placeholder="55" value={c.hr ?? ''} onChange={(e) => set('hr', e.target.value ? +e.target.value : undefined)} />
        </label>
        <label className="row"><input type="checkbox" checked={!!c.tibia} onChange={(e) => set('tibia', e.target.checked)} /> Tibia gauche sensible</label>
      </div>
      {knee2 && <p className="alert danger">Genou ≥ 3/10 deux jours de suite → arrêt 48 h et avis du kiné.</p>}
      {!knee2 && (c.knee ?? 0) >= 3 && <p className="alert warn">Genou ≥ 3/10 → séance du jour en Z1, 1 h max, ou repos.</p>}
      {hr2 && <p className="alert warn">FC repos ≥ 60 deux matins de suite → séance du jour en Z1 courte.</p>}
      {c.tibia && <p className="alert warn">Tibia sensible → pas de course : marche ou repos.</p>}
    </section>
  )
}

export default function Dashboard({ stats, onOpenActivity, goTo, activities = [], excluded = [] }) {
  const { yearKm, remaining, daysLeft, required, delta, days, today, weekList, connected, done, goalDate } = stats
  const todayPlan = days.find((d) => d.date === today)
  const next = days.find((d) => d.date > today && d.type !== 'rest')
  const todayRides = stats.rides.filter((a) => localDate(a) === today)
  const inPlan = today >= PLAN_START && today <= PLAN_END
  const lastRide = stats.rides[0]

  return (
    <div className="stack">
      <section className="card hero">
        <ProgressRing value={yearKm} />
        <div className="hero-stats">
          {done ? (
            <div className="big-msg">🎉 5 000 km atteints{goalDate ? ` le ${goalDate.slice(8, 10)}/${goalDate.slice(5, 7)}` : ''} !</div>
          ) : (
            <>
              <div className="kpi"><span>Reste</span><b>{fmtKm(remaining)} km</b></div>
              <div className="kpi"><span>Jours restants</span><b>{daysLeft}</b></div>
              <div className="kpi"><span>Moyenne requise</span><b>{fmtKm(required)} km/j</b></div>
            </>
          )}
          <div className={'kpi ' + (delta >= 0 ? 'pos' : 'neg')}><span>vs plan à date</span><b>{delta >= 0 ? '+' : ''}{fmtKm(delta)} km</b></div>
          {!connected && <button className="btn small" onClick={() => goTo('settings')}>Connecter Strava pour le cumul en direct</button>}
        </div>
      </section>

      {todayPlan && inPlan && (
        <section className="card today" style={{ '--type': TYPE_META[todayPlan.type].color }}>
          <div className="eyebrow">Aujourd'hui · {dayLong(today)}</div>
          <DayDetail day={todayPlan} open />
          {todayRides.length > 0 && (
            <div className="done-today">
              ✅ Réalisé : {todayRides.map((a) => (
                <button key={a.id} className="link" onClick={() => onOpenActivity(a)}>{fmtKm(km(a.distance))} km en {fmtDur(a.moving_time)}</button>
              ))}
            </div>
          )}
        </section>
      )}
      {!inPlan && today < PLAN_START && (
        <section className="card"><div className="eyebrow">Le plan démarre le 11/12</div><DayDetail day={days[0]} open /></section>
      )}

      <DayReviews groups={groupsForDate(today, activities, excluded)} zones={ZONES} all={activities} />

      {next && (
        <section className="card compact">
          <div className="eyebrow">Prochaine séance · {dayLong(next.date)}</div>
          <div className="next"><span>{TYPE_META[next.type].icon} {next.title}</span><b>{next.km ? `${next.km} km` : next.duration}</b></div>
        </section>
      )}

      <CheckIn today={today} />

      <section className="card">
        <h2>Cumul 2026 : prévu vs réel</h2>
        <CumulChart days={days} today={today} />
        <div className="legend"><span className="lg plan" /> Plan <span className="lg actual" /> Réel (Strava)</div>
      </section>

      <section className="card">
        <h2>Volume hebdo (route + home trainer)</h2>
        <WeekBars weeks={weekList} />
      </section>

      {lastRide && (
        <section className="card compact clickable" onClick={() => onOpenActivity(lastRide)}>
          <div className="eyebrow">Dernière sortie</div>
          <div className="next"><span>{lastRide.name}</span><b>{fmtKm(km(lastRide.distance))} km</b></div>
          <div className="muted small">{dayLong(localDate(lastRide))} · {fmtDur(lastRide.moving_time)}{lastRide.avg_hr ? ` · FC ${Math.round(lastRide.avg_hr)}` : ''}{lastRide.avg_watts ? ` · ${Math.round(lastRide.avg_watts)} W` : ''}</div>
        </section>
      )}

      <section className="card grid3">
        <div className="kpi"><span>Sorties 2026</span><b>{connected ? stats.yearCount : 78}</b></div>
        <div className="kpi"><span>Heures</span><b>{connected ? Math.round(stats.yearHours) : '—'}</b></div>
        <div className="kpi"><span>D+</span><b>{connected ? `${fmtKm(stats.yearElev / 1000)} km` : '—'}</b></div>
      </section>
      <p className="muted small center">Objectif {GOAL_KM.toLocaleString('fr-BE')} km · route + home trainer, VTT exclus</p>
    </div>
  )
}
