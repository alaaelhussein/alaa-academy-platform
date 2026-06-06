# Plan — Formation CSS Avancé

## Infos formation
- **Slug** : `formation-css-avance`
- **Titre** : CSS Avancé
- **Icône** : ✨
- **Couleur** : `#9c27b0` (violet)
- **Niveau** : Intermédiaire
- **Durée** : 7h
- **Modules** : 7
- **Exercices** : 10 par module
- **Mini-projet final** : Composant UI animé (modal + menu hamburger + loader)

---

## Structure des dossiers

```
formation-css-avance/
├── index.html
├── shared.css
├── shared.js           ← courseSlug = 'formation-css-avance'
├── 01-transitions/
├── 02-animations/
├── 03-transforms/
├── 04-fonctions-css/
├── 05-architecture/
├── 06-css-moderne/
├── 07-performances/
├── quiz/
│   ├── index.html
│   ├── data.js         ← QUIZ_DATA IDs CA01…CA07 + CAFINAL
│   └── quiz.html
└── projet-final/
```

---

## Modules

### 01 — Transitions
**Dossier** : `01-transitions/`
**Topics** :
- `transition-property`, `transition-duration`, `transition-timing-function`, `transition-delay`
- Shorthand `transition`
- Timing functions : `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()`
- `steps()` pour les animations frame-by-frame
- Transitions sur `transform`, `opacity`, couleurs, tailles
- Ce qui peut (et ne peut pas) être transitionné
- Interactions : `:hover`, `:focus`, `:checked`, JS toggle de classes

**QCM (10 questions, ID CA01)** :
1. Quelle propriété définit la durée d'une transition ? → `transition-duration`
2. Quelle timing function crée un effet qui accélère et décélère ? → `ease`
3. Peut-on transitionner la propriété `display` ? → Non (utiliser `opacity` + `visibility` à la place)
4. Comment créer une transition uniquement sur la couleur ? → `transition: color 0.3s ease`
5. À quoi sert `transition-delay` ? → Retarde le début de la transition
6. Quelle fonction permet de définir une courbe de Bézier personnalisée ? → `cubic-bezier()`
7. Comment transitionner toutes les propriétés ? → `transition: all 0.3s` (déconseillé en perf)
8. Quel est l'avantage de transitionner `transform` vs `left/top` ? → GPU-accelerated, pas de reflow
9. Quelle timing function démarre lentement puis accélère ? → `ease-in`
10. Comment créer une transition en 3 étapes discrètes ? → `transition-timing-function: steps(3)`

**Mini-projet** : Bouton avec 5 états de hover différents (couleur, ombre, transform)

---

### 02 — Animations CSS (`@keyframes`)
**Dossier** : `02-animations/`
**Topics** :
- `@keyframes` : `from/to`, pourcentages multiples
- `animation-name`, `animation-duration`, `animation-timing-function`
- `animation-delay`, `animation-iteration-count` (infinite), `animation-direction`
- `animation-fill-mode` : `forwards`, `backwards`, `both`
- `animation-play-state` : `paused`, `running`
- Shorthand `animation`
- Animations multiples
- Loader/spinner CSS, squelette de chargement
- `prefers-reduced-motion` : respecter les préférences utilisateur

**QCM (10 questions, ID CA02)** :
1. Quelle règle définit une animation CSS ? → `@keyframes`
2. Que fait `animation-fill-mode: forwards` ? → L'élément garde le style du dernier keyframe après la fin
3. Comment mettre une animation en pause au hover ? → `animation-play-state: paused` au `:hover`
4. Quelle valeur rend une animation infinie ? → `animation-iteration-count: infinite`
5. Que fait `animation-direction: alternate` ? → L'animation joue en avant puis en arrière alternativement
6. À quoi sert `@media (prefers-reduced-motion: reduce)` ? → Désactiver/réduire les animations pour les utilisateurs sensibles
7. Peut-on appliquer plusieurs animations à un même élément ? → Oui, séparées par des virgules
8. Quelle différence entre `transition` et `animation` ? → `animation` fonctionne sans interaction, avec des keyframes définis
9. Comment faire tourner un élément en continu ? → `@keyframes { to { transform: rotate(360deg) } }` + `infinite`
10. Que fait `animation-fill-mode: both` ? → Applique `backwards` avant et `forwards` après l'animation

**Mini-projet** : Loader animé + skeleton screen CSS pur

---

### 03 — Transforms
**Dossier** : `03-transforms/`
**Topics** :
- `transform` 2D : `translate()`, `rotate()`, `scale()`, `skew()`, `matrix()`
- `transform` 3D : `translateZ()`, `rotateX/Y/Z()`, `scaleZ()`, `matrix3d()`
- `transform-origin`, `perspective`, `perspective-origin`
- `backface-visibility`, `transform-style: preserve-3d`
- Flip de carte (3D flip effect)
- `will-change` et optimisation GPU
- Différence transform vs positionnement

