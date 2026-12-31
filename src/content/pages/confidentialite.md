---
title: Politique de confidentialité
description: "Données traitées par la prévisualisation statique de Mon cahier lecture."
validation: requise
noindex: false
demo: false
---

> **Version décrivant la prévisualisation locale.** Cette page devra être revue avec les services réellement activés avant toute publication.

## Principe de cette version

La vitrine est statique et ne demande pas de création de compte. Elle n’utilise ni base de données distante, ni publicité, ni traceur publicitaire, ni statistiques de fréquentation. Aucun formulaire ne transmet de message.

La recherche et les redirections téléchargent des fichiers depuis le même site, puis le filtrage fonctionne dans le navigateur. Le formulaire de l’accueil utilise toutefois une requête GET : le paramètre `q` est visible dans l’URL et transmis à l’hébergeur lors de l’ouverture de la page de recherche. Sur cette page, JavaScript intercepte les envois suivants ; sans JavaScript, le formulaire utilise également une requête GET. Aucun terme n’est envoyé à un service tiers ou à une base de données. Le paramètre `q` peut néanmoins figurer dans les journaux techniques de l’hébergeur.

## Préférences temporaires d’affichage

Les boutons d’affichage (**mode sombre**, **mode calme** et **taille du texte**) modifient uniquement la page en cours. Ces choix sont temporaires et sont réinitialisés au rechargement : ils ne sont enregistrés ni dans le navigateur, ni sur un serveur.

Aucun cookie de suivi n’est déposé par cette prévisualisation.

## Prévisualisation et hébergement

Cette prévisualisation locale est servie comme un site statique, sans base de données ni service de synchronisation. Lorsque cette version est hébergée par **Netlify**, des journaux techniques peuvent être traités pour assurer la livraison, la sécurité et le débogage du service.

Netlify documente la possibilité de consulter l’URL des requêtes, **y compris leurs paramètres**, ainsi que le user-agent et, dans certains cas, l’adresse IP. Le terme `q` saisi dans la recherche peut donc apparaître dans l’URL transmise à l’hébergeur et dans ses journaux, même si le site ne l’envoie à aucun autre service et ne l’enregistre pas dans une base de données. Voir la [documentation Netlify Observability](https://docs.netlify.com/manage/monitoring/observability/overview/).

L’offre déclarée pour ce site est **Free ou Personal**. Dans les deux cas, la documentation Observability affiche une fenêtre de **24 heures**. Cette fenêtre d’affichage ne constitue pas, à elle seule, une garantie de suppression des journaux à son expiration : la durée de conservation et la configuration exacte du compte doivent être vérifiées avant publication. Netlify propose également des **Log Drains** vers des outils tiers pour une conservation plus longue ; leur éventuelle activation devra être contrôlée dans le compte.

Netlify indique que des données peuvent être transférées et stockées hors du pays de collecte. Son [Trust Center](https://www.netlify.com/trust-center/) publie la liste des sous-traitants, leurs activités et leurs pays de traitement. La liste consultée mentionne notamment AWS, Axiom, CrowdStrike/Humio et Datadog pour des services d’infrastructure ou de journalisation, avec des traitements indiqués aux États-Unis. Cette liste évolue et ne signifie pas que chaque journal de ce site est copié dans chacun de ces services : elle devra être revérifiée à la publication. Le site lui-même ne contacte aucun de ces prestataires pendant la consultation ; ils concernent les services de l’hébergeur.

Pour les questions relatives aux journaux ou à l’exercice des droits, les coordonnées définitives de Marine et le canal de contact du site restent à valider. Les informations et coordonnées de Netlify sont disponibles dans sa [Privacy Statement](https://www.netlify.com/privacy/).

## Liens externes

Les liens vers Instagram ou d’autres services ne s’ouvrent que lorsque tu cliques dessus. Le service destination applique alors ses propres règles de confidentialité.

## Contact et exercice des droits

Aucun formulaire n’est actif dans cette version. Avant d’activer un nouveau canal de collecte, il faudra documenter les champs recueillis, la finalité, le destinataire, la base légale, la durée de conservation, la protection anti-spam et les modalités d’exercice des droits.
