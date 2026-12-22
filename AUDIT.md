# Atelier Matière — audit du 22 décembre 2026

## Résultats

La compilation de production passe avec TypeScript strict et Vite 6.4.6. Les six tests Playwright passent dans Edge sous Windows avec Node 26.15. Le projet ne contenait aucun script de test avant cet audit.

| Domaine | Contrôles et corrections |
| --- | --- |
| Sécurité | npm ne signale aucune vulnérabilité connue après installation. Aucun secret, rendu HTML brut ou stockage des saisies repéré dans les sources examinées. Le destinataire est fixe. Un test vérifie que les caractères spéciaux du message ne créent pas un paramètre de copie supplémentaire. La page utilise désormais une politique de référent no-referrer. |
| Accessibilité | Axe relevait des contrastes insuffisants et des noms de liens incompatibles avec les libellés visibles. Les deux contrôles à 375 et 1 440 px passent après correction. Ajout d’un lien d’évitement et d’un indicateur de focus. Les légendes sur photo ont un fond plus sombre. |
| Responsive | Les tests mesurent les limites horizontales des principaux éléments à 320, 375, 381, 390, 680, 681, 768, 900, 901, 1 024, 1 440 et 1 920 px. Le formulaire passe sur une colonne jusqu’à 480 px. La saisie utilise des caractères de 16 px jusqu’à 680 px. |
| Fonctionnalités | Tests des ancres, du retour en haut, du menu avec Tab et Échap, du lien d’évitement, des champs obligatoires, du format de l’adresse et de la construction du courriel. |
| Maintenance | Les options du devis reprennent les prestations du site. La génération du courriel est isolée dans une fonction testable. L’année du pied de page suit l’horloge du navigateur. |

## Performances

Le JavaScript représente 50,39 ko gzip et le CSS 5,48 ko gzip. Les deux polices latines WOFF2 représentent ensemble 61,46 ko. Elles sont livrées avec le site et leurs licences sont dans public/licenses. Les volumes indiqués excluent les photos. La compression effective dépendra de l’hébergeur.

La photo principale garde une priorité élevée et les quatre autres conservent leur chargement différé. Les cinq images utilisent désormais srcset et sizes. Dans un essai séparé avec les vraies images à densité 1, Edge a décodé les cinq photos et chargé les deux polices à chaque largeur. Il a demandé des photos de 400 px à 375 px de largeur et de 640 à 800 px à 1 440 px. Les tests réguliers substituent des images locales en mémoire pour éviter les pannes réseau.

## Limites et priorités avant publication

1. Remplacer les coordonnées et contenus fictifs. Vérifier la réception d’un devis avec une messagerie configurée. Le navigateur prépare un brouillon et ne peut garantir son envoi. Les messages très longs peuvent dépasser les limites du client mail.
2. Vérifier le cadrage, le zoom, les petits textes, la lecture avec un lecteur d’écran et la navigation sur Safari et Firefox. Les contrôles axe couvrent une partie des critères WCAG A et AA. Les tests de largeur ne détectent pas tous les chevauchements.
3. Vérifier HTTPS, les en-têtes HTTP et la mise en cache sur l’hébergeur retenu. Mesurer les temps de chargement sur ce domaine avec un réseau mobile. Les photos dépendent toujours d’Unsplash, qui reçoit les requêtes des visiteurs.
4. Relancer npm audit après chaque mise à jour. Le résultat décrit les avis connus au moment du contrôle. Aucun serveur de traitement des devis ni environnement de production déployé n’a été audité.
