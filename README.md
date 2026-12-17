# Plan Vélo 5 000 km 🚴

Application web installable (PWA, React + Vite) pour suivre le plan d'entraînement du 18/12/2026 au 31/12/2026 et l'objectif de 5 000 km atteint pile le 31/12/2026, synchronisée avec Strava.

**App :** https://noehoste.github.io/planV-lo/

## Fonctionnalités

- **Accueil** : anneau de progression vers 5 000 km, km restants, moyenne requise, écart avec le plan, séance du jour, check-in du matin (genou, FC repos, tibia) avec alertes des règles d'arrêt, courbe cumul prévu vs réel, volume hebdo.
- **Plan** : les 14 jours du plan (toutes les séances vélo sur route), semaine par semaine, avec km prévus vs réalisés (Strava), statut (fait / partiel / manqué) et détail des séances clés.
- **Activités** : toutes les activités Strava avec filtres ; fiche détaillée avec tracé, FC, puissance, vitesse, altitude, cadence, temps par zone FC, tours.
- **Guide** : zones FC et watts, nutrition, météo, musculation, règles d'arrêt.
- **Réglages** : connexion Strava, installation, export `.ics` (calendrier), `.csv` (Excel) et `.json`.

Seuls les types `Ride`, `VirtualRide` et `GravelRide` comptent dans le cumul (VTT exclus). Une activité peut être exclue à la main depuis sa fiche.

## Connecter Strava

1. Crée une application sur https://www.strava.com/settings/api
   - *Authorization Callback Domain* : `noehoste.github.io`
2. Dans l'app → **Réglages**, colle le *Client ID* et le *Client Secret*, puis **Connecter avec Strava**.

Le Client ID, le secret et les jetons sont stockés uniquement dans le navigateur de l'appareil (localStorage), jamais dans ce repo. La synchro se fait à l'ouverture, au retour sur l'app et toutes les 5 minutes.

## Développement

```bash
npm install
npm run dev
```

Le déploiement sur GitHub Pages est automatique à chaque push sur `main` (`.github/workflows/deploy.yml`).
