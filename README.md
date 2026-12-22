# Atelier Matière

Site vitrine responsive pour une entreprise fictive de bâtiment et de rénovation basée à Lyon. Le site présente les prestations, quelques réalisations et un formulaire de demande de devis.

## Prérequis

- Node.js 20 ou plus récent
- npm

## Installation et lancement

```bash
npm install
npm run dev
```

Vite affiche ensuite l’adresse locale à ouvrir dans le navigateur.

## Scripts disponibles

- `npm test` compile le site puis lance Playwright et axe dans Microsoft Edge installé sur la machine. Le port local 4173 doit être libre. Avec Chromium sous PowerShell, exécutez `npx playwright install chromium` puis `$env:BROWSER_CHANNEL="chromium"` avant les tests.
- `npm audit` consulte les avis de sécurité des dépendances.

- `npm run dev` : démarre le serveur de développement.
- `npm run build` : vérifie les types TypeScript puis génère le site optimisé dans `dist/`.
- `npm run preview` : sert localement la version de production.

## Contenu

- Accueil et navigation avec menu adapté aux petits écrans.
- Présentation des prestations et sélection de réalisations.
- Présentation de l’approche de l’équipe.
- Formulaire avec validation native du navigateur.

### Formulaire de démonstration

Utilisez uniquement des données fictives. Le nom, une adresse e-mail valide, la prestation et les détails sont obligatoires. Le téléphone est facultatif. Après validation, les champs sont vidés et le site affiche « Formulaire de démonstration validé. Aucun message n'a été envoyé. » Le message disparaît à la prochaine saisie.

Le formulaire ne lit pas les valeurs, ne les transmet pas et ne les enregistre pas. Les coordonnées d’exemple sont du texte sans lien actif.

Les photographies sont chargées depuis Unsplash. Les contenus, coordonnées et projets présentés sont fictifs et doivent être remplacés avant une mise en ligne réelle.

## Guide de maintenance

Le navigateur ouvre `index.html`. Le module `src/main.tsx` monte React dans la balise portant l’identifiant root et importe les styles. Le composant `App` affiche toutes les sections dans une seule page. Les liens internes utilisent les identifiants HTML et ne nécessitent aucun routeur.

| Modification | Où intervenir |
| --- | --- |
| Titre et description pour les moteurs de recherche | `index.html` |
| Prestations et options du devis | Tableau `services` dans `src/App.tsx`. Donner à chaque prestation un numéro et un titre uniques. |
| Réalisations | Tableau `projects` dans le même fichier. Renseigner le texte alternatif et une URL Unsplash absolue contenant le paramètre w. La classe project-card--wide agrandit la première carte. |
| Menu et formulaire | Dans App, menuOpen contrôle le menu. Après validation native, handleSubmit annule la soumission et réinitialise les champs. Seul le booléen submitted pilote la confirmation. |
| Coordonnées d’exemple | Modifier le texte de la section devis et du pied de page dans `src/App.tsx`. |
| Présentation | `src/index.css` regroupe polices, styles par section et adaptations par largeur. Tailwind analyse les classes via `tailwind.config.js`. PostCSS applique Tailwind et Autoprefixer. |
| Vérifications | `tests/site.spec.js` contient les scénarios. `playwright.config.js` démarre un serveur local qui sert la compilation de production. |

Après une modification, utilisez `npm run dev` pour voir le résultat puis `npm test`. Publiez le contenu généré dans `dist/`. Toute correction manuelle dans ce dossier sera perdue à la prochaine compilation. Consultez le [rapport d’audit](AUDIT.md) pour les résultats et les limites des contrôles.

## Choix techniques

- **React et TypeScript** : une interface composée en composants et des données de présentation typées, avec les vérifications strictes activées.
- **Vite** : un démarrage et un build rapides avec une configuration minimale.
- **Tailwind CSS** : configuration des utilitaires et de la palette ; les styles spécifiques à cette direction artistique sont regroupés dans `src/index.css`.
- **Responsive sans dépendance d’interface supplémentaire** : navigation mobile accessible, mise en page fluide et prise en compte de la préférence de réduction des animations.
- **Tests du formulaire** — `npm test` vérifie les saisies invalides, la confirmation, la réinitialisation et l’absence de requête de soumission.
