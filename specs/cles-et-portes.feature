# language: fr
Fonctionnalité: Clés et portes

  Scénario: La bonne clé ouvre sa porte
    Étant donné que j'ai la clé rouge dans mon inventaire
    Quand je me présente devant la porte rouge
    Alors la porte rouge s'ouvre
    Et la clé rouge disparaît de mon inventaire

  Scénario: La mauvaise clé n'ouvre pas la porte
    Étant donné que j'ai la clé bleue dans mon inventaire
    Quand je me présente devant la porte rouge
    Alors la porte rouge reste fermée
    Et je garde la clé bleue

  Scénario: Sans clé, rien ne se passe
    Étant donné que mon inventaire est vide
    Quand je me présente devant la porte rouge
    Alors la porte rouge reste fermée

  Scénario: Une porte ouverte le reste après rechargement
    Étant donné que j'ai ouvert la porte rouge
    Et que j'ai sauvegardé la partie
    Quand je recharge la partie
    Alors la porte rouge est ouverte
    Et la clé rouge n'est pas dans mon inventaire
