# Plan — Formation CSS Fondamentaux

## Infos formation
- **Slug** : `formation-css`
- **Titre** : CSS Fondamentaux
- **Icône** : 📐
- **Couleur** : `#264de4` (bleu CSS3)
- **Niveau** : Débutant
- **Durée** : 8h
- **Modules** : 8
- **Exercices** : 10 par module
- **Mini-projet final** : Dashboard de stats responsive

---

## Structure des dossiers

```
formation-css/
├── index.html
├── shared.css
├── shared.js           ← courseSlug = 'formation-css'
├── 01-selecteurs/
├── 02-box-model/
├── 03-typographie/
├── 04-couleurs/
├── 05-flexbox/
├── 06-grid/
├── 07-responsive/
├── 08-variables/
├── quiz/
│   ├── index.html
│   ├── data.js         ← QUIZ_DATA IDs C01…C08 + CFINAL
│   └── quiz.html
└── projet-final/
```

---

## Modules

### 01 — Sélecteurs & Spécificité
**Dossier** : `01-selecteurs/`
**Topics** :
- Sélecteurs de base : élément, classe `.`, id `#`, universel `*`
- Sélecteurs de combinaison : descendant `A B`, enfant direct `A > B`, adjacent `A + B`, fratrie `A ~ B`
- Sélecteurs d'attribut : `[attr]`, `[attr="val"]`, `[attr^="val"]`, `[attr$="val"]`, `[attr*="val"]`
- Pseudo-classes : `:hover`, `:focus`, `:active`, `:nth-child()`, `:first-child`, `:last-child`, `:not()`, `:is()`, `:where()`
- Pseudo-éléments : `::before`, `::after`, `::first-line`, `::first-letter`, `::placeholder`
- Calcul de spécificité : (inline, id, class/attr/pseudo-class, element)
- Héritage et cascade, `!important` (quand l'éviter)

**QCM (10 questions, ID C01)** :
1. Quel sélecteur cible tous les éléments `<p>` dans un `<div>` ? → `div p`
2. Quelle est la spécificité d'`#id .class` ? → 0,1,1,0
3. Quel pseudo-élément insère du contenu avant un élément ? → `::before`
4. Comment cibler un lien visité ? → `a:visited`
5. Quel sélecteur cible l'enfant direct ? → `A > B`
6. Comment sélectionner tous les éléments sauf les `.special` ? → `:not(.special)`
7. Quel est l'ordre de cascade CSS ? → Origine → Spécificité → Ordre d'apparition
8. Quel sélecteur d'attribut cible les valeurs commençant par "https" ? → `[href^="https"]`
9. Quelle pseudo-classe cible le premier enfant de son parent ? → `:first-child`
10. Pourquoi éviter `!important` ? → Casse la cascade, difficile à surcharger

**Mini-projet** : Styliser une page avec uniquement des sélecteurs complexes (pas de classes inutiles)

---

### 02 — Box Model
**Dossier** : `02-box-model/`
**Topics** :
- Contenu, padding, border, margin
- `box-sizing: border-box` vs `content-box`
- `display: block`, `inline`, `inline-block`, `none`
- Marges : auto, collapse, négatifs
- `overflow` : `hidden`, `scroll`, `auto`, `clip`
- `width`, `height`, `min-width`, `max-width`, `min-height`, `max-height`
- `position` : `static`, `relative`, `absolute`, `fixed`, `sticky`
- `z-index` et contextes d'empilement

**QCM (10 questions, ID C02)** :
1. Avec `box-sizing: border-box`, padding et border sont inclus dans… → `width`/`height`
2. Que fait `margin: auto` sur un élément bloc ? → Centre horizontalement
3. Qu'est-ce que le "margin collapse" ? → Deux marges verticales adjacentes fusionnent en la plus grande
4. Quel `display` permet de définir `width` et `height` sur un élément inline ? → `inline-block`
5. Quelle valeur de `position` sort l'élément du flux normal et se positionne par rapport à son parent positionné ? → `absolute`
6. Quel `position` reste visible en scrollant ? → `fixed`
7. À quoi sert `overflow: hidden` ? → Masque le contenu dépassant et coupe les floats
8. Avec `position: absolute`, par rapport à quoi se positionne l'élément ? → Le parent le plus proche avec `position ≠ static`
9. Quelle est la valeur par défaut de `box-sizing` ? → `content-box`
10. Que fait `z-index: -1` ? → Place l'élément derrière le contenu du parent

**Mini-projet** : Reproduire un layout de carte de profil avec positionnement

---

### 03 — Typographie
**Dossier** : `03-typographie/`
**Topics** :
- `font-family`, pile de polices, fonts système, polices web (Google Fonts, `@font-face`)
- `font-size` : px, rem, em, `clamp()`
- `font-weight`, `font-style`, `font-variant`, `font-display`
- `line-height`, `letter-spacing`, `word-spacing`, `text-transform`, `text-decoration`
- `text-align`, `text-indent`, `text-overflow: ellipsis`, `white-space`, `word-break`
- Fluidité typographique avec `clamp()`
- Variable fonts
- Bonnes pratiques : lisibilité, hiérarchie visuelle

**QCM (10 questions, ID C03)** :
1. Quelle unité est relative à la taille de police de l'élément parent ? → `em`
2. Quelle unité est relative à la taille de police de la racine (`<html>`) ? → `rem`
3. Comment charger une police Google en CSS ? → `@import url(...)` ou `<link>` + `font-family`
4. Que fait `text-overflow: ellipsis` ? → Tronque le texte avec "…" (nécessite `overflow:hidden` + `white-space:nowrap`)
5. Quelle fonction CSS permet une taille de police fluide entre un min et un max ? → `clamp()`
6. Quel `line-height` est recommandé pour la lisibilité ? → 1.5 à 1.6
7. Que fait `text-transform: uppercase` ? → Convertit le texte en majuscules
8. À quoi sert `font-display: swap` ? → Affiche une police système pendant le chargement de la webfont
9. Quelle valeur de `font-weight` correspond au gras standard ? → `700` ou `bold`
10. Comment éviter qu'un mot long déborde de son conteneur ? → `overflow-wrap: break-word` ou `word-break: break-word`

**Mini-projet** : Page article de blog avec hiérarchie typographique soignée

---

### 04 — Couleurs & Arrière-plans
**Dossier** : `04-couleurs/`
**Topics** :
- Formats de couleurs : hex, rgb/rgba, hsl/hsla, oklch, `color-mix()`
- `color`, `background-color`, `opacity`, `background`
- Dégradés : `linear-gradient`, `radial-gradient`, `conic-gradient`, dégradés répétés
- `background-image`, `background-size` (cover/contain), `background-position`, `background-repeat`, `background-attachment`
- `background` shorthand, multiple backgrounds
- `mix-blend-mode`, `filter` (blur, brightness, contrast, grayscale, drop-shadow)
- `backdrop-filter`
- Custom properties (`--color-primary`) et thèmes sombre/clair

**QCM (10 questions, ID C04)** :
1. Comment écrire du rouge pur en HSL ? → `hsl(0, 100%, 50%)`
2. Quelle valeur de `background-size` couvre entièrement le conteneur sans déformation ? → `cover`
3. Quelle différence entre `opacity: 0` et `visibility: hidden` ? → `opacity: 0` garde l'espace, les deux rendent invisible, mais `visibility:hidden` ne répond pas aux événements
4. Quel format CSS permet des couleurs avec canal alpha ? → `rgba()` ou `hsl()` avec 4ème valeur
5. Comment créer un dégradé de haut en bas ? → `linear-gradient(to bottom, couleur1, couleur2)`
6. Quel est le format hexadécimal du noir ? → `#000000` ou `#000`
7. À quoi sert `backdrop-filter: blur()` ? → Floute l'arrière-plan derrière un élément semi-transparent
8. Comment empêcher un background de se répéter ? → `background-repeat: no-repeat`
9. Quelle fonction CSS mélange deux couleurs ? → `color-mix(in srgb, couleur1 50%, couleur2)`
10. Quel `mix-blend-mode` est souvent utilisé pour les overlays de texte sur images ? → `multiply` ou `overlay`

**Mini-projet** : Carte hero section avec gradient, image de fond et filtres CSS

---

### 05 — Flexbox
**Dossier** : `05-flexbox/`
**Topics** :
- Concepts : conteneur flex, items flex, axe principal, axe transversal
- Conteneur : `display: flex`, `flex-direction`, `flex-wrap`, `flex-flow`
- Alignement conteneur : `justify-content`, `align-items`, `align-content`, `gap`
- Items : `flex-grow`, `flex-shrink`, `flex-basis`, `flex` shorthand
- `align-self`, `order`
- Cas d'usage : navbar, cartes, centrage parfait, footer collant
- Imbrication de flex containers

**QCM (10 questions, ID C05)** :
1. Quelle propriété place les éléments en colonne dans un flex container ? → `flex-direction: column`
2. Comment centrer parfaitement un élément horizontalement ET verticalement avec Flexbox ? → `justify-content: center` + `align-items: center`
3. Que fait `flex: 1` ? → `flex-grow: 1`, `flex-shrink: 1`, `flex-basis: 0%`
4. Quelle propriété permet aux items de passer à la ligne ? → `flex-wrap: wrap`
5. Comment pousser un item flex à la droite dans une navbar ? → `margin-left: auto`
6. Quelle propriété aligne un seul item sur l'axe transversal ? → `align-self`
7. À quoi sert `gap` dans un flex container ? → Définit l'espace entre les items (remplace margin)
8. Quelle valeur de `justify-content` répartit l'espace entre les items ? → `space-between`
9. Que fait `flex-shrink: 0` ? → L'item ne rétrécit pas en dessous de sa taille de base
10. Quel axe `justify-content` contrôle-t-il ? → L'axe principal (main axis)

**Mini-projet** : Navigation responsive + grille de cartes avec Flexbox only

---

### 06 — CSS Grid
**Dossier** : `06-grid/`
**Topics** :
- Conteneur grid : `display: grid`, `grid-template-columns`, `grid-template-rows`
- Unité `fr`, `repeat()`, `minmax()`, `auto-fill`, `auto-fit`
- `gap` (row-gap, column-gap)
- Placement des items : `grid-column`, `grid-row`, `span`
- Named areas : `grid-template-areas`, `grid-area`
- `grid-auto-flow`, `grid-auto-columns/rows`
- Alignement : `justify-items`, `align-items`, `justify-self`, `align-self`
- Sous-grilles (`subgrid`)
- Comparaison Grid vs Flexbox — quand utiliser lequel

**QCM (10 questions, ID C06)** :
1. Comment créer 3 colonnes égales avec Grid ? → `grid-template-columns: 1fr 1fr 1fr` ou `repeat(3, 1fr)`
2. Que fait `minmax(200px, 1fr)` ? → Colonne d'au moins 200px qui peut grandir jusqu'à 1fr
3. Comment faire occuper un item 2 colonnes ? → `grid-column: span 2`
4. Quelle unité est exclusive à CSS Grid ? → `fr` (fraction)
5. Que fait `auto-fill` vs `auto-fit` ? → `auto-fill` maintient les colonnes vides, `auto-fit` les fait disparaître
6. Comment nommer des zones dans une grille ? → `grid-template-areas` + `grid-area` sur les items
7. Quelle propriété contrôle le placement automatique des items ? → `grid-auto-flow`
8. Comment créer un layout "holy grail" (header/sidebar/main/footer) avec Grid ? → `grid-template-areas`
9. Que fait `grid-column: 1 / -1` ? → L'item s'étend de la première à la dernière colonne
10. Quand préférer Grid à Flexbox ? → Layouts 2D complexes ; Flexbox pour les 1D (ligne ou colonne)

**Mini-projet** : Reproduire un layout de magazine avec Grid Areas nommées

---

### 07 — Responsive Design
**Dossier** : `07-responsive/`
**Topics** :
- Mobile-first vs Desktop-first
- `@media` queries : `min-width`, `max-width`, `orientation`, `prefers-color-scheme`, `prefers-reduced-motion`
- Breakpoints courants (320px, 768px, 1024px, 1280px)
- Images responsives en CSS : `max-width: 100%`, `object-fit`
- Unités relatives : `vw`, `vh`, `svh`, `dvh`, `%`, `clamp()`
- Container queries `@container`
- `aspect-ratio`
- Navigation mobile : hamburger menu CSS-only

**QCM (10 questions, ID C07)** :
1. Qu'est-ce que l'approche Mobile First ? → Écrire d'abord les styles pour mobile, puis surcharger avec `min-width`
2. Quel meta tag est indispensable pour le responsive ? → `<meta name="viewport" content="width=device-width, initial-scale=1">`
3. Comment cibler les écrans de largeur minimum 768px ? → `@media (min-width: 768px)`
4. Que fait `object-fit: cover` ? → Remplit le conteneur en recadrant l'image sans déformation
5. Quelle unité correspond à 1% de la largeur du viewport ? → `vw`
6. Comment adapter les styles selon le thème sombre du système ? → `@media (prefers-color-scheme: dark)`
7. Qu'est-ce qu'une container query ? → Media query basée sur le conteneur parent, pas le viewport
8. Quelle unité de viewport ignore les barres d'adresse mobiles ? → `svh` (small viewport height)
9. Comment maintenir un ratio 16:9 en CSS ? → `aspect-ratio: 16 / 9`
10. Quelle est la différence entre `max-width` et `width` ? → `max-width` ne dépasse jamais la valeur, `width` est fixe

**Mini-projet** : Convertir un site desktop-only en site fully responsive

---

### 08 — Variables CSS & Thèmes
**Dossier** : `08-variables/`
**Topics** :
- Custom properties (`--variable`) : déclaration, héritage, fallback
- `:root` pour les variables globales
- `var()`, valeurs par défaut, typage avec `@property`
- Construction d'un système de design tokens (couleurs, espacements, typographie)
- Thème sombre/clair avec variables CSS + `prefers-color-scheme`
- Toggle de thème avec JavaScript
- `calc()`, `min()`, `max()`, `clamp()` avec variables
- `@layer` pour la cascade

**QCM (10 questions, ID C08)** :
1. Comment déclarer une variable CSS globale ? → `:root { --ma-variable: valeur; }`
2. Comment utiliser une variable CSS ? → `var(--ma-variable)`
3. Comment définir une valeur de fallback ? → `var(--couleur, #fff)` — le 2ème paramètre est le fallback
4. Les custom properties sont-elles héritées ? → Oui, par les descendants
5. Quelle pseudo-classe cible l'élément racine ? → `:root`
6. Comment calculer dynamiquement une valeur avec une variable ? → `calc(var(--spacing) * 2)`
7. Quelle règle CSS permet de typer une custom property ? → `@property`
8. Comment implémenter un thème sombre sans JS ? → `@media (prefers-color-scheme: dark)` + redéfinition des variables
9. À quoi sert `@layer` ? → Organiser la cascade en couches avec une priorité explicite
10. Peut-on modifier une custom property avec JavaScript ? → Oui, `element.style.setProperty('--var', 'valeur')`

**Mini-projet** : Système de design tokens complet avec toggle thème clair/sombre

---

## Quiz index
- LocalStorage key format : `css-quiz-C01` … `css-quiz-CFINAL`
- `lireResultat(moduleId)` lit `localStorage.getItem('css-quiz-' + moduleId)`

## Projet final
**Dossier** : `projet-final/`
**Titre** : Dashboard de statistiques responsive
**Description** : Interface d'analytics avec :
- Layout Grid (header, sidebar, main, footer)
- Cartes KPI avec Flexbox
- Thème clair/sombre avec variables CSS
- 100% responsive (mobile → desktop)
- Aucun JavaScript — CSS pur

---

## Couleurs & style
- Couleur principale : `#264de4` (bleu CSS3)
- Couleur secondaire : `#2965f1`
- Gradient : `linear-gradient(135deg, #264de4, #2965f1)`
- Badge niveau : Débutant (vert `#34d399`)

## Référence croisée
- Prérequis : formation-html
- Suite logique : → formation-css-avance
