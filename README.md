# skills-gallery

Galerie de **skills vidéo** (workflows et prompts de génération vidéo IA) et de **prompts texte**, avec un bouton « Copier » sur chaque fiche. Site frère de la bibliothèque de composants ([components-ui](https://github.com/Rimiscky/components-ui), ui.rimiscky.fr), même stack et même style : Next.js, TypeScript, Tailwind CSS v4 et les jetons de shadcn/ui. Prévu pour **skills.rimiscky.fr**.

## Lancer le site

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # vérifie que toutes les fiches se lisent
```

## Ajouter une fiche

Une fiche = un fichier Markdown :

- `content/skills-video/<slug>.md` pour un skill vidéo
- `content/prompts/<slug>.md` pour un prompt

Le plus simple est de copier [`content/_modele.md`](content/_modele.md). L'en-tête YAML décrit la fiche ; **le corps est le texte copié** par le bouton.

| Champ | Obligatoire | Rôle |
| --- | --- | --- |
| `title` | oui | Titre de la carte et de la page |
| `description` | non | Une phrase sous le titre |
| `category` | non | Filtre par catégorie (sinon « Divers ») |
| `tool` | non | Outil ou modèle visé : Veo 3, Kling, Sora, Claude… |
| `format` | non | `vertical`, `horizontal` ou `carré` : affiché sur la carte, sert au filtre par format |
| `duration` | non | Durée de la vidéo produite, en secondes |
| `variants` | non | Liste de variantes de `content/_variantes/` (`after-effects`, `premiere-pro`) : chacune ajoute un bouton qui copie le prompt suivi de ses consignes |
| `tags` | non | Liste de mots-clés, aussi utilisés par la recherche |
| `preview` | non | Image ou vidéo d'aperçu (`/previews/x.mp4` dans `public/`, ou une URL) |
| `notes` | non | Conseils affichés sous le texte, non copiés |
| `updated` | non | Date `AAAA-MM-JJ`, les plus récentes en premier |

Les variables à remplacer s'écrivent entre crochets, comme `[SUJET]` : la page de la fiche les surligne. Les fichiers qui commencent par `_` sont ignorés.

Règle du dépôt : un commit par fiche ajoutée.

## Structure

- `app/` : accueil (toutes les fiches), `/skills-video`, `/prompts` et la page de chaque fiche
- `components/gallery.tsx` : grille avec recherche et filtre par catégorie
- `components/copy-button.tsx` : bouton « Copier » (API Clipboard, avec repli)
- `lib/content.ts` : lecture des fichiers de `content/`
- `app/globals.css` : thème repris de components-ui
