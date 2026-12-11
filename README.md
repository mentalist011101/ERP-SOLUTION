# ERP-SOLUTION — landing page

Landing page de **Relais** (nom provisoire) : un ERP libre mis en service à partir des cahiers et fichiers Excel d'une PME, hébergé, entretenu, avec un assistant qui guide l'équipe dans l'ERP.

Stack : [Vite](https://vite.dev) + React 19 + TypeScript + Tailwind CSS v4 + Motion.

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
| Menu | `src/components/Nav.tsx` |
| Titre et démonstration principale (ERP + assistant) | `src/components/Hero.tsx`, `src/components/demos/HeroDemo.tsx` |
| ERP visés, secteurs défilants | `src/components/Strip.tsx` |
| Onglets Mise en service, Assistant, Droits, Entretien | `src/components/FeatureTabs.tsx`, `src/components/demos/` |
| Schéma multi-ERP animé | `src/components/MultiErp.tsx` |
| Pour qui, démarche, questions, contact, pied de page | `src/components/Closing.tsx` |
| Boutons, fenêtres de démo, animations communes | `src/components/primitives.tsx` |
| Couleurs, polices | `src/index.css` |

Les animations utilisent la bibliothèque [Motion](https://motion.dev). Elles se mettent en pause hors de l'écran et s'arrêtent quand le système demande moins d'animations.

## Avant de diffuser la page

- Remplacer « Coordonnées de contact : à compléter avant diffusion » dans `src/components/Closing.tsx` (section `Cta`) par une adresse e-mail ou un numéro WhatsApp.
- Remplacer le nom provisoire « Relais » s'il change (logo dans `src/components/primitives.tsx`, titre dans `index.html`).
- Les démonstrations (articles, prix, stocks, journaux) sont fictives et signalées comme telles sur la page.
- La page ne collecte aucune donnée : pas de formulaire, pas de suivi.
