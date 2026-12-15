---
title: Vidéo convertie en caractères ASCII, façon terminal
description: Des images filmées redessinées en lettres et symboles blancs sur fond noir, qui émergent du bruit puis s'y dissolvent.
category: Effet visuel
tool: Claude (HTML canvas animé ou Remotion)
format: vertical
duration: 17
tags: [ascii, terminal, glitch, effet, vertical]
variants: [after-effects]
preview: /previews/video-ascii-terminal.mp4
updated: 2026-12-15
notes: |
  Écrit à partir d'images extraites de la vidéo de référence (sans le son) : le style de voix est une proposition, pas une copie de la référence.
  La référence est très sombre : des silhouettes et des objets apparaissent en caractères, entre des passages de bruit presque noirs, avec quelques caractères rouges et des curseurs blancs.
  Il faut une vidéo source contrastée : sujet clair sur fond sombre, formes simples, peu de détails fins.
  L'aperçu est très compressé et perd de la finesse : le vrai rendu est net, caractère par caractère.
---
Crée un outil qui transforme ma vidéo [VIDÉO SOURCE, ex. un portrait filmé sur fond sombre] en vidéo de caractères ASCII, puis monte une séquence de [DURÉE, ex. 17] secondes.
Format vertical 1080 × 1920, 24 images par seconde, codé en [HTML CANVAS ou REMOTION], avec export en MP4.

CONVERSION EN ASCII
- Découpe chaque image en grille de cellules d'environ [TAILLE DE CELLULE, ex. 9 × 14] pixels, soit à peu près 120 colonnes.
- Pour chaque cellule, calcule la luminosité moyenne et choisis un caractère dans une rampe du plus sombre au plus clair : espace, point, deux-points, tiret, signe égal, plus, astérisque, dièse, pour cent, arobase, puis dollar et lettres majuscules pour les zones les plus claires.
- Police à chasse fixe, blanche sur noir pur. L'intensité du blanc suit aussi la luminosité : gris sombre pour les zones ternes, blanc franc pour les zones claires.
- Sous un seuil de luminosité, ne dessine rien : le noir doit rester noir et le sujet doit flotter dans le vide.
- Réglages accessibles en haut du code : taille de cellule, rampe de caractères, seuil, contraste, gamma.

HABILLAGE
- Bruit de fond : des caractères isolés qui s'allument et s'éteignent au hasard sur tout l'écran, très clairsemés.
- Une touche de couleur : environ un caractère sur 300 en [COULEUR D'ACCENT, ex. rouge].
- Deux ou trois petits blocs blancs pleins, comme des curseurs de terminal, qui clignotent à des endroits différents.
- Balayage horizontal : de temps en temps, une ligne entière de caractères se décale ou se répète, comme un défaut de signal.
- Les caractères d'une même cellule changent légèrement d'une image à l'autre, même quand l'image est fixe, pour que la matière vive.

SÉQUENCE
1. Le bruit (0 à 2 s) : écran presque noir, seulement des caractères épars et un curseur.
2. L'apparition (2 à 5 s) : le sujet se forme ligne par ligne, de haut en bas, comme un affichage qui se charge.
3. Le sujet (5 à 9 s) : image stable et lisible, légère respiration des caractères.
4. La coupure (9 à 11 s) : retour brutal au noir, des lignes de texte brut défilent, [TEXTE OU CODE À FAIRE DÉFILER].
5. Second sujet (11 à 15 s) : [SECOND PLAN, ex. un objet, un logo], qui émerge du bas de l'écran.
6. Dissolution (15 à fin) : les caractères s'éteignent au hasard jusqu'au noir, il reste le curseur.

SON ET VOIX
- Par défaut, pas de voix : souffle électrique, cliquetis de données calés sur les apparitions, basse sourde, silence net sur les coupures.
- Si je demande une voix off : voix naturelle et humaine, [GENRE ET ÂGE DE LA VOIX], basse, lente, presque murmurée, quelques mots seulement. À éviter : voix robotique ou filtrée, malgré le thème. Donne alors la consigne de style en une phrase pour un générateur de voix.

Commence par me donner un outil de test où je charge ma vidéo et règle la taille de cellule, le seuil et le contraste en direct. Quand le rendu me plaît, écris la séquence complète avec l'export.
