// Branche la logique, l'affichage et le clavier.
import {
  CARTE,
  SALLES,
  nouvellePartie,
  appuyer,
  relacher,
  relacherTout,
  estUneTouche,
  avancer,
  message,
} from './logic/monde.js';
import { dimensionner, dessiner } from './render/canvas.js';

const canvas = document.getElementById('jeu');
const ctx = canvas.getContext('2d');
dimensionner(canvas, CARTE);

let etat = nouvellePartie();

// État courant en lecture seule, pour Playwright.
Object.defineProperty(window, '__game', {
  get: () => structuredClone(etat),
});

window.addEventListener('keydown', (e) => {
  if (!estUneTouche(e.code)) return;
  e.preventDefault();
  etat = appuyer(etat, e.code);
});
window.addEventListener('keyup', (e) => {
  etat = relacher(etat, e.code);
});
window.addEventListener('blur', () => {
  etat = relacherTout(etat);
});

let precedent = performance.now();
function image(maintenant) {
  const dt = Math.min((maintenant - precedent) / 1000, 0.1);
  precedent = maintenant;
  etat = avancer(etat, dt);
  dessiner(ctx, { carte: CARTE, salles: SALLES, etat, message: message(etat) });
  requestAnimationFrame(image);
}
requestAnimationFrame(image);
