# Trousseau

Mini-jeu web en vue de dessus : des salles reliées par des passages,
et un joueur qui se déplace de la salle de départ à la salle d'arrivée.

## Pile technique (ne pas en ajouter d'autre sans demander)

- JavaScript (ES modules), sans framework. Vite comme serveur de dev.
- Vitest pour les tests unitaires (`tests/unit/`).
- Cucumber.js pour les scénarios (`specs/*.feature`, en français,
  première ligne `# language: fr`). Étapes dans `tests/steps/`.
- Playwright pour les tests de bout en bout et les captures (`tests/e2e/`).

## Architecture (à respecter)

- `src/logic/` : l'état du jeu et ses règles, en fonctions pures.
  Aucun accès au DOM, au canvas ni au localStorage ici.
  L'état complet doit être sérialisable en JSON.
- `src/storage/` : sauvegarde et chargement, derrière un petit adaptateur
  (localStorage dans le navigateur, mémoire dans les tests).
- `src/render/` : affichage sur canvas, sans aucune règle de jeu.
- `src/main.js` : branche le tout.
- `scenarios/*.json` : états de départ prêts à l'emploi
  (ex. `salle-7.json`). Chargés avec l'URL `?scenario=salle-7`.
- `window.__game` expose l'état courant en lecture seule, pour Playwright.

## Commandes

- `npm run dev` : lancer le jeu
- `npm test` : tests unitaires
- `npm run specs` : scénarios Cucumber
- `npm run e2e` : tests Playwright (captures dans `tests/e2e/captures/`)
