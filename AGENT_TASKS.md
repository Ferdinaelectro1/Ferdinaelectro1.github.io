# Consignes pour l'agent : refonte du portfolio de Ferdinand

## Contexte
- Site : https://ferdinaelectro1.github.io/ (HTML/CSS/JS statique, hébergé sur GitHub Pages).
- Propriétaire : ATI Tchaa-Sousso Ferdinand, étudiant en électronique, Cotonou (Bénin).
- Objectif : candidature à la bourse CSC pour un **master à l'UESTC**, School of Automation Engineering, major **Instrument Science and Technology**.
- Public visé : évaluateurs CSC et professeurs chinois. Le site doit être **clair, sérieux, technique, et disponible en français ET en anglais**.
- Le propriétaire connaît peu le web : garde le code simple, lisible, sans framework lourd, et explique brièvement chaque changement.

## Règles impératives
1. **N'invente AUCUN contenu technique** (chiffres, specs, dates, résultats, expériences). Si une information manque, mets le marqueur `[À REMPLIR PAR FERDINAND]` bien visible dans le code et liste-la à la fin dans un fichier `TODO_CONTENU.md`.
2. Ne supprime aucun fichier existant sans me le dire. Fais un commit git avant et après chaque tâche, avec un message clair.
3. Garde le style visuel actuel (couleurs, polices) sauf indication contraire.
4. Le site doit rester **responsive** (téléphone + ordinateur) et rapide à charger.
5. Travaille tâche par tâche, dans l'ordre ci-dessous, et attends ma validation entre les tâches 3 et 4.

## Tâche 1 : Nettoyer les restes du template
- Remplacer « plus de X années d'expérience » par une formulation sans chiffre inventé, ou par `[À REMPLIR PAR FERDINAND]`.
- Remplacer le texte alternatif de la photo (`alt="Votre Nom"`) par `alt="Portrait de Ferdinand ATI"`.
- Réécrire la meta description (elle parle de « tutoriels Arduino », ce qui est faux) :
  > Portfolio de Ferdinand ATI : instrument de mesure USB (oscilloscope Qt/QML), systèmes embarqués, émulateur AVR en Rust, noyau préemptif. Candidat master Instrument Science and Technology.
- Changer le titre « Électronicien Professionnel » en quelque chose de plus juste, par exemple :
  > Étudiant en électronique et systèmes embarqués. Je construis mes propres instruments de mesure.
- Vérifier le formulaire de contact : s'il ne fonctionne pas (site statique), le remplacer par un simple lien `mailto:` ou brancher Formspree/Web3Forms, et me dire laquelle des options tu as choisie.
- Corriger le copyright en bas de page si besoin.

## Tâche 2 : Optimiser la photo de profil (elle est trop grosse)
- Fichier actuel : `images/me.jpg`.
- Vérifier son poids et ses dimensions. Objectif : **moins de 150 Ko**, **maximum 800 px de large**, converti en **WebP** (garder le JPG en secours avec `<picture>`).
- Dans le CSS : limiter sa taille d'affichage (par exemple `max-width: 280px; width: 100%; height: auto;`), avec `object-fit: cover`, `aspect-ratio: 1 / 1` et `border-radius` si cohérent avec le design.
- Sur téléphone, elle ne doit jamais dépasser la largeur de l'écran ni occuper plus d'environ 60 % de la hauteur de l'écran.
- Ajouter `loading="lazy"`, `width` et `height` sur les images hors écran d'accueil.

## Tâche 3 : Réécrire la section « Compétences » et « À propos »
Remplacer la liste actuelle (Arduino, PIC, Eagle...) par mes vraies compétences, groupées :
- **Instrumentation et mesure** : acquisition de données, oscilloscope USB, traitement du signal `[À REMPLIR : ADC, fréquence d'échantillonnage...]`
- **Systèmes embarqués** : AVR, `[À REMPLIR : STM32 / ESP32 / Pico...]`, drivers I2C, USB
- **Programmation** : C, C++, Assembleur, Rust, Qt/QML, Python `[à confirmer par Ferdinand]`
- **Systèmes bas niveau** : noyau préemptif, émulation de microcontrôleur
- **Open source** : contributions à Raspberry Pi Imager
- **Outils** : Git, KiCad `[à confirmer]`

