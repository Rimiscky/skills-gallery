---
title: Vidéo explicative dessinée sur tableau blanc
description: Un concept expliqué par une analogie, dessiné au stylo sur une seule grande page qui se remplit de haut en bas.
category: Explication
tool: Claude (HTML animé ou Remotion)
format: vertical
duration: 60
tags: [pédagogie, analogie, dessin, vertical]
variants: [after-effects]
preview: /previews/explainer-tableau-blanc.mp4
updated: 2026-12-15
notes: |
  Écrit à partir d'images extraites de la vidéo de référence (sans le son) : le style de voix est une proposition, pas une copie de la référence.
  La référence explique une API avec l'analogie du restaurant : toi, le serveur, la cuisine.
  L'analogie fait tout le travail : choisis-la avant de lancer le prompt, ou laisse la variable pour en demander trois.
---
Crée une vidéo explicative dessinée qui répond à la question « [QUESTION, ex. C'est quoi une API ?] » pour [PUBLIC].
Format vertical 1080 × 1920, 30 images par seconde, environ [DURÉE] secondes, codée en [HTML/SVG ANIMÉ ou REMOTION].

PRINCIPE
Toute la vidéo tient sur une seule page verticale, comme un tableau blanc. Rien ne disparaît : chaque étape s'ajoute sous la précédente, et la dernière image est une fiche complète qu'on peut mettre en pause et relire.

DIRECTION ARTISTIQUE
- Fond gris très clair avec un quadrillage à peine visible.
- Illustrations au trait de crayon épais, légèrement irrégulier, remplies d'aplats de couleurs douces.
- Deux écritures : une police sans empattement grasse pour le titre et les étiquettes, une écriture manuscrite colorée pour les annotations.
- Une couleur par rôle, gardée du début à la fin : [COULEUR 1] pour [RÔLE 1], [COULEUR 2] pour [RÔLE 2], [COULEUR 3] pour [RÔLE 3].
- Un stylo dessiné suit chaque tracé, comme si la page s'écrivait en direct.

MOUVEMENT
- Les traits se dessinent (animation du tracé SVG), puis la couleur se remplit.
- Quand une nouvelle rangée arrive, les rangées précédentes passent à 35 % d'opacité pour guider le regard. À la fin, tout revient à 100 %.
- Flèches, cercles rouges et coches tracés à la main pour montrer ce dont on parle.

STRUCTURE
1. Titre : la question en grand, le mot clé en couleur, souligné au stylo. Il se réduit ensuite en haut à gauche et y reste.
2. Rangée 1, l'analogie : [ANALOGIE DU QUOTIDIEN] avec trois personnages ou objets dessinés un par un, chacun avec son nom manuscrit au-dessus.
3. Les équivalences : une étiquette en pilule sous chaque dessin (« = [TERME TECHNIQUE] »).
4. Rangée 2, l'exemple réel : [EXEMPLE CONCRET] avec le même schéma en trois blocs, des flèches aller et retour, et la donnée échangée dans un petit bloc de code.
5. Rangée 3, la règle à retenir : une carte de type documentation avec deux cas qui marchent (coche verte) et un qui ne marche pas (croix rouge, texte barré).
6. Rangée 4, « mais aussi » : trois pictogrammes pour élargir, [USAGE 1], [USAGE 2], [USAGE 3].
7. Conclusion : une phrase manuscrite en haut de la page, [PHRASE À RETENIR], puis toute la page se rallume pendant deux secondes.

VOIX OFF
- Voix naturelle et humaine, [GENRE ET ÂGE DE LA VOIX], ton de quelqu'un qui explique à un ami avec un stylo et une feuille : simple, souriant, jamais professoral.
- Débit : [DÉBIT, ex. posé, environ 150 mots par minute], avec de vraies respirations et de courtes pauses avant les mots importants.
- À éviter : ton de publicité radio, voix robotique, lecture monotone, enthousiasme forcé.
- Écris le texte de la voix off pour qu'il se dise à voix haute : phrases courtes, mots du quotidien, contractions de l'oral. Indique les pauses avec « … » et les mots à appuyer en majuscules.
- Donne aussi une consigne de style en une phrase, prête à coller dans un générateur de voix (ElevenLabs ou autre).
- Donne le texte phrase par phrase, avec le moment où chaque dessin démarre. Tutoiement, aucun jargon avant que l'analogie soit posée.

Commence par me proposer l'analogie et le plan des rangées. Écris le code seulement quand je l'ai validé.
