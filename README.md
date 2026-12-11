# ERP-SOLUTION — landing page

Landing page de **Relais** (nom provisoire) : un ERP libre mis en service à partir des cahiers et fichiers Excel d'une PME, hébergé, entretenu, avec un assistant qui guide l'équipe dans l'ERP.

Stack : [Vite](https://vite.dev) + React 19 + TypeScript + Tailwind CSS v4.

## Lancer en local

```bash
npm install
npm run dev       # serveur de développement sur http://localhost:5173
npm run build     # build de production dans dist/
npm run preview   # sert le build de production en local
```

Node 20.19 ou plus récent est nécessaire (Node 22 recommandé).

## Déployer sur Vercel

1. Sur Vercel : **Add New… > Project**, puis importer le dépôt `ERP-SOLUTION`.
2. Vercel détecte Vite tout seul. Les réglages attendus sont :
   - Framework Preset : **Vite**
   - Build Command : `npm run build`
   - Output Directory : `dist`
   - Install Command : `npm install`
3. Chaque push sur une branche crée une préversion, et la branche `main` sert le site en production.

## Où modifier quoi

| Section | Fichier |
| --- | --- |
| Bandeau, menu | `src/components/Nav.tsx` |
| Titre, conversation d'exemple, orbite | `src/components/Hero.tsx` |
| ERP pris en charge, secteurs défilants | `src/components/Strip.tsx` |
| Fonctionnalités et appel au milieu | `src/components/Features.tsx` |
| Architecture multi-ERP (01, 02, 03) | `src/components/Architecture.tsx` |
| Pour qui, démarche, questions, contact, pied de page | `src/components/Closing.tsx` |
| Couleurs, police, animations | `src/index.css` |

## Avant de diffuser la page

- Remplacer « Coordonnées de contact : à compléter avant diffusion » dans `src/components/Closing.tsx` (section `FinalCta`) par une adresse e-mail ou un numéro WhatsApp.
- Remplacer le nom provisoire « Relais » s'il change (logo dans `src/components/ui.tsx`, titre dans `index.html`).
- Les conversations, chiffres et activités affichés sont des exemples fictifs, signalés comme tels sur la page.
- La page ne collecte aucune donnée : pas de formulaire, pas de suivi.
