# Météo — Application React

Application web de météo en temps réel, développée avec **React** et **Vite**.
Elle consomme l'API gratuite **Open-Meteo** (sans clé API requise) et
s'actualise automatiquement toutes les 60 secondes, sans recharger la page.

## Fonctionnalités

- **Météo en temps réel** : température, température ressentie, humidité,
  vent (vitesse, direction, rafales), pression, précipitations, nébulosité,
  lever et coucher du soleil.
- **Actualisation automatique** : les données se rafraîchissent toutes les
  60 s en arrière-plan, avec possibilité de forcer une mise à jour via le
  bouton « Actualiser ».
- **Recherche de ville** : champ de recherche avec suggestions
  (géocodage Open-Meteo) — tapez un nom de ville puis cliquez sur une
  suggestion ou appuyez sur Entrée / le bouton loupe.
- **Prévisions horaires** : les 12 prochaines heures avec icône météo,
  température et probabilités de pluie.
- **Icônes météo** : pictogrammes SVG adaptés aux conditions
  (soleil, nuages, pluie, neige, orage, brouillard…).
- **Heure locale** de la ville affichée.

## Démarrage

```bash
npm install
npm run dev
```

Puis ouvrez l'URL affichée dans le terminal (par défaut
`http://localhost:5173`).

Autres commandes :

```bash
npm run build   # build de production dans dist/
npm run preview # prévisualiser le build de production
```

## Structure du projet

```
src/
├── App.jsx               # Interface principale (recherche, affichage)
├── App.css               # Styles de l'interface
├── weatherApi.js         # Appels API Open-Meteo + codes météo WMO
├── useWeather.js         # Hook : chargement + polling toutes les 60 s
├── components/
│   └── WeatherIcon.jsx   # Icônes SVG selon la condition météo
└── index.css             # Styles globaux
```

## API utilisée

- **Open-Meteo Forecast API** : `https://api.open-meteo.com/v1/forecast`
  — données météo actuelles et horaires.
- **Open-Meteo Geocoding API** : `https://geocoding-api.open-meteo.com/v1/search`
  — recherche de villes (nom, région, pays, coordonnées).

Aucune clé API n'est nécessaire. Pour changer la ville par défaut,
modifiez `DEFAULT_CITY` dans `src/App.jsx`.

## Personnalisation

- **Fréquence d'actualisation** : constante `REFRESH_MS` dans
  `src/useWeather.js` (60 000 ms par défaut).
- **Ville par défaut** : objet `DEFAULT_CITY` dans `src/App.jsx`.
- **Langue** : les libellés sont en français (`language=fr` côté API,
  `fr-FR` pour les formats de date/heure).
