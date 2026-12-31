# Publication Netlify — mode d’emploi

## 1. Ne pas publier cette prévisualisation par accident

Le paquet actuel est volontairement `noindex` et affiche un bandeau de prévisualisation. Il ne doit remplacer le site en production qu’après une décision explicite de Marine et la levée des validations listées dans `README.md`.

Avant toute publication, noter dans Netlify le déploiement de production actuel et conserver l’historique des déploiements. C’est ce qui permettra un retour arrière simple.

## 2. Quel dossier publier

Publier **uniquement** le contenu de :

```text
public-package-deploy/
```

Ne pas publier `public-package/`, `node_modules`, `src`, `tests`, `reports`, les exports de sauvegarde ou les documents de travail.

Le dossier se régénère depuis la racine du projet avec :

```bash
npm run build
npm run prepare:deploy
npm run test:aliases
python3 tests/verify_public.py --dist ../public-package-deploy --deploy
```

Le script refuse d’écraser un dossier existant. Un remplacement nécessite un `python3 scripts/prepare_deploy.py --force` explicite, réservé aux anciennes sorties de ce générateur dont les en-têtes sont identiques.

Le candidat local post-fusion contient **636 livres**, **228 chroniques**, **635 couvertures**, **1 292 visuels sociaux**, **1 446 pages HTML** et **6 alias**. Les 6 anciennes URLs de livres, leurs 12 visuels carrés/story et les 6 fragments fusionnés sont contrôlés par `npm run test:aliases`. Le rituel, le duo et le Mois de l’Indé tournent au **premier lundi du mois**, à chaque reconstruction ; aucun planificateur de build n’est activé par ce paquet. La section Netlify de la confidentialité est intégrée avec réserves. Ce candidat reste une prévisualisation `noindex`, pas une autorisation de publication.

## 3. Déploiement manuel, seulement après autorisation

1. Dans Netlify, ouvrir le site concerné et sa section **Deploys**.
2. Conserver le déploiement actuel et son identifiant pour le rollback.
3. Utiliser le déploiement manuel proposé par Netlify avec le dossier `public-package-deploy`.
4. Commencer par une prévisualisation si l’interface le permet. Vérifier l’accueil, une fiche livre, la bibliothèque, le carnet, les statistiques, la mapmonde, les défis et l’affichage à 320, 768 et 1280 px.
5. Ne passer en production qu’après validation humaine.

Netlify recommande des dossiers de moins de 50 Mo pour le glisser-déposer et des fichiers individuels de moins de 10 Mo. Si le dossier final reste volumineux, privilégier un déploiement Git ou CLI plutôt qu’un glisser-déposer. Documentation officielle : https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/

Le poids agrégé réel est consigné dans `reports/deploy-preparation.json` et `reports/public-verification.json`.

## 4. Retour arrière

Dans **Netlify → Deploys**, retrouver le déploiement précédent noté à l’étape 1 et utiliser **Publish deploy** pour le republicer. Ne pas supprimer l’historique. Vérifier ensuite que l’ancienne page d’accueil et une fiche livre répondent de nouveau correctement.

## 5. Conditions avant une vraie production

À faire uniquement après validation réelle par Marine :

- conserver les 6 fusions et les 23 notes de saga déjà arbitrées, avec leurs alias et la sauvegarde privée ; ne pas refaire de fusion automatique ;
- valider les 4 pages éditoriales et juridiques encore marquées `validation: requise` ;
- passer `legalValidated` et `editorialValidated` à `true` seulement lorsque leurs contenus sont relus ; faire relire le rendu de la rotation mensuelle et confirmer l’identité, le contact ainsi que les mentions légales complètes ;
- si la rotation doit avoir lieu sans intervention, configurer séparément un build mensuel et vérifier que les fiches et les PNG changent ensemble ;
- passer `demoMode` à `false` et régénérer tous les visuels afin de supprimer les mentions DÉMO à la source ;
- retirer `X-Robots-Tag: noindex, nofollow` du `_headers` de production ; les prévisualisations Netlify peuvent rester noindex ;
- vérifier `robots.txt`, le sitemap, les URL canoniques et les métadonnées sociales ;
- exécuter `npm run audit:production`, tous les tests, un nouveau build et les deux vérificateurs publics.

Tant que ces étapes ne sont pas faites, le paquet reste une prévisualisation et ne doit pas être présenté comme une version officielle validée.

**La préparation du paquet n’a effectué aucun déploiement et aucune écriture Firebase.**