**QCM (10 questions, ID CA03)** :
1. Comment déplacer un élément de 50px vers la droite ? → `transform: translateX(50px)`
2. Comment centrer un élément en position absolute ? → `transform: translate(-50%, -50%)` + `top:50%; left:50%`
3. Quelle propriété définit le point d'origine d'une transformation ? → `transform-origin`
4. À quoi sert `backface-visibility: hidden` ? → Masque la face arrière d'un élément retourné en 3D
5. Que fait `transform-style: preserve-3d` ? → Préserve le contexte 3D pour les enfants
6. Comment créer un effet de flip de carte ? → `rotateY(180deg)` + `preserve-3d` + `backface-visibility: hidden`
7. Quelle propriété donne la profondeur 3D à une scène ? → `perspective`
8. Quel est l'avantage de `transform: scale()` sur `width/height` ? → Pas de reflow, performant sur GPU
9. Comment déformer un élément en parallélogramme ? → `transform: skewX(20deg)`
10. À quoi sert `will-change: transform` ? → Prévient le browser de l'animation future pour optimisation GPU

**Mini-projet** : Galerie de cartes avec flip 3D au hover

---

### 04 — Fonctions CSS Avancées
**Dossier** : `04-fonctions-css/`
**Topics** :
- `calc()` : opérations arithmétiques mixtes
- `min()`, `max()`, `clamp()` : valeurs fluides et responsives
- `env()` : safe-area-inset (iOS notch)
- `attr()` : utiliser les attributs HTML en CSS
- Fonctions de couleur : `color-mix()`, `oklch()`, `hsl()` avancé, `color-contrast()`
- `fit-content()`, `min-content`, `max-content`
- Fonctions de gradient avancées : `repeating-linear-gradient`, `conic-gradient`
- `image-set()` pour les images responsives

