// Plan vélo 18/12/2026 – 31/12/2026 : objectif 5 000 km pile le 31/12

export const GOAL_KM = 5000
export const YEAR = 2026
// Cumul au 17/12/2026 (route + home trainer), utilisé tant que Strava n'est pas connecté
export const BASELINE = { date: '2026-12-17', km: 4489 }
export const PLAN_START = '2026-12-18'
export const PLAN_END = '2026-12-31'

// type : road | ht | run | rest | gym
// 4 489 + 511 km prévus = 5 000 km le 31/12
export const DAYS = [
  { date: '2026-12-18', min: 150, type: 'road', title: 'Tempo en FC', duration: '2 h 30', km: 65, target: '3×12 min à 166–176 bpm', key: 'tempo', quality: true },
  { date: '2026-12-19', min: 230, type: 'road', title: 'Sortie longue', duration: '3 h 50', km: 100, target: 'FC moy. 140–155', risk: true, key: 'long' },
  { date: '2026-12-20', min: 0, type: 'rest', title: 'Repos vélo (haut du corps OK)', duration: '—', km: 0, target: '—' },
  { date: '2026-12-21', min: 105, type: 'road', title: 'Endurance souple', duration: '1 h 45', km: 45, target: 'Z1–Z2' },
  { date: '2026-12-22', min: 140, type: 'road', title: 'Endurance', duration: '2 h 20', km: 60, target: 'Z2' },
  { date: '2026-12-23', min: 120, type: 'road', title: 'VO2max 5×4 min à la sensation', duration: '2 h', km: 50, target: '5×4 min RPE 9, FC ≥ 185 en fin de répétition', risk: true, key: 'vo2', quality: true },
  { date: '2026-12-24', min: 115, type: 'road', title: 'Endurance, 9 h → 11 h 10 (matin)', duration: '1 h 55', km: 50, target: 'Z2', risk: true },
  { date: '2026-12-25', min: 0, type: 'rest', title: 'Repos (Noël)', duration: '—', km: 0, target: '—' },
  { date: '2026-12-26', min: 30, type: 'run', title: 'Footing facile', duration: '30 min (~5 km)', km: 0, target: 'FC < 160, palpation avant' },
  { date: '2026-12-27', min: 200, type: 'road', title: 'Sortie longue', duration: '3 h 20', km: 85, target: 'FC moy. 140–155', risk: true, key: 'long' },
  { date: '2026-12-28', min: 60, type: 'road', title: 'Récupération active', duration: '1 h', km: 25, target: 'Z1 < 146, RPE 2–3' },
  { date: '2026-12-29', min: 0, type: 'rest', title: 'Repos vélo (marge)', duration: '—', km: 0, target: 'Rattrapage en Z1–Z2 seulement si retard', margin: true },
  { date: '2026-12-30', min: 0, type: 'gym', title: 'Repos vélo + jambes allégées', duration: '—', km: 0, target: '—', margin: true, gym: 'legs' },
  { date: '2026-12-31', min: 75, type: 'road', title: 'Endurance → 5 000 km 🎯 (matin)', duration: '1 h 15', km: 31, target: 'Z2, juste ce qu\'il faut pour atteindre 5 000 km', milestone: true }
]

export const TYPE_META = {
  road: { label: 'Route', icon: '🚴', color: 'var(--road)' },
  ht: { label: 'Home trainer', icon: '🏋️', color: 'var(--ht)' },
  run: { label: 'Course', icon: '🏃', color: 'var(--run)' },
  rest: { label: 'Repos', icon: '😴', color: 'var(--muted)' },
  gym: { label: 'Salle', icon: '💪', color: 'var(--gym)' }
}

export const WEEK_LOAD = [
  { label: '18–20/12', km: 165 },
  { label: '21–27/12', km: 290 },
  { label: '28–31/12', km: 56 }
]

export const HR_ZONES = [
  { zone: 'Z1 récupération', pct: '50–60 %', hr: '131–146', rpe: '2–3', lo: 131, hi: 146 },
  { zone: 'Z2 endurance', pct: '60–70 %', hr: '146–161', rpe: '3–4', lo: 146, hi: 161 },
  { zone: 'Z3 tempo', pct: '70–80 %', hr: '161–177', rpe: '5–6', lo: 161, hi: 177 },
  { zone: 'Z4 seuil', pct: '80–90 %', hr: '177–192', rpe: '7–8', lo: 177, hi: 192 },
  { zone: 'Z5 VO2max', pct: '90–100 %', hr: '192–207', rpe: '9–10', lo: 192, hi: 207 }
]

