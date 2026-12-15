---
title: Interface radar futuriste avec sound design synchronisé
description: Un cadran circulaire rouge sur noir qui scanne, s'emballe puis explose en rayons, avec chaque mouvement porté par un son.
category: Effet visuel
tool: Claude (HTML canvas animé et Web Audio, ou Remotion)
format: vertical
duration: 12
tags: [hud, radar, sound design, futuriste, vertical]
variants: [after-effects]
preview: /previews/radar-hud-sound-design.mp4
updated: 2026-12-15
notes: |
  L'aperçu garde le son : active-le sur la fiche pour entendre la référence.
  L'image est décrite à partir d'images extraites. Le son n'a pas été écouté mais mesuré (spectre et niveaux dans le temps) : les moments et le registre grave ou aigu de chaque son sont fiables, leur timbre exact est une interprétation.
  Ce que la mesure montre : deux rafales de bips séparées par des silences nets, un énorme impact de basse vers 3,8 s qui résonne trois secondes, puis un battement grave régulier sous des bips de données.
  Les silences comptent autant que les sons : ne les remplis pas.
  Variante After Effects : le script construit l'image, et le son est à poser sur les marqueurs de la composition.
---
Crée une animation d'interface radar futuriste de [DURÉE, ex. 12] secondes, avec son sound design généré en code et parfaitement synchronisé.
Format vertical 1080 × 1920, 30 images par seconde, codée en [HTML CANVAS ET WEB AUDIO ou REMOTION], avec export vidéo et export du son en WAV.

IMAGE
- Fond noir pur. Un cadran circulaire occupe la moitié haute de l'écran, la moitié basse reste vide.
- Tout est fait de points et de petits traits lumineux, comme un affichage à diodes : deux anneaux concentriques en pointillés [COULEUR PRINCIPALE, ex. rouge], une aiguille faite de plusieurs traits qui part du centre et tourne, des segments d'arc qui s'allument sur le pourtour.
- Deux couleurs secondaires, en petite quantité : [COULEUR SECONDAIRE, ex. turquoise] pour les segments de données, blanc pour un secteur plein qui balaie comme un faisceau.
- Lettres et chiffres en matrice de points disposés autour de l'anneau, qui tournent avec lui : [TEXTE AUTOUR DU CADRAN, ex. des codes, un nom].
- Léger halo autour des éléments lumineux, rien d'autre : pas de dégradé de fond, pas de texture.

DÉROULÉ, IMAGE ET SON ENSEMBLE (les temps sont donnés pour 12 secondes)
1. Scan (0 à 1 s) : l'aiguille tourne vite, des segments turquoise s'allument en cascade autour des anneaux.
   Son : une rafale serrée de bips très aigus et de cliquetis, un par segment allumé, sur un grondement grave. Un petit sifflement qui descend à la fin. Coupure nette.
2. Silence (1 à 2 s) : il ne reste qu'un anneau et l'aiguille, presque immobile.
   Son : presque rien, un bourdonnement très faible et stable.
3. Emballement (2 à 3 s) : une pluie de particules blanches jaillit du centre, le secteur blanc balaie, les lettres apparaissent.
   Son : deuxième rafale, plus grave et plus dense que la première, avec des coups de basse rapprochés. Deux coups sourds isolés juste après, vers 2,8 et 3 s.
4. Retenue (3 à 3,8 s) : retour à l'anneau seul.
   Son : silence. C'est lui qui prépare l'impact.
5. Impact (3,8 s) : le cadran explose en centaines de rayons qui remplissent tout le cercle, centre chauffé à blanc.
   Son : un énorme coup de basse très profond, avec un claquement sec à l'attaque. C'est le son le plus fort de la séquence.
6. Résonance (3,8 à 7 s) : les rayons se transforment en anneaux concentriques épais qui pulsent, puis rétrécissent et s'estompent.
   Son : la basse de l'impact résonne et s'éteint lentement pendant trois secondes, de plus en plus grave. Un souffle aigu bref vers 5,5 s, quand les anneaux changent de forme.
7. Redémarrage (7 à 7,7 s) : l'interface revient en turquoise, arcs et repères qui se recalent.
   Son : crépitement rapide de données dans les médiums, bips aigus qui descendent.
8. Régime de croisière (7,7 s à la fin) : le cadran rouge tourne régulièrement, l'aiguille avance par à-coups, les lettres défilent, une dernière pluie de particules vers 9 s.
   Son : un battement grave régulier, comme un moteur ou un cœur, sous une nappe tenue. Des coups de basse plus marqués vers 9,2, 9,5 et 10,1 s. Une note aiguë tenue entre 8,7 et 10,6 s. Un dernier sifflement descendant vers 10,9 s, puis fin sèche.

FABRICATION DU SON (en code, sans fichiers audio)
- Bips et cliquetis : oscillateurs sinus ou carrés très courts (10 à 40 millisecondes) entre 3 000 et 14 000 Hz, à hauteur variable, déclenchés par les événements de l'animation.
- Sifflements : oscillateur dont la fréquence glisse vers le bas en 200 à 300 millisecondes.
- Coups de basse : sinus qui descend de 120 à 40 Hz en 150 millisecondes, avec un clic de bruit blanc à l'attaque.
- Grand impact : même principe, plus fort, de 150 à 30 Hz, avec une queue de 3 secondes, une légère saturation et un claquement de bruit filtré.
- Crépitement de données : bruit blanc passé dans un filtre passe-bande entre 500 et 2 000 Hz, haché très vite.
- Battement de croisière : sinus vers 130 Hz modulé en volume, plus une nappe vers 350 Hz.
- Souffle : bruit blanc filtré au-dessus de 10 000 Hz, 300 millisecondes.
- Mixage : l'impact est la référence la plus forte, les bips restent en retrait, un limiteur en sortie, et les silences sont de vrais silences.

RÈGLE DE SYNCHRONISATION
Chaque son est déclenché par l'événement visuel qui lui correspond, à l'image près, à partir d'une seule liste d'événements commune à l'image et au son. Donne-moi cette liste sous forme de tableau (temps, ce qu'on voit, ce qu'on entend) pour que je puisse la retoucher.

VOIX
- Pas de voix : cette séquence repose entièrement sur le sound design.
- Si j'en demande une : voix naturelle et humaine, [GENRE ET ÂGE DE LA VOIX], calme et basse, trois ou quatre mots posés dans le silence qui précède l'impact.

Commence par la liste d'événements et un prototype du son seul, que je peux écouter. Ajoute l'image quand le son me convient.
