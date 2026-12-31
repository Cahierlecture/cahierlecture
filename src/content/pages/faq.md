---
title: Questions fréquentes
description: "Réponses sur le fonctionnement réel de cette vitrine de lecture."
validation: requise
noindex: false
demo: false
---

## Faut-il créer un compte ?

Non. Cette vitrine statique se consulte sans compte et sans bibliothèque personnelle en ligne.

## Mes recherches sont-elles envoyées à un serveur ?

Le filtrage est effectué dans ton navigateur à partir d’un index généré lors de la construction du site. En revanche, le formulaire de l’accueil utilise une requête GET : le terme `q` apparaît dans l’URL et est transmis à l’hébergeur lors de l’ouverture de la page de recherche. Sur la page de recherche, JavaScript intercepte les envois suivants ; sans JavaScript, le formulaire utilise aussi une requête GET. Aucun terme n’est envoyé à un service tiers ou à une base de données, mais `q` peut figurer dans les journaux techniques de l’hébergeur, dont la conservation reste à documenter avant production.

## Comment proposer un livre ou contacter Marine ?

La page **Pépites** présente l’appel à textes indépendants. La page **Contact** indique les canaux réellement disponibles. Dans cette prévisualisation, aucun formulaire n’envoie ni n’enregistre de message.

## Pourquoi une date ou un statut est-il « non renseigné » ?

Parce que l’information correspondante est absente de la sauvegarde. Elle n’est pas inventée. Les avis conservent leur ordre chronologique dans la base, ce qui permet de les classer sans leur attribuer une fausse date de publication.

## Tous les livres et les avis de la base sont-ils visibles ?

Oui, dans cette prévisualisation complète : les livres et les avis initialement écartés ont aussi été réintégrés. Les listes privées et les contenus communautaires exclus ne sont pas publiés. Les deux listes migrées restent en brouillon.

## Le site enregistre-t-il des préférences ?

Non. Les boutons d’affichage (mode sombre, mode calme et taille du texte) modifient seulement la page en cours. Ces choix temporaires sont réinitialisés au rechargement : aucune préférence n’est enregistrée dans ton navigateur ni transmise à Marine.
