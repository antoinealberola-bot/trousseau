# language: fr
Fonctionnalité: Monde minimal

  Scénario: Une nouvelle partie commence dans la salle de départ
    Étant donné une nouvelle partie
    Alors je suis dans la salle de départ

  Scénario: Maintenir une flèche fait avancer le joueur
    Étant donné que je suis au centre de la salle de départ
    Quand je maintiens la flèche droite pendant une demi-seconde
    Alors je me suis déplacé vers la droite

  Scénario: Relâcher la touche arrête le joueur
    Étant donné que je suis au centre de la salle de départ
    Et que je maintiens la flèche droite pendant une demi-seconde
    Quand je relâche la flèche droite
    Alors je ne bouge plus

  Scénario: Les touches ZQSD déplacent aussi le joueur
    Étant donné que je suis au centre de la salle de départ
    Quand je maintiens la touche Z pendant une demi-seconde
    Alors je me suis déplacé vers le haut

  Scénario: Deux touches ensemble donnent une diagonale
    Étant donné que je suis au centre de la salle de départ
    Quand je maintiens la flèche droite et la flèche bas pendant une demi-seconde
    Alors je me suis déplacé vers la droite et vers le bas

  Scénario: Le trou dans le mur mène à la salle voisine
    Étant donné que je suis devant le trou du mur de la salle de départ
    Quand je maintiens la flèche droite pendant une seconde
    Alors je ne suis plus dans la salle de départ

  Scénario: Un mur arrête le joueur
    Étant donné que je suis contre le mur du haut de la salle de départ
    Quand je maintiens la flèche haut pendant une seconde
    Alors je n'ai pas traversé le mur

  Scénario: En diagonale contre un mur, le joueur glisse le long du mur
    Étant donné que je suis contre le mur du haut de la salle de départ
    Quand je maintiens la flèche haut et la flèche droite pendant une demi-seconde
    Alors je n'ai pas traversé le mur
    Et je me suis déplacé vers la droite

  Scénario: On ne sort pas du monde
    Étant donné que je suis contre le mur extérieur gauche de la salle de départ
    Quand je maintiens la flèche gauche pendant une seconde
    Alors je suis toujours dans la salle de départ

  Scénario: Atteindre la salle d'arrivée affiche la victoire
    Étant donné une nouvelle partie
    Quand je suis le chemin jusqu'à la salle d'arrivée
    Alors je suis dans la salle d'arrivée
    Et le message de victoire s'affiche

  Scénario: Pas de victoire avant la salle d'arrivée
    Étant donné une nouvelle partie
    Quand je maintiens la flèche droite pendant une seconde
    Alors le message de victoire ne s'affiche pas
