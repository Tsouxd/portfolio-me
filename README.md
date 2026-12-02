# Portfolio 3D — Tojo Rakotoson

Portfolio de développeur backend, animé en 3D : un petit robot (« Bolt ») suit le défilement, salue, cligne des yeux et regarde le curseur. Des objets flottants représentent la stack (atome React, fiole Flask, base de données, conteneur Docker, fenêtre de code).

**Stack :** React 19 · TypeScript · Vite · Three.js (`@react-three/fiber` + `drei`) · Framer Motion

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère dist/
```

## Modifier le contenu

Tout le texte du CV est dans `src/data.ts` (expériences, compétences, formation, contact). Le robot est dans `src/three/Robot.tsx`, les objets flottants dans `src/three/Floaters.tsx`, ses déplacements au scroll dans `src/three/Scene.tsx`.

## Déploiement

Le workflow `.github/workflows/deploy.yml` publie sur GitHub Pages à chaque push sur `main`
(Settings → Pages → Source : **GitHub Actions**).

## Backend ?

Aucun : le site est statique. Un backend Flask n'aurait de sens que pour un formulaire de contact, un blog ou des statistiques de visites.
