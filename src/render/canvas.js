// Affichage uniquement : aucune règle de jeu ici.
export const TAILLE_CASE = 32;

const COULEURS = {
  fond: '#1b1a24',
  mur: '#4a4658',
  sol: '#e9e4d6',
  depart: '#d7ecea',
  arrivee: '#f6e6b8',
  texte: '#5d5a6e',
  joueur: '#d62828',
};

export function dimensionner(canvas, carte) {
  canvas.width = carte[0].length * TAILLE_CASE;
  canvas.height = carte.length * TAILLE_CASE;
}

export function dessiner(ctx, { carte, salles, etat, message }) {
  const c = TAILLE_CASE;
  ctx.fillStyle = COULEURS.fond;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  carte.forEach((ligne, y) => {
    [...ligne].forEach((car, x) => {
      if (car === '#') ctx.fillStyle = COULEURS.mur;
      else if (car === '.') ctx.fillStyle = COULEURS.sol;
      else return;
      ctx.fillRect(x * c, y * c, c, c);
    });
  });

  for (const s of salles) {
    const teinte = COULEURS[s.id];
    if (teinte) {
      ctx.fillStyle = teinte;
      ctx.fillRect(s.x * c, s.y * c, s.largeur * c, s.hauteur * c);
    }
    ctx.fillStyle = COULEURS.texte;
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(s.nom, (s.x + s.largeur / 2) * c, s.y * c + 16);
  }

  const { x, y } = etat.joueur;
  ctx.fillStyle = COULEURS.joueur;
  ctx.beginPath();
  ctx.arc(x * c, y * c, 0.3 * c, 0, Math.PI * 2);
  ctx.fill();

  if (message) {
    ctx.fillStyle = 'rgba(27, 26, 36, 0.75)';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(message, ctx.canvas.width / 2, ctx.canvas.height / 2);
    ctx.textBaseline = 'alphabetic';
  }
}