**QCM (10 questions, ID CA04)** :
1. Comment créer une taille fluide entre 1rem et 3rem selon le viewport ? → `clamp(1rem, 4vw, 3rem)`
2. Que fait `width: calc(100% - 2rem)` ? → Largeur totale moins 2rem (mélange d'unités)
3. Quelle fonction retourne la plus grande valeur parmi plusieurs ? → `max()`
4. À quoi sert `env(safe-area-inset-bottom)` ? → Respecter la zone de sécurité sur iPhone (notch/home bar)
5. Comment obtenir le label d'un bouton depuis son attribut `data-label` en CSS ? → `content: attr(data-label)`
6. Que fait `width: fit-content` ? → Largeur s'adapte au contenu sans dépasser le conteneur
7. Quelle fonction mélange deux couleurs CSS ? → `color-mix(in srgb, red 50%, blue)`
8. Comment créer une grille avec colonnes de taille idéale de 200px ? → `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))`
9. Que retourne `min(50%, 300px)` ? → La plus petite des deux valeurs selon le contexte
10. Quel espace de couleur offre la meilleure perceptual uniformity ? → `oklch`

**Mini-projet** : Layout entièrement fluide sans media queries (utilisant clamp/min/max)

---

### 05 — Architecture CSS
**Dossier** : `05-architecture/`
**Topics** :
- Méthodologies : BEM (Block, Element, Modifier), SMACSS, ITCSS
- BEM en pratique : nommage `.block__element--modifier`
- `@layer` : organiser la cascade en couches
- `@scope` : limiter la portée des styles
- Utility classes vs component classes (Tailwind approach vs BEM)
- CSS Modules (concept, sans framework)
- Organisation des fichiers CSS
- Éviter la duplication : `@extend` en Sass vs composition en CSS moderne

**QCM (10 questions, ID CA05)** :
1. Que signifie BEM ? → Block, Element, Modifier
2. Comment écrire le bouton primaire d'un composant card en BEM ? → `.card__button--primary`
3. Quelle règle CSS permet d'organiser la cascade en couches nommées ? → `@layer`
4. Quel est l'avantage de `@layer` ? → Contrôle de l'ordre de priorité sans augmenter la spécificité
5. Quelle méthodologie organise le CSS en triangle (du plus générique au plus spécifique) ? → ITCSS
6. Pourquoi les noms BEM semblent-ils longs ? → Pour éviter les conflits de noms sans scoping
7. Comment le double underscore `__` s'utilise-t-il en BEM ? → Sépare le block de l'element (`.nav__item`)
8. Comment le double tiret `--` s'utilise-t-il en BEM ? → Sépare le block/element du modifier (`.btn--primary`)
9. À quoi sert `@scope` ? → Limite la portée des sélecteurs à un sous-arbre DOM
10. Quelle est la différence principale entre Utility-first et BEM ? → Utility = classes atomiques réutilisables, BEM = composants avec nommage sémantique

**Mini-projet** : Refactoriser un CSS "spaghetti" avec la méthodologie BEM

---

### 06 — CSS Moderne (2024+)
**Dossier** : `06-css-moderne/`
**Topics** :
- `:has()` : parent selector, sélection contextuelle
- `:is()` et `:where()` : groupement et spécificité
- `@container` queries : responsive au niveau du composant
- `@starting-style` : animation d'entrée depuis `display: none`
- `transition-behavior: allow-discrete` pour display
- `anchor-positioning` : positionner par rapport à un ancre
- `color-scheme`, `light-dark()`
- CSS nesting (natif, sans Sass)
- Scroll-driven animations

**QCM (10 questions, ID CA06)** :
1. Que permet `:has()` que les autres pseudo-classes ne permettent pas ? → Sélectionner un parent selon son contenu (parent selector)
2. Comment sélectionner un `<form>` qui contient un input invalide ? → `form:has(input:invalid)`
3. Quelle différence de spécificité entre `:is()` et `:where()` ? → `:where()` a toujours une spécificité de 0
4. Comment créer une container query ? → `container-type: inline-size` sur le parent + `@container (min-width: ...)`
5. Qu'est-ce que le CSS nesting natif ? → Imbriquer des règles CSS dans d'autres sans préprocesseur (`&`)
6. À quoi sert `@starting-style` ? → Définir le style initial pour animer un élément depuis `display: none`
7. Comment animer la disparition d'un élément (display: none) avec CSS pur ? → `transition-behavior: allow-discrete` + `@starting-style`
8. Qu'est-ce qu'une scroll-driven animation ? → Animation pilotée par le défilement, sans JS
9. Comment créer un thème sombre/clair avec `light-dark()` ? → `color: light-dark(#000, #fff)` + `color-scheme: light dark`
10. Quelle est la syntaxe de base du CSS nesting natif ? → `parent { & enfant { ... } }`

**Mini-projet** : Composant "card responsive" utilisant `:has()`, container queries et CSS nesting

---

### 07 — Performance CSS
**Dossier** : `07-performances/`
**Topics** :
- Rendering pipeline : Parse → Style → Layout → Paint → Composite
- Propriétés qui déclenchent Layout (reflow) vs Paint vs Composite
- Optimiser les animations : `transform` + `opacity` uniquement
- `will-change` : quand l'utiliser (et ne pas en abuser)
- Critical CSS & above-the-fold
- CSS critique en `<style>` inline vs feuille externe
- `@media print` pour les impressions
- Réduire la spécificité pour la maintenabilité
- Outils : Chrome DevTools Layers panel, Performance tab

**QCM (10 questions, ID CA07)** :
1. Quelles propriétés CSS sont les plus performantes à animer ? → `transform` et `opacity` (compositing only)
2. Qu'est-ce que le "reflow" ? → Recalcul de la mise en page déclenchée par un changement de taille/position
3. Quel panneau DevTools montre les layers GPU ? → Layers panel (dans More Tools)
4. Pourquoi éviter d'animer `left` et `top` ? → Déclenchent Layout → Paint → Composite (coûteux)
5. Que fait `will-change: transform` ? → Promeut l'élément sur son propre layer GPU
6. Qu'est-ce que le Critical CSS ? → CSS minimal nécessaire pour le rendu above-the-fold
7. Comment contenir les recalculs de style à un sous-arbre DOM ? → `contain: strict` ou `contain: layout style`
8. Quelle propriété CSS isole un élément du reste de la page pour les calculs ? → `contain`
9. Quel est le problème de `will-change: all` ? → Trop de layers GPU = mémoire inutile + dégradation
10. Comment mesurer les Paint events ? → Chrome DevTools > Performance tab > enregistrer + inspecter Paint events

**Mini-projet** : Audit de performance CSS d'une page existante + rapport de corrections

---

## Quiz index
- LocalStorage key format : `css-avance-quiz-CA01` … `css-avance-quiz-CAFINAL`
- `lireResultat(moduleId)` lit `localStorage.getItem('css-avance-quiz-' + moduleId)`

## Projet final
**Dossier** : `projet-final/`
**Titre** : UI Kit animé (Modal + Hamburger + Loader)
**Description** :
- Modal avec animation d'entrée/sortie CSS pur
- Menu hamburger animé (3 barres → croix)
- Loader/spinner multi-styles
- Toggle thème clair/sombre
- Tout en CSS pur, zero JavaScript

---

## Couleurs & style
- Couleur principale : `#9c27b0` (violet)
- Gradient : `linear-gradient(135deg, #9c27b0, #ce93d8)`
- Badge niveau : Intermédiaire (jaune `#fbbf24`)

## Référence croisée
- Prérequis : formation-css
- Suite logique : → formation-bootstrap ou formation-tailwind
