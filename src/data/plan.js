// Plan vélo 11/12/2026 – 04/01/2027 : objectif 5 000 km

export const GOAL_KM = 5000
export const YEAR = 2026
// Cumul Strava au 10/12/2026 (78 activités route + home trainer), utilisé tant que Strava n'est pas connecté
export const BASELINE = { date: '2026-12-10', km: 4123.4 }
export const PLAN_START = '2026-12-11'
export const PLAN_END = '2027-01-04'

// type : road | ht | run | rest | gym
export const DAYS = [
  { date: '2026-12-11', min: 160, type: 'road', title: 'Endurance (reprise)', duration: '2 h 40', km: 70, target: 'Z2 146–161, cadence 85–95' },
  { date: '2026-12-12', min: 255, type: 'road', title: 'Sortie longue', duration: '4 h 15 (départ ≤ 10 h 30)', km: 110, target: 'FC moy. 140–155, bosses ≤ 175', risk: true, key: 'long' },
  { date: '2026-12-13', min: 105, type: 'road', title: 'Récupération active', duration: '1 h 45', km: 45, target: 'Z1 < 146, RPE 2–3' },
  { date: '2026-12-14', min: 55, type: 'ht', title: 'Test 20 min de référence, puis jambes allégées', duration: '55 min', km: 28, target: 'Protocole test 20 min', risk: true, key: 'test', quality: true, gym: 'legs' },
  { date: '2026-12-15', min: 45, type: 'ht', title: 'Z2 très souple (veille de course)', duration: '45 min', km: 23, target: '160–190 W, 90–95 rpm', risk: true, key: 'z2ht' },
  { date: '2026-12-16', min: 30, type: 'run', title: 'Footing facile, plat', duration: '30 min (~5 km)', km: 0, target: 'FC < 160, palpation avant' },
  { date: '2026-12-17', min: 140, type: 'road', title: 'Endurance', duration: '2 h 20', km: 60, target: 'Z2' },
  { date: '2026-12-18', min: 150, type: 'road', title: 'Tempo en FC', duration: '2 h 30', km: 65, target: '3×12 min à 166–176 bpm', key: 'tempo', quality: true },
  { date: '2026-12-19', min: 230, type: 'road', title: 'Sortie longue', duration: '3 h 50', km: 100, target: 'FC moy. 140–155', risk: true, key: 'long' },
  { date: '2026-12-20', min: 0, type: 'rest', title: 'Repos vélo (haut du corps OK)', duration: '—', km: 0, target: '—' },
  { date: '2026-12-21', min: 105, type: 'road', title: 'Endurance souple', duration: '1 h 45', km: 45, target: 'Z1–Z2' },
  { date: '2026-12-22', min: 170, type: 'road', title: 'Endurance', duration: '2 h 50', km: 75, target: 'Z2' },
  { date: '2026-12-23', min: 120, type: 'road', title: 'VO2max 5×4 min à la sensation', duration: '2 h', km: 50, target: '5×4 min RPE 9, FC ≥ 185 en fin de répétition', risk: true, key: 'vo2', quality: true },
  { date: '2026-12-24', min: 150, type: 'road', title: 'Endurance, 9 h → 11 h 45 (matin)', duration: '2 h 30', km: 65, target: 'Z2', risk: true },
  { date: '2026-12-25', min: 0, type: 'rest', title: 'Repos (Noël)', duration: '—', km: 0, target: '—' },
  { date: '2026-12-26', min: 30, type: 'run', title: 'Footing facile', duration: '30 min (~5 km)', km: 0, target: 'FC < 160, palpation avant' },
  { date: '2026-12-27', min: 200, type: 'road', title: 'Sortie longue', duration: '3 h 20', km: 85, target: 'FC moy. 140–155', risk: true, key: 'long' },
  { date: '2026-12-28', min: 160, type: 'road', title: 'Endurance → 5 000 km 🎯', duration: '2 h 40', km: 70, target: 'Z2', milestone: true },
  { date: '2026-12-29', min: 90, type: 'road', title: 'Récupération (marge)', duration: '1 h 30', km: 40, target: 'Z1 < 146', margin: true },
  { date: '2026-12-30', min: 0, type: 'gym', title: 'Repos vélo + jambes allégées', duration: '—', km: 0, target: '—', margin: true, gym: 'legs' },
  { date: '2026-12-31', min: 80, type: 'road', title: 'Sortie plaisir ou rattrapage (matin)', duration: '1 h 20', km: 35, target: 'Z1–Z2 (0 km si objectif atteint)', margin: true },
  { date: '2027-01-01', min: 0, type: 'rest', title: 'Repos', duration: '—', km: 0, target: '—' },
  { date: '2027-01-02', min: 30, type: 'run', title: 'Footing facile', duration: '30 min (~5 km)', km: 0, target: 'FC < 160' },
  { date: '2027-01-03', min: 90, type: 'road', title: 'Endurance courte + activation', duration: '1 h 30', km: 40, target: 'Z2 + 3×1 min RPE 8' },
  { date: '2027-01-04', min: 55, type: 'ht', title: 'Test 20 min final', duration: '55 min', km: 28, target: 'Protocole test 20 min', key: 'test', quality: true }
]

