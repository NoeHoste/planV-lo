import { fuelPlan, fmtClock, itemsLabel } from '../lib/fuel'

// Bloc « Ravito » affiché dans chaque séance vélo
export default function Fuel({ day }) {
  const f = fuelPlan(day)
  if (!f) return null
  const pack = Object.entries(f.pack).filter(([, n]) => n > 0)
  return (
    <div className="fuel">
      <div className="fuel-head">
        <h4>🍌 Ravito</h4>
        <span className="fuel-total">{f.total} g{f.perHour ? ` · ${f.perHour} g/h` : ''}</span>
      </div>

      <div className="fuel-row">
        <span className="fuel-label">Bidons</span>
        <div className="bottles">
          {f.bottles.map((b, i) => (
            <span key={i} className={'bottle ' + b.content}>{b.ml} ml {b.content === 'iso' ? `iso (${b.g} g)` : 'eau'}</span>
          ))}
          {f.refill > 0 && <span className="bottle refill">+ {f.refill} ml à remplir au café</span>}
        </div>
      </div>

      {pack.length > 0 && (
        <div className="fuel-row">
          <span className="fuel-label">Dans les poches</span>
          <b>{pack.map(([n, k]) => `${k} × ${k > 1 ? n.replace('barre', 'barres').replace('gel', 'gels') : n}`).join(' · ')}</b>
        </div>
      )}

      {f.intakes.length > 0 ? (
        <ol className="timeline">
          {f.intakes.map((x) => (
            <li key={x.t}>
              <span className="tl-time">{fmtClock(x.t)}</span>
              <span>{itemsLabel(x.items)} <span className="muted">({x.items.reduce((s, i) => s + i.g, 0)} g)</span>{x.note && <em> — {x.note}</em>}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="muted small">{f.total ? 'L\'iso suffit : pas besoin de manger pendant la séance.' : 'Séance courte et facile : de l\'eau suffit.'}</p>
      )}

      <p className="muted small">
        💧 {f.indoor ? 'En salle on transpire beaucoup' : 'Au froid on a moins soif'} : vise ~{f.rate} ml/h, soit <b>~{f.sip} ml toutes les 12 min</b> (3–4 bonnes gorgées, pas une seule).
        {f.intakes.length > 0 && ' Garde les gels dans une poche intérieure (ils durcissent au froid).'}
      </p>
    </div>
  )
}
