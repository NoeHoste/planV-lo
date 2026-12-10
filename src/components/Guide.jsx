import { useState } from 'react'
import { HR_ZONES, POWER_ZONES, ZONE_COLORS, GUIDE, KEY_SESSIONS } from '../data/plan'

export default function Guide() {
  const [open, setOpen] = useState('knee')
  return (
    <div className="stack">
      <section className="card">
        <h2>Zones FC route</h2>
        <p className="muted small">Karvonen · FC max 207 · FC repos 55 · réserve 152 bpm</p>
        <div className="zones">
          {HR_ZONES.map((z, i) => (
            <div key={z.zone} className="zone" style={{ '--z': ZONE_COLORS[i] }}>
              <span className="zname">{z.zone}</span>
              <b>{z.hr}</b>
              <span className="muted">{z.pct} · RPE {z.rpe}</span>
            </div>
          ))}
        </div>
        <p className="tip">Sorties longues : vise une <b>FC moyenne de 140 à 155</b>, laisse les bosses monter en Z3 sans dépasser 175.</p>
      </section>

      <section className="card">
        <h2>Watts home trainer</h2>
        <p className="muted small">FTP 272 W (Coros) en attendant le test du 14/12</p>
        <table className="ztable">
          <tbody>{POWER_ZONES.map((z, i) => (
            <tr key={z.zone}><td><i className="zdot" style={{ background: ZONE_COLORS[Math.min(i, 4)] }} />{z.zone}</td><td className="muted">{z.pct}</td><td><b>{z.w}</b></td></tr>
          ))}</tbody>
        </table>
      </section>

      <section className="card">
        <h2>Test 20 min (14/12 et 04/01)</h2>
        <dl className="dl">{KEY_SESSIONS.test.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      {GUIDE.map((g) => (
        <section key={g.id} className="card acc">
          <button className="acc-head" onClick={() => setOpen(open === g.id ? null : g.id)} aria-expanded={open === g.id}>
            <span>{g.icon} {g.title}</span><span>{open === g.id ? '−' : '+'}</span>
          </button>
          {open === g.id && <dl className="dl">{g.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
        </section>
      ))}
    </div>
  )
}
