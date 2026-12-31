# Mon cahier lecture — paquet public en lecture seule

Cette version est une **prévisualisation publique en consultation**, pas une version de production validée. Elle conserve le design legacy, les étagères en bois et leurs décorations, les fiches riches, le carnet, les statistiques, les sagas, les maisons d’édition, la PAL, la mapmonde et les recommandations.

## Contenu intégré

- 636 livres et 396 auteurs après les six fusions validées ;
- 228 chroniques publiées, sans brouillon ;
- 635 couvertures et 1 292 visuels sociaux PNG ;
- 1 446 pages HTML au build de référence, dont 6 anciennes URLs de livres redirigées ;
- 6 alias de fiches et 6 identifiants fusionnés, avec 23 notes de saga validées ;
- un rituel, un duo et un Mois de l’Indé réglés sur le **premier lundi du mois**, avec rotation déterministe **à chaque reconstruction**.

La rotation est calculée pour une période unique partagée par les fiches et les PNG. Elle ne programme pas elle-même un build Netlify : sans reconstruction, le contenu reste celui de la dernière période construite. Ce sont des rotations dans la base, pas des bilans de lecture datés inventés.

Les deux listes migrées sont encore des brouillons : elles ne sont pas publiées. La page Découverte l’indique explicitement. Les 19 livres et 5 avis réintégrés lors de la validation du catalogue complet font partie des compteurs ci-dessus.

## Ce que les visiteurs peuvent faire

- parcourir les livres, auteurs et chroniques ;
- utiliser les onglets, la recherche, les filtres, les tris, la grille/étagère et la pagination ;
- consulter les six espaces du carnet et ses 12 pages ;
- changer d’année dans les statistiques et de couche dans la mapmonde ;
- filtrer les recommandations pendant la visite ;
- télécharger les visuels de partage prévus, sans service externe ;
- changer temporairement le thème, le mode calme ou la taille du texte.

Ces choix d’affichage et de filtrage sont **en mémoire uniquement** et disparaissent au rechargement.

## Ce qui a été retiré

- ajout, modification et suppression de livres ou de suivis ;
- formulaires propriétaire, verrouillage et espace privé ;
- cases à cocher, objectifs modifiables, exports et réinitialisations de données personnelles ;
- lecture et écriture de `localStorage`, `sessionStorage` ou IndexedDB ;
- synchronisation Firebase et appels à des services tiers pendant la consultation.

Le site reste une vitrine statique. Les formulaires de recherche et de filtrage sont des outils de consultation, pas des formulaires de modification de contenu.

## Dossiers

- `public-package/` : source Astro, tests et scripts. **Ne pas publier ce dossier tel quel.**
- `public-package/dist/` : build intermédiaire.
- `public-package-deploy/` : dossier statique à publier, créé par `npm run prepare:deploy`, avec uniquement le site et `_headers`.
- `public-package/reports/` : rapports locaux. Ils peuvent contenir des détails éditoriaux et ne doivent jamais être copiés dans le dossier public.

## Commandes de contrôle

Avec Node 26.15.1, ainsi que Python 3 et PyYAML pour les vérificateurs :

```bash
npm ci
npm run check
npm test
npm run validate:content
npm run build
npm run test:static
npm run test:public
npm run test:aliases
python3 tests/verify_public.py
npm run prepare:deploy
python3 tests/verify_public.py --dist ../public-package-deploy --deploy
```

`npm run test:public` et `npm run test:aliases` utilisent Playwright et `/usr/bin/google-chrome` dans l’environnement de vérification. Ils peuvent aussi cibler une prévisualisation existante avec `PUBLIC_PREVIEW_URL`. Le second contrôle vérifie les 6 anciennes URLs, les 12 anciens visuels carrés/story et les 6 fragments `#book-…` fusionnés.

`npm run build` enchaîne Astro et `scripts/optimize-social.mjs` : les PNG sont optimisés en parallèle, sans changer leur format ni leurs dimensions. Le rapport agrégé est écrit dans `reports/social-optimization.json`.

## Poids et performance du build final

- Build complet : **292 735 066 octets**, environ **279 MiB**, contre environ 887 Mo mesurés sur le disque avant optimisation ; le dossier de déploiement avec `_headers` fait **292 735 525 octets**.
- 1 292 visuels sociaux : **234 342 649 octets**, environ **223 MiB**, contre environ 737 Mo initialement ; le plus gros fichier social fait **360 180 octets** (environ 352 Ko).
- Bibliothèque (pages HTML) : **4 526 846 octets**, contre **4 565 367 octets** avant fusion et environ 88 Mo avant de réserver l’étagère interactive à la page 1.
- Défis avec PAL serveur : **20 201 octets**, contre environ 1,5 Mo avec le double rendu navigateur.
- Plus gros fichier du build : **2 884 529 octets**, sous la recommandation Netlify de 10 MiB par fichier.

Le design, les dimensions et les contenus validés sont conservés. Les 1 292 PNG ont été comparés à la référence pré-fusion : **1 280 sont octet pour octet identiques** et **12 ont changé intentionnellement** — 6 pour les couvertures/éditions arbitrées et 6 pour la nouvelle rotation éditoriale mensuelle. Les dimensions, les redirections, les anciens visuels et la concordance des sélections entre l’accueil et Découverte ont été revérifiés. Le dossier reste au-dessus des 50 Mo recommandés pour le glisser-déposer Netlify : pour une publication réelle, privilégier Git/CLI si l’interface manuelle est trop lente.

## Validations humaines toujours ouvertes

Le paquet conserve volontairement :

- `demoMode: true`, donc le bandeau de prévisualisation, le `noindex` et l’absence de sitemap ;
- `legalValidated: false` et `editorialValidated: false` ;
- 4 pages avec `validation: requise` ;
- 7 blocages de production au total ;
- 0 avertissement de contenu après les arbitrages : les 6 groupes de doublons ont été fusionnés avec alias et les 23 sagas ont reçu la note validée.

Les compteurs bruts de la sauvegarde (642 notices, 621 livres personnels appariés, 21 hors catalogue et 622 entrées propriétaire) sont conservés à côté des compteurs publics (636, 620 et 16) pour rendre la réconciliation auditable. Le principe mensuel, le premier lundi et la rotation au build sont validés ; **la relecture du rendu reste nécessaire avant de passer `editorialValidated` à `true`**. La section Netlify de la confidentialité est intégrée avec réserves, mais l’identité, le contact et les mentions légales complètes restent à valider.

Les visuels Open Graph et les visuels éditoriaux sociaux concernés portent encore la mention **DÉMO**. Il faudra régénérer les visuels après les validations réelles, pas simplement masquer le filigrane.

Voir [DEPLOIEMENT.md](DEPLOIEMENT.md) pour la publication et le retour arrière. **Aucun déploiement Netlify et aucune écriture Firebase n’ont été effectués par la préparation.**