export const POWER_ZONES = [
  { zone: 'Z1 récupération', pct: '< 55 %', w: '< 150 W' },
  { zone: 'Z2 endurance', pct: '56–75 %', w: '150–204 W' },
  { zone: 'Z3 tempo', pct: '76–90 %', w: '207–245 W' },
  { zone: 'Sweet spot', pct: '88–93 %', w: '240–253 W' },
  { zone: 'Z4 seuil', pct: '91–105 %', w: '248–286 W' },
  { zone: 'Z5 VO2max', pct: '106–120 %', w: '288–326 W' },
  { zone: 'Z6 anaérobie', pct: '> 120 %', w: '> 327 W' }
]

export const ZONE_COLORS = ['#5b8def', '#3fbf7f', '#e6c229', '#f08a24', '#e5484d']

// Séances clés (détail affiché dans la fiche du jour)
export const KEY_SESSIONS = {
  tempo: {
    title: 'Tempo en FC sur route (2 h 30, 65 km)',
    items: [
      ['Échauffement', '25 min progressifs de Z1 vers Z2 haute (jusqu\'à ~158 bpm).'],
      ['Corps', '3×12 min en Z3 haute, 166–176 bpm, RPE 6–7 (phrases courtes possibles), récupération 5 min en Z1 (< 146).'],
      ['Décalage de la FC', 'Elle met 2 à 3 min à monter. Les 3 premières minutes de chaque bloc se pilotent à la sensation (RPE 6–7), sans accélérer pour « aller chercher » la FC. Ensuite, tiens la plage. Au-dessus de 178, baisse l\'effort.'],
      ['Terrain', 'Plat et régulier (bord de Lys ou Ravel Comines–Warneton), même orientation au vent si possible.'],
      ['Retour au calme', 'Reste de la sortie en Z2, 10 dernières minutes en Z1.']
    ]
  },
  vo2: {
    title: 'VO2max sur route (2 h, 50 km)',
    items: [
      ['Terrain', 'Route plate ou faux-plat montant régulier (1–3 %), sans carrefours. Pas de côte raide : la force en bosse sollicite trop le genou.'],
      ['Échauffement (25 min)', 'Z1 puis Z2, et 3×30 s vif (RPE 8) avec 1 min 30 facile entre.'],
      ['Corps', '5×4 min à RPE 9 (très dur, quelques mots seulement), cadence 95–105, récupération 4 min en Z1 (< 146).'],
      ['Décalage de la FC', 'Pilote uniquement à la sensation, allure régulière, pas de sprint. 185–195 dans la dernière minute = bonne intensité. Sous 180 à la fin de la 3e répétition, appuie un peu plus sur les suivantes.'],
      ['Qualité', 'Si tu dois ralentir nettement sur la 5e, arrête à 4.'],
      ['Retour au calme', 'Reste de la sortie en Z2, 10 dernières minutes en Z1.']
    ]
  },
  long: {
    title: 'Sortie longue',
    items: [
      ['Horaire', 'Départ au plus tard à 10 h 30 pour rentrer avant 16 h 15.'],
      ['Intensité', 'Première heure en Z2 basse (140–150), le reste à 145–158.'],
      ['Dérive cardiaque', 'Si, dans la dernière heure, ta FC monte de plus de 8–10 bpm à vitesse égale, baisse l\'allure : fatigue ou manque de glucides.'],
      ['Bosses', 'Petit braquet, cadence ≥ 80, pas de danseuse en force. C\'est la consigne la plus importante pour le genou.'],
      ['Nutrition', '60–80 g de glucides/h (70–90 g/h au-delà de 3 h), manger toutes les 20–25 min dès la 30e minute.']
    ]
  }
}

