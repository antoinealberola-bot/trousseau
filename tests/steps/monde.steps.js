import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import {
  nouvellePartie,
  placerJoueur,
  appuyer,
  relacher,
  avancer,
  salleDe,
  message,
} from '../../src/logic/monde.js';

// Positions de test, en cases (voir le plan dans src/logic/monde.js).
const POSITIONS = {
  'au centre de la salle de départ': { x: 3.5, y: 4 },
  'devant le trou du mur de la salle de départ': { x: 5.5, y: 4 },
  'contre le mur du haut de la salle de départ': { x: 3.5, y: 1.3 },
  'contre le mur extérieur gauche de la salle de départ': { x: 1.3, y: 4 },
};

// Touches désignées comme dans les scénarios → code physique (event.code).
// « touche Z » = position de Z sur un clavier AZERTY = KeyW.
const TOUCHES = {
  'la flèche haut': 'ArrowUp',
  'la flèche bas': 'ArrowDown',
  'la flèche gauche': 'ArrowLeft',
  'la flèche droite': 'ArrowRight',
  'la touche Z': 'KeyW',
  'la touche Q': 'KeyA',
  'la touche S': 'KeyS',
  'la touche D': 'KeyD',
};

const DUREES = { 'une demi-seconde': 0.5, 'une seconde': 1 };
const IMAGE = 1 / 60; // le jeu avance image par image, comme dans le navigateur

function laisserPasser(world, secondes) {
  for (let t = 0; t < secondes - 1e-9; t += IMAGE) {
    world.etat = avancer(world.etat, IMAGE);
  }
}

function touche(nom) {
  const code = TOUCHES[nom];
  assert.ok(code, `touche inconnue : ${nom}`);
  return code;
}

const EPS = 1e-6;

Given('une nouvelle partie', function () {
  this.etat = nouvellePartie();
  this.depart = { ...this.etat.joueur };
});

Given(/^je suis (au centre de la salle de départ|devant le trou du mur de la salle de départ|contre le mur du haut de la salle de départ|contre le mur extérieur gauche de la salle de départ)$/, function (lieu) {
  this.etat = placerJoueur(nouvellePartie(), POSITIONS[lieu]);
  this.depart = { ...this.etat.joueur };
});

Given(/^je maintiens (.+) pendant (une demi-seconde|une seconde)$/, function (touches, duree) {
  for (const nom of touches.split(' et ')) {
    this.etat = appuyer(this.etat, touche(nom));
  }
  laisserPasser(this, DUREES[duree]);
});

When(/^je relâche (.+)$/, function (nom) {
  this.etat = relacher(this.etat, touche(nom));
});

When("je suis le chemin jusqu'à la salle d'arrivée", function () {
  this.etat = appuyer(this.etat, 'ArrowRight');
  laisserPasser(this, 6);
});

Then('je suis dans la salle de départ', function () {
  assert.equal(salleDe(this.etat), 'depart');
});

Then('je suis toujours dans la salle de départ', function () {
  assert.equal(salleDe(this.etat), 'depart');
});

Then('je ne suis plus dans la salle de départ', function () {
  assert.notEqual(salleDe(this.etat), 'depart');
});

Then("je suis dans la salle d'arrivée", function () {
  assert.equal(salleDe(this.etat), 'arrivee');
});

Then('je me suis déplacé vers la droite', function () {
  assert.ok(this.etat.joueur.x > this.depart.x + EPS, `x n'a pas augmenté : ${this.etat.joueur.x}`);
});

Then('je me suis déplacé vers le haut', function () {
  assert.ok(this.etat.joueur.y < this.depart.y - EPS, `y n'a pas diminué : ${this.etat.joueur.y}`);
  assert.ok(Math.abs(this.etat.joueur.x - this.depart.x) < EPS, 'le joueur a dévié horizontalement');
});

Then('je me suis déplacé vers la droite et vers le bas', function () {
  assert.ok(this.etat.joueur.x > this.depart.x + EPS, 'pas de déplacement vers la droite');
  assert.ok(this.etat.joueur.y > this.depart.y + EPS, 'pas de déplacement vers le bas');
});

Then('je ne bouge plus', function () {
  const avant = { ...this.etat.joueur };
  laisserPasser(this, 0.5);
  assert.deepEqual(this.etat.joueur, avant);
});

Then("je n'ai pas traversé le mur", function () {
  // Le mur du haut de la salle de départ occupe la rangée 0 : son bord bas est en y = 1.
  assert.ok(this.etat.joueur.y >= 1, `le joueur est dans le mur : y = ${this.etat.joueur.y}`);
  assert.equal(salleDe(this.etat), 'depart');
});

Then("le message de victoire s'affiche", function () {
  assert.equal(message(this.etat), 'Victoire !');
});

Then("le message de victoire ne s'affiche pas", function () {
  assert.equal(message(this.etat), null);
});
