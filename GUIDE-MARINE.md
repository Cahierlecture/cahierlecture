# Ton guide — Mon cahier lecture

## Ce que voient tes visiteurs

Un beau site de lecture, comme un livre qu'on feuillette :
- **Accueil** : ta lecture en cours, ta bibliothèque (549 lus, 58 PAL...), ton carnet
- **Bibliothèque** : tous tes livres, filtrable par genre, statut, note...
- **Découvrir** : des suggestions + un moteur de recherche
- **Fiches livres** : une page par livre avec ta note et ton avis
- **Fiches auteurs** : une page par auteur

**Aucun bouton pour modifier quoi que ce soit.** Juste lire et naviguer.

---

## Toi, tu modifies via une page privée : `/admin`

### Étape 1 — Accéder à ton espace d'édition

1. Va sur **ton-site.fr/admin**
2. Connecte-toi avec **ton compte** (seule toi as les accès)
3. Tu arrives sur un tableau de bord avec 3 sections : **Livres**, **Auteurs**, **Avis**

### Étape 2 — Ajouter un livre

1. Clique sur **« 📚 Livres »** puis **« Nouveau livre »**
2. Remplis les cases :
   - **Titre** : le titre du livre
   - **Slug** : le nom dans l'adresse (ex. `mon-livre-prefere` — minuscules, tirets)
   - **Auteur·rice** : choisis dans la liste (ou crée d'abord l'auteur)
   - **Couverture** : glisse-dépose l'image
   - **Résumé** : le résumé du livre
   - **Genres** : thriller, roman noir, feel-good...
3. Dans **« 📖 Mon suivi de lecture »**, tu peux déjà indiquer :
   - **Statut** : En cours / Lu / PAL / Wishlist...
   - **Progression** : 0 à 100%
   - **Page en cours**
   - **Ta note** : sur 5, par demi-point
   - **Dates** de début et de fin
4. Clique **« Publier »** en haut à droite
5. **C'est en ligne !** Le site se reconstruit tout seul (compte 1-2 minutes)

### Étape 3 — Mettre à jour ta lecture en cours

1. Va dans **« 📚 Livres »**
2. **Cherche le livre** dans la liste (ou utilise la recherche)
3. Clique dessus pour l'ouvrir
4. Dans **« 📖 Mon suivi de lecture »**, mets à jour :
   - La **progression** (ex. passe de 15% à 42%)
   - La **page en cours**
   - Le **statut** (quand tu termines : passe à « Lu »)
   - **Ta note** et la **date de fin**
5. Clique **« Publier »**
6. **Tout se met à jour** : ta carte "Reprendre ma lecture", tes statistiques, ton carnet

### Étape 4 — Écrire un avis

1. Va dans **« 📝 Mes avis »** puis **« Nouvel avis »**
2. Choisis le **livre concerné** dans la liste
3. Donne **ta note** et rédige **ton avis** dans la zone de texte
4. Clique **« Publier »**

---

## Ce qui se passe quand tu publies

```
Tu cliques "Publier"
       ↓
Le fichier du livre est enregistré
       ↓
Netlify détecte le changement
       ↓
Le site se reconstruit (1-2 min)
       ↓
Tout est à jour : fiche livre, stats, carnet, bibliothèque
```

Tu n'as **rien d'autre à faire**. Pas de code, pas de fichiers à toucher.

---

## Ta sauvegarde

Tes livres sont dans des fichiers sur ton ordinateur ET dans l'historique en ligne.
Si tu ajoutes un livre via le formulaire, le fichier est créé automatiquement.

---

## Avant la mise en ligne définitive

Il reste 4 pages à relire et valider (elles sont signalées sur le site) :
- **FAQ**
- **À propos**
- **Confidentialité**
- **Mentions légales**

Quand tu les as relues, dis-le-moi et je finalise la mise en production.