export const LEG_DAY = [
  'Hack squat : 3×8 à ~70 % de la charge habituelle (~85–90 kg), RIR 3',
  'Leg curl 3×10 · Relevé de bassin 3×10 · Abduction de hanche 3×12',
  'Extension de jambes : amplitude 90° → 45° seulement, charge légère (ou supprimée)',
  'Mollets debout 3×12, jamais dans les 24 h après une course'
]

export const GUIDE = [
  {
    id: 'knee',
    title: 'Règles d\'arrêt',
    icon: '🛑',
    items: [
      ['Genou droit', 'Douleur à l\'avant du genou ≥ 3/10 pendant la sortie ou le lendemain matin (escaliers) → séance suivante en Z1, 1 h max, ou repos. Deux jours de suite → arrêt 48 h et avis du kiné.'],
      ['Tibia gauche', 'Palpation du tendon tibial postérieur avant chaque course. Si c\'est sensible → marche ou repos.'],
      ['Fatigue générale', 'FC repos ≥ 60 deux matins de suite, ou jambes trop lourdes pour atteindre la Z2 → séance du jour en Z1 courte. Les 29 et 30/12 servent de marge.'],
      ['Plan B genou', 'Séances qualité (18/12 et 23/12) en Z2, puis sortie longue suivante −30 %. 5 000 km ne valent pas 6 semaines d\'arrêt.']
    ]
  },
  {
    id: 'weather',
    title: 'Plan B météo',
    icon: '🌧️',
    items: [
      ['Déclencheur', 'Pluie forte, verglas ou vent > 50 km/h.'],
      ['Remplacement', 'Home trainer à la salle, 1 h 30 en Z2 (165–200 W) ≈ 45 km.'],
      ['Rattrapage', 'Le plan tombe pile sur 5 000 km le 31/12 : chaque km manqué doit être rattrapé. Un jour perdu → roule la distance manquante le 29/12 (jour de marge), en Z1–Z2. Plus de 60 km de retard le 24/12 → 29/12 à 60 km et rallonge le 31/12 du reste.']
    ]
  },
  {
    id: 'nutrition',
    title: 'Nutrition par temps froid',
    icon: '🍌',
    items: [
      ['Avant', 'Repas riche en glucides 2–3 h avant les longues sorties (~120–150 g).'],
      ['Pendant', '~60 g de glucides/h dès 2 h de sortie, ~70 g/h au-delà de 3 h. Chaque séance a son ravito détaillé (bidons, gels 30/45, barres 20) calculé pour une prise toutes les 45 min, la 1re à 30 min. Alertes Garmin sur le temps.'],
      ['Exemple 12/12 (4 h 15)', '2 bidons de 550 ml à 80 g d\'iso + 950 ml d\'eau, 4 barres + 2 gels 30 → ~300 g, soit ~70 g/h.'],
      ['Froid', 'Les gels durcissent : garde-les dans une poche intérieure.'],
      ['Hydratation', '400–600 ml/h dehors, ~750 ml/h en salle. Une petite gorgée toutes les 10–15 min ne suffit pas : prends 3–4 bonnes gorgées (~100 ml) à chaque fois. 300–500 mg de sodium/h. Bidon isotherme pour garder l\'iso tiède.'],
      ['Après', 'Dans l\'heure : glucides + 25–30 g de protéines (1,5 scoop de whey), créatine comme d\'habitude.']
    ]
  },
  {
    id: 'gear',
    title: 'Équipement',
    icon: '🧤',
    items: [
      ['Genoux', 'Toujours couverts (collant long ou jambières) : protection directe contre le syndrome fémoro-patellaire.'],
      ['Froid', 'Couvre-chaussures, gants d\'hiver, coupe-vent. Pause café < 15 min.'],
      ['Sécurité', 'Kit de réparation (chambre, démonte-pneus, pompe ou CO2). Charge le compteur la veille.']
    ]
  },
  {
    id: 'gym',
    title: 'Musculation',
    icon: '💪',
    items: [
      ['Push / pull', '2 + 2 par semaine, RIR 1–2 pendant ce bloc. De préférence les jours de home trainer ou de sortie courte. Pas de salle le soir des sorties ≥ 100 km (19/12).'],
      ['Jambes', '1 séance allégée seulement (30/12), reprise normale en janvier.'],
      ['Abdos', 'Aucune contrainte.']
    ]
  }
]