export const TYPE_META = {
  road: { label: 'Route', icon: '🚴', color: 'var(--road)' },
  ht: { label: 'Home trainer', icon: '🏋️', color: 'var(--ht)' },
  run: { label: 'Course', icon: '🏃', color: 'var(--run)' },
  rest: { label: 'Repos', icon: '😴', color: 'var(--muted)' },
  gym: { label: 'Salle', icon: '💪', color: 'var(--gym)' }
}

export const WEEK_LOAD = [
  { label: '07–13/12', km: 245 },
  { label: '14–20/12', km: 275 },
  { label: '21–27/12', km: 320 },
  { label: '28–31/12', km: 145 },
  { label: '01–04/01', km: 70, note: 'allègement' }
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
  z2ht: {
    title: 'Z2 de souplesse sur home trainer (45 min)',
    items: [
      ['Début', '10 min à 150–170 W, puis 30 min à 175–190 W, cadence 90–95.'],
      ['Vélocité', 'Toutes les 5 min, 1 min à 105–110 rpm, même puissance.'],
      ['Fin', '5 min à 140 W. Le but : faire tourner les jambes sans fatigue avant la course du 16.']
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
  },
  test: {
    title: 'Test 20 min (protocole)',
    items: [
      ['Échauffement (20 min)', '10 min progressifs de 130 à 200 W ; 3×1 min à 300 W, récup 1 min à 140 W ; 5 min à 150 W.'],
      ['Test (20 min)', 'Démarre à 255–260 W les 5 premières minutes. Si c\'est tenable, monte de 5–10 W toutes les 5 min. Vide-toi sur les 2–3 dernières minutes. Pas de départ en sprint.'],
      ['Retour au calme', '10 min à 130–140 W.'],
      ['Conditions', 'Même Skillbike, mêmes réglages, pas de mode ERG, même heure (±1 h), même repas 2–3 h avant, même caféine, même trajet VTT en Z1 + 5 min de pause.'],
      ['Calcul', 'FTP = 0,95 × puissance moyenne 20 min. Si la FTP Coros (272 W) est juste : ~285 W. Gain ≥ 3 % = vraie progression.']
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
      ['Fatigue générale', 'FC repos ≥ 60 deux matins de suite, ou jambes trop lourdes pour atteindre la Z2 → séance du jour en Z1 courte. Les jours 29–31/12 servent de marge.'],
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
      ['Rattrapage', 'Deux jours perdus d\'affilée → utilise le 29 et le 31/12. Plus de 60 km de retard le 24/12 → 29/12 à 60 km et garde le 31/12.']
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
      ['Push / pull', '2 + 2 par semaine, RIR 1–2 pendant ce bloc. De préférence les jours de home trainer ou de sortie courte. Pas de salle le soir des sorties ≥ 100 km (12 et 19/12).'],
      ['Jambes', '2 séances allégées seulement (14/12 et 30/12), reprise normale le 05/01.'],
      ['Abdos', 'Aucune contrainte.']
    ]
  },
  {
    id: 'ftp',
    title: 'Objectif FTP',
    icon: '⚡',
    items: [
      ['Attentes', 'Bloc dominé par le volume : surtout un gain d\'endurance (dérive cardiaque plus faible) et un gain de FTP modeste (0 à +4 %).'],
      ['À noter à chaque test', 'Puissance moyenne, FC moyenne et max, cadence, RPE, sommeil, FC repos du matin, FC moyenne pendant l\'échauffement 130–200 W.'],
      ['Mesure', 'Erreur ~2–3 % : un gain ≥ 3 % est une vraie progression. Une FC plus basse à même puissance d\'échauffement = progrès.']
    ]
  }
]
