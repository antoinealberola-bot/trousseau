# Démarrer le projet « Salles et clés » avec Claude Code

## 1. Préparer le dossier

```bash
mkdir salles-et-cles && cd salles-et-cles
git init
# Copie ici CLAUDE.md et specs/cles-et-portes.feature
git add . && git commit -m "chore: intention de départ (CLAUDE.md + scénarios clés et portes)"
claude
```

Le premier commit ne contient que l'intention, sans une ligne de code.
C'est déjà la leçon du chapitre 1 : l'historique Git montrera
que les scénarios existaient avant le code.

## 2. Premier message à Claude Code (étape 1 : le squelette)

> Lis CLAUDE.md. Première étape uniquement : installe la pile technique
> (Vite, Vitest, Cucumber.js en français, Playwright) et crée la structure
> de dossiers décrite, sans aucune règle de jeu. Ajoute un test Vitest
> trivial, une étape Cucumber vide et un test Playwright qui ouvre la page
> et fait une capture d'écran, pour prouver que les quatre commandes
> fonctionnent. Termine par un reçu de preuve avec la sortie brute de
> `npm test`, `npm run specs` et `npm run e2e`. Ne touche pas au fichier
> `specs/cles-et-portes.feature`.

Avant de passer à la suite, vérifie toi-même que la capture existe
et que `npm run specs` affiche bien les 4 scénarios comme « non définis ».

## 3. Les étapes suivantes (un message à chaque fois)

1. **Le monde minimal.** Trois salles reliées, un joueur qui se déplace
   aux flèches, l'état dans `src/logic/`. Pas encore de clés.
   Laisse Claude appliquer la règle « intention d'abord » : il doit te
   poser ses questions et proposer ses scénarios avant de coder.
2. **Clés et portes.** « Implémente specs/cles-et-portes.feature :
   étapes Cucumber d'abord, montre-les en rouge, commite, puis le code
   jusqu'au vert. » Vérifie l'historique Git : rouge, puis vert.
3. **Sauvegarde.** Adaptateur localStorage et mémoire, puis le 4e scénario.
4. **Scénarios rejouables.** Le chargement par `?scenario=...` et un petit
   menu de debug qui liste les fichiers de `scenarios/`.
5. **Les 10 salles.** Seulement quand tout ce qui précède est prouvé.

## 4. Ce que tu observes pour le kit (à noter au fil de l'eau)

Le projet sert aussi à collecter de vrais pièges. À chaque étape, note :

- les ambiguïtés que Claude a soulevées, et celles qu'il a tranchées seul ;
- toute fois où il a dit « c'est fait » sans preuve ;
- toute modification d'un test pour le faire passer ;
- le temps passé à vérifier à la main.

Ces notes deviendront les exemples « voici ce qui m'est arrivé »
des chapitres, et les branches piégées seront tirées de vrais moments.
