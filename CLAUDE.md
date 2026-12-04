# Projet d'entraînement : « Salles et clés » (parcours A du kit Intention → Preuve)

Mini-jeu web en vue de dessus : une dizaine de salles, une clé par salle,
un inventaire et une sauvegarde. Le projet sert de support pédagogique :
chaque chapitre du kit y cachera un piège. Le code doit donc rester
simple, lisible et facile à « casser » volontairement.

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

## Règle : intention d'abord

Avant d'écrire ou de modifier du code pour une nouvelle fonctionnalité :

1. Liste les ambiguïtés de la demande sous forme de questions courtes.
   Ne tranche jamais une ambiguïté toi-même.
2. Propose des scénarios « Étant donné / Quand / Alors » en français :
   - au moins un scénario nominal ;
   - au moins un scénario négatif (ce qui ne doit PAS se passer) ;
   - un scénario de persistance si des données sont sauvegardées.
3. Attends la validation explicite de l'utilisateur. Ne code rien avant.
4. Enregistre les scénarios validés dans `specs/<fonctionnalite>.feature`.
   Ce fichier est la source de vérité : chaque test doit correspondre
   à un scénario, mot pour mot.
5. Si un scénario te semble faux ou incomplet en cours de route,
   arrête-toi et demande. Ne modifie jamais un fichier .feature seul.

## Façon de travailler

- Une fonctionnalité à la fois, par petites étapes.
- Écris d'abord les étapes Cucumber et montre-les en échec (rouge),
  puis écris le code jusqu'au vert. Commite à chaque étape :
  `test: <scénario> (rouge)` puis `feat: <scénario> (vert)`.
- En fin de tâche, termine par un reçu de preuve :
  scénarios prouvés, non prouvés, échoués, avec les commandes lancées
  et leur sortie brute. N'écris jamais « ça marche » sans cette sortie.

## Commandes

- `npm run dev` : lancer le jeu
- `npm test` : tests unitaires
- `npm run specs` : scénarios Cucumber
- `npm run e2e` : tests Playwright (captures dans `tests/e2e/captures/`)