Le paragraphe « À propos » doit raconter, en 4 à 6 phrases : mon parcours, pourquoi j'ai construit un oscilloscope (je n'avais pas les moyens d'en acheter un), et mon objectif d'études à l'UESTC. Utilise le texte que je fournirai. S'il manque, mets `[À REMPLIR PAR FERDINAND]`.

## Tâche 4 : Créer la section « Réalisations » (la plus importante)
Chaque projet a sa carte sur la page d'accueil et son **propre fichier de page** (`projects/nom-du-projet.html`) en suivant le même gabarit.

### 4.1 Projet phare : Oscilloscope USB (Qt/QML)
Page complète, dans cet ordre :
1. Titre + une phrase de résumé
2. Motivation (pourquoi ce projet)
3. Schéma de la chaîne d'acquisition (image : `[À FOURNIR]`)
4. Matériel : `[À REMPLIR : ADC, microcontrôleur, entrée analogique...]`
5. Logiciel : interface Qt/QML, communication USB, affichage, déclenchement `[À REMPLIR]`
6. **Résultats chiffrés** (tableau) : fréquence d'échantillonnage, bande passante, résolution, bruit, erreur mesurée `[À REMPLIR]`
7. Captures d'écran, photo du montage, vidéo de démo (YouTube) `[À FOURNIR]`
8. Limites et travaux futurs
9. Boutons : Code GitHub, **Rapport technique PDF** `[à venir]`

### 4.2 Pages courtes (même gabarit, plus petit)
- **Émulateur AVR en Rust**
- **Noyau préemptif (C/C++/ASM)**
- **Drivers embarqués** (I2C et autres) : regrouper sur une seule page
- **Contributions Raspberry Pi Imager** : lister les pull requests avec liens `[À REMPLIR : liens PR]`. À mettre en avant, c'est une validation externe.

### 4.3 À retirer ou réduire
- Le synchronisateur Google Drive : le mettre dans une rubrique « Autres projets » en une ligne, sans page dédiée.

## Tâche 5 : Version anglaise
- Créer une version anglaise de chaque page (`/en/`), avec un sélecteur de langue FR | EN visible dans le menu.
- Ajouter `lang="fr"` / `lang="en"` sur `<html>` et les balises `hreflang`.
- Traduire dans un anglais **simple, naturel et technique**. Marquer les phrases incertaines avec `<!-- À RELIRE -->`.

## Tâche 6 : Page « Study plan / Objectif » (courte)
Créer une page ou section « Objectif d'études » avec ces champs à remplir par moi :
- Université : UESTC, School of Automation Engineering
- Major : Instrument Science and Technology
- Professeurs qui m'intéressent : `[À REMPLIR]`
- Lien entre mes projets et leurs recherches : `[À REMPLIR]`
- Lien de téléchargement du CV (FR + EN)

## Tâche 7 : Qualité, SEO et accessibilité
- Titres hiérarchiques (un seul `<h1>` par page), textes alternatifs sur toutes les images, bon contraste.
- Balises Open Graph (titre, description, image) pour l'aperçu des liens.
- Tous les liens et images fonctionnent. Vérifier aussi le lien du CV (`utils/ATIFerdinandCV2.pdf`).
- Fournir un `README.md` court qui explique comment ajouter un nouveau projet.

## Format de livraison
À la fin de chaque tâche :
1. Résume en 3 à 5 lignes ce que tu as changé.
2. Liste les `[À REMPLIR PAR FERDINAND]` restants.
3. Donne la commande git pour publier.
