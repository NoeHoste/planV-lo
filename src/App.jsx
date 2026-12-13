import { useCallback, useEffect, useMemo, useState } from 'react'
import Dashboard from './components/Dashboard'
import PlanView from './components/PlanView'
import Activities, { ActivityDetail } from './components/Activities'
import Guide from './components/Guide'
import Settings from './components/Settings'
import { handleRedirect, isConnected, syncActivities } from './lib/strava'
import { computeStats } from './lib/stats'
import { load, save } from './lib/storage'

const TABS = [
  ['home', 'Accueil', '🏠'],
  ['plan', 'Plan', '🗓️'],
  ['acts', 'Activités', '🚴'],
  ['guide', 'Guide', '📘'],
  ['settings', 'Réglages', '⚙️']
]

export default function App() {
  const [tab, setTab] = useState(() => (location.hash.slice(1) || 'home'))
  const [activities, setActivities] = useState(() => load('strava.activities', []))
  const [excluded, setExcludedState] = useState(() => load('excluded', []))
  const [connected, setConnected] = useState(isConnected())
  const [athlete, setAthlete] = useState(() => load('strava.athlete', null))
  const [syncing, setSyncing] = useState(false)
  const [lastSync, setLastSync] = useState(() => load('strava.lastSync', null))
  const [error, setError] = useState('')
  const [open, setOpen] = useState(null)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [online, setOnline] = useState(navigator.onLine)

  const goTo = (t) => { setTab(t); history.replaceState(null, '', '#' + t); window.scrollTo(0, 0) }
  const setExcluded = (x) => { setExcludedState(x); save('excluded', x) }

  const sync = useCallback(async (full = false) => {
    if (!isConnected() || !navigator.onLine) return
    setSyncing(true); setError('')
    try {
      const all = await syncActivities({ full })
      setActivities(all); setLastSync(Date.now()); setConnected(true)
    } catch (e) {
      setError(e.message); setConnected(isConnected())
    } finally { setSyncing(false) }
  }, [])

  // Retour OAuth + synchro initiale
  useEffect(() => {
    handleRedirect()
      .then((ath) => { if (ath) { setAthlete(ath); setConnected(true); goTo('home'); return sync(true) } return sync(false) })
      .catch((e) => setError(e.message))
  }, [sync])

  // Synchro "temps réel" : toutes les 5 min quand l'app est visible + au retour sur l'app
  useEffect(() => {
    const onVis = () => { if (document.visibilityState === 'visible' && Date.now() - (load('strava.lastSync', 0)) > 60_000) sync(false) }
    const id = setInterval(() => document.visibilityState === 'visible' && sync(false), 5 * 60_000)
    document.addEventListener('visibilitychange', onVis)
    const on = () => { setOnline(true); sync(false) }, off = () => setOnline(false)
    window.addEventListener('online', on); window.addEventListener('offline', off)
    const onHash = () => setTab(location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', onHash)
    const bip = (e) => { e.preventDefault(); setInstallPrompt(e) }
    window.addEventListener('beforeinstallprompt', bip)
    return () => { clearInterval(id); window.removeEventListener('hashchange', onHash); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('online', on); window.removeEventListener('offline', off); window.removeEventListener('beforeinstallprompt', bip) }
  }, [sync])

  const stats = useMemo(() => computeStats(activities, excluded), [activities, excluded])

  const install = async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; setInstallPrompt(null) }

  return (
    <div className="app">
      <header className="top">
        <div className="brand"><img src={import.meta.env.BASE_URL + 'icon.svg'} alt="" /> Plan Vélo <span>5 000 km</span></div>
        <div className="sync">
          {!online && <span className="pill off">Hors ligne</span>}
          {connected && (
            <button className={'pill ' + (syncing ? 'spin' : '')} onClick={() => sync(false)} title="Synchroniser avec Strava">
              {syncing ? '⟳ Synchro' : `⟳ ${lastSync ? new Date(lastSync).toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' }) : 'Strava'}`}
            </button>
          )}
        </div>
      </header>
      {error && <div className="alert danger banner" onClick={() => setError('')}>{error}</div>}

      <main>
        {tab === 'home' && <Dashboard stats={stats} onOpenActivity={setOpen} goTo={goTo} activities={activities} excluded={excluded} />}
        {tab === 'plan' && <PlanView stats={stats} onOpenActivity={setOpen} />}
        {tab === 'acts' && <Activities activities={activities} excluded={excluded} setExcluded={setExcluded} onOpen={setOpen} connected={connected && activities.length > 0} goTo={goTo} />}
        {tab === 'guide' && <Guide />}
        {tab === 'settings' && <Settings connected={connected} athlete={athlete} activities={activities} onSync={sync} syncing={syncing} lastSync={lastSync} installPrompt={installPrompt} onInstall={install} />}
      </main>

      {open && <ActivityDetail activity={open} onClose={() => setOpen(null)} excluded={excluded} setExcluded={setExcluded} activities={activities} />}

      <nav className="tabs">
        {TABS.map(([k, l, i]) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => goTo(k)}><span>{i}</span>{l}</button>
        ))}
      </nav>
    </div>
  )
}
