---
label: After Effects
description: Même vidéo, mais livrée comme un script .jsx qui construit la composition dans After Effects.
---
SORTIE AFTER EFFECTS (remplace la consigne « codée en HTML ou Remotion » ci-dessus)
Je travaille dans After Effects [VERSION, ex. 2025]. Ne code pas la vidéo en HTML : écris un script ExtendScript (.jsx) que je lance par Fichier > Scripts > Exécuter le fichier de script, et qui construit tout le projet.

Le script doit :
- créer une composition principale au bon format, à 30 images par seconde et à la bonne durée, plus une précomposition par plan ou par séquence, nommée « 01 Accroche », « 02 Logo », etc. ;
- créer les calques avec des noms clairs et une couleur d'étiquette par rôle : calques de texte pour les textes, calques de forme pour les aplats, pilules, traits et masques, solides pour les fonds, objets nuls pour les mouvements de caméra et les parentages ;
- poser toutes les images clés (position, échelle, rotation, opacité, tracés, « Réduire les tracés » pour les traits qui se dessinent) avec un lissage de vitesse, pas des interpolations linéaires ;
- activer le flou de mouvement sur les calques rapides et dans la composition ;
- utiliser des expressions quand c'est plus simple (wiggle, loopOut, valueAtTime pour les décalages, compteurs de chiffres avec Math.round) ;
- regrouper en haut du script les réglages que je voudrai changer (textes, couleurs en hexadécimal, police, durées) et ajouter dans la composition un calque « RÉGLAGES » avec des options pour expressions (couleur d'accent, vitesse globale) reliées aux calques ;
- poser un marqueur de composition à chaque changement de plan, avec le texte de la voix off du plan en commentaire ;
- créer des solides repères nommés « REMPLACER : [NOM DU MÉDIA] » là où il faut mes propres médias (logo, captures d'écran, photos, illustrations, voix, musique) ;
- tout envelopper dans app.beginUndoGroup et app.endUndoGroup, vérifier qu'un projet est ouvert, et afficher un message à la fin.

Contraintes :
- aucun plugin tiers, aucun script externe : seulement les effets fournis avec After Effects ;
- police [POLICE, ex. une police installée sur ma machine], avec une police de secours si elle manque ;
- ExtendScript classique (ES3) : pas de let, const, fonctions fléchées ni gabarits de chaînes ;
- si une illustration est trop complexe pour être dessinée en calques de forme, ne l'invente pas : mets un repère à remplacer et dis-moi quoi préparer.

Travaille en deux temps : d'abord le storyboard et la liste des précompositions, que je valide ; ensuite le script. Si la vidéo est longue, donne un script par séquence plus un script final qui les assemble. Termine par la liste de ce qu'il me reste à faire à la main dans After Effects.
