# boutique-react

Une mini-boutique avec catalogue, recherche, filtre et panier, faite avec React et TypeScript.

## Lancer le projet

    npm install
    npm run dev

## Comparaison des deux ateliers

1. Dans l'atelier 1, j'appelais afficherPanier() 7 fois et afficherCatalogue() 2 fois. Dans l'atelier 2, aucune fois : React réaffiche tout seul quand un état change.

2. Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts sont identiques, car ils contiennent des données et des calculs, sans toucher à la page.

3.  Un avantage de React : l'affichage se met à jour tout seul.
   Une difficulté : comprendre dans quel fichier mettre chaque code.