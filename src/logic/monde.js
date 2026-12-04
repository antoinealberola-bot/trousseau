// État du jeu et règles de déplacement, en fonctions pures.
// Aucun accès au DOM, au canvas ni au localStorage ici.
// Les distances sont en cases ; la position du joueur est celle de son centre.

// Plan du monde : « # » mur, « . » sol, espace = hors du monde (infranchissable).
// Les trous dans les murs (colonnes 6, 12 et 19, rangées 3 et 4)
// sont les futurs emplacements des portes.
export const CARTE = [
  '#############      #######',
  '#.....#.....#      #.....#',
  '#.....#.....########.....#',
  '#........................#',
  '#........................#',
  '#.....#.....########.....#',
  '#.....#.....#      #.....#',
  '#############      #######',
];

export const SALLES = [
  { id: 'depart', nom: 'Départ', x: 1, y: 1, largeur: 5, hauteur: 6 },
  { id: 'salle-2', nom: 'Salle 2', x: 7, y: 1, largeur: 5, hauteur: 6 },
  { id: 'couloir', nom: 'Couloir', x: 13, y: 3, largeur: 6, hauteur: 2 },
  { id: 'arrivee', nom: 'Arrivée', x: 20, y: 1, largeur: 5, hauteur: 6 },
];

export const RAYON = 0.3; // demi-côté du joueur, en cases
export const VITESSE = 5; // cases par seconde
const PAS_MAX = 0.25; // on découpe les grands déplacements pour ne jamais sauter un mur

// Touches physiques (event.code) : flèches, ou ZQSD en AZERTY = WASD en QWERTY.
const DIRECTIONS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  KeyW: [0, -1],
  KeyS: [0, 1],
  KeyA: [-1, 0],
  KeyD: [1, 0],
};

const DEPART = SALLES[0];

export function nouvellePartie() {
  return {
    joueur: { x: DEPART.x + DEPART.largeur / 2, y: DEPART.y + DEPART.hauteur / 2 },
    touches: [],
    victoire: false,
  };
}

export function placerJoueur(etat, { x, y }) {
  return { ...etat, joueur: { x, y } };
}

export function estUneTouche(code) {
  return code in DIRECTIONS;
}

export function appuyer(etat, code) {
  if (!estUneTouche(code) || etat.touches.includes(code)) return etat;
  return { ...etat, touches: [...etat.touches, code] };
}

export function relacher(etat, code) {
  return { ...etat, touches: etat.touches.filter((t) => t !== code) };
}

export function relacherTout(etat) {
  return { ...etat, touches: [] };
}

function direction(touches) {
  let dx = 0;
  let dy = 0;
  for (const code of touches) {
    dx += DIRECTIONS[code][0];
    dy += DIRECTIONS[code][1];
  }
  dx = Math.sign(dx);
  dy = Math.sign(dy);
  const norme = Math.hypot(dx, dy);
  return norme === 0 ? [0, 0] : [dx / norme, dy / norme];
}

function estSolide(cx, cy) {
  const ligne = CARTE[cy];
  if (ligne === undefined || cx < 0 || cx >= ligne.length) return true;
  return ligne[cx] !== '.';
}

function touche(x, y) {
  const x0 = Math.floor(x - RAYON);
  const x1 = Math.floor(x + RAYON - 1e-9);
  const y0 = Math.floor(y - RAYON);
  const y1 = Math.floor(y + RAYON - 1e-9);
  for (let cy = y0; cy <= y1; cy++) {
    for (let cx = x0; cx <= x1; cx++) {
      if (estSolide(cx, cy)) return true;
    }
  }
  return false;
}

// Déplacement sur un seul axe ; bloqué par un mur, le joueur se colle contre lui.
// Les deux axes sont traités séparément : en diagonale contre un mur, il glisse.
function deplacerAxe(joueur, axe, d) {
  const suivant = { ...joueur, [axe]: joueur[axe] + d };
  if (!touche(suivant.x, suivant.y)) return suivant;
  const bord = d > 0
    ? Math.floor(suivant[axe] + RAYON) - RAYON
    : Math.floor(suivant[axe] - RAYON) + 1 + RAYON;
  return { ...joueur, [axe]: bord };
}

export function avancer(etat, dt) {
  const [dx, dy] = direction(etat.touches);
  if (dx === 0 && dy === 0) return etat;
  let joueur = etat.joueur;
  let reste = VITESSE * dt;
  while (reste > 0) {
    const pas = Math.min(reste, PAS_MAX);
    joueur = deplacerAxe(joueur, 'x', dx * pas);
    joueur = deplacerAxe(joueur, 'y', dy * pas);
    reste -= pas;
  }
  const victoire = etat.victoire || salleDe({ joueur }) === 'arrivee';
  return { ...etat, joueur, victoire };
}

// Salle où se trouve le centre du joueur, ou null s'il est dans un trou de mur.
export function salleDe(etat) {
  const { x, y } = etat.joueur;
  const salle = SALLES.find(
    (s) => x >= s.x && x < s.x + s.largeur && y >= s.y && y < s.y + s.hauteur,
  );
  return salle ? salle.id : null;
}

export function message(etat) {
  return etat.victoire ? 'Victoire !' : null;
}
