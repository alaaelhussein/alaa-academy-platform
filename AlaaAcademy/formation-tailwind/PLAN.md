# Plan — Formation Tailwind CSS

## Infos formation
- **Slug** : `formation-tailwind`
- **Titre** : Tailwind CSS
- **Icône** : 🌊
- **Couleur** : `#06b6d4` (cyan Tailwind)
- **Niveau** : Intermédiaire
- **Durée** : 7h
- **Modules** : 7
- **Exercices** : 10 par module
- **Mini-projet final** : Application SaaS Dashboard (sidebar + cartes + dark mode)

---

## Structure des dossiers

```
formation-tailwind/
├── index.html
├── shared.css
├── shared.js           ← courseSlug = 'formation-tailwind'
├── 01-introduction/
├── 02-layout/
├── 03-typographie-couleurs/
├── 04-flexbox-grid/
├── 05-responsive-states/
├── 06-dark-mode/
├── 07-configuration/
├── quiz/
│   ├── index.html
│   ├── data.js         ← QUIZ_DATA IDs T01…T07 + TFINAL
│   └── quiz.html
└── projet-final/
```

---

## Modules

### 01 — Introduction & Philosophie
**Dossier** : `01-introduction/`
**Topics** :
- Qu'est-ce que Tailwind CSS ? Utility-first vs Component-based (Bootstrap)
- Avantages : pas de nommage, pas de CSS custom, cohérence de design
- Installation : CDN Play (HTML), npm + Vite, CLI Tailwind
- `tailwind.config.js` : structure de base
- Le fichier `input.css` : `@tailwind base/components/utilities`
- Classes de base : `p-4`, `m-2`, `w-full`, `h-screen`, `bg-blue-500`, `text-white`
- Hover et focus : `hover:bg-blue-700`, `focus:ring`
- IntelliSense extension VS Code

**QCM (10 questions, ID T01)** :
1. Qu'est-ce que le paradigme "utility-first" ? → Composer l'interface avec des classes atomiques CSS
2. Comment inclure Tailwind en CDN pour prototyper rapidement ? → `<script src="https://cdn.tailwindcss.com"></script>`
3. Quel fichier configure les couleurs et breakpoints Tailwind ? → `tailwind.config.js`
4. À quoi sert `@tailwind utilities` dans le CSS ? → Injecter toutes les classes utilitaires générées
5. Comment ajouter un style au hover en Tailwind ? → Préfixe `hover:` (ex: `hover:bg-blue-600`)
6. Quelle est la différence principale entre Tailwind et Bootstrap ? → Tailwind : classes atomiques / Bootstrap : composants préconçus
7. Comment créer un fond bleu avec Tailwind ? → `bg-blue-500`
8. Quel outil Tailwind extrait et supprime les classes non utilisées ? → PurgeCSS intégré (content scanning)
9. Comment donner une largeur de 100% avec Tailwind ? → `w-full`
10. Quelle extension VS Code fournit l'autocomplétion Tailwind ? → Tailwind CSS IntelliSense

**Mini-projet** : Reproduire une card Bootstrap en Tailwind utility-first

---

### 02 — Layout & Espacement
**Dossier** : `02-layout/`
**Topics** :
- Système d'espacement Tailwind : échelle 0, 0.5, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64…
- `p-*`, `px-*`, `py-*`, `pt-*`, `pr-*`, `pb-*`, `pl-*`
- `m-*`, `mx-*`, `my-*`, `mx-auto` (centrage)
- `w-*`, `h-*`, `min-w-*`, `max-w-*`, `min-h-*`, `max-h-*`
- Valeurs spéciales : `w-full`, `w-screen`, `h-screen`, `w-1/2`, `w-1/3`
- `overflow-hidden`, `overflow-auto`, `overflow-scroll`
- `position` : `relative`, `absolute`, `fixed`, `sticky`, `inset-*`
- `z-index` : `z-10`, `z-20`, `z-50`

**QCM (10 questions, ID T02)** :
1. Quelle classe Tailwind centre un élément horizontalement ? → `mx-auto` (+ largeur définie)
2. Quelle unité représente `p-4` en px ? → 16px (4 × 4px)
3. Comment définir une largeur de 50% ? → `w-1/2`
4. Comment positionner un élément en bas à droite absolument ? → `absolute bottom-0 right-0`
5. Quelle classe donne une hauteur égale à 100vh ? → `h-screen`
6. Comment limiter la largeur max à 768px ? → `max-w-3xl` (ou `max-w-[768px]` avec valeur arbitraire)
7. Que fait `inset-0` ? → `top:0; right:0; bottom:0; left:0` — couvre tout le parent positionné
8. Quelle classe coupe le débordement ? → `overflow-hidden`
9. Comment donner un padding de 8px en haut et en bas uniquement ? → `py-2`
10. Comment créer un spacing personnalisé en dehors de l'échelle ? → `p-[13px]` (valeur arbitraire)

**Mini-projet** : Layout de page avec header fixe, sidebar et contenu principal

---

### 03 — Typographie & Couleurs
**Dossier** : `03-typographie-couleurs/`
**Topics** :
- `text-{size}` : `xs`, `sm`, `base`, `lg`, `xl`, `2xl` … `9xl`
- `font-{weight}` : `thin`, `light`, `normal`, `medium`, `semibold`, `bold`, `extrabold`, `black`
- `font-{family}` : `sans`, `serif`, `mono`
- `text-{color}-{shade}` : palette 50-950 (slate, gray, zinc, red, blue, green…)
- `leading-*` (line-height), `tracking-*` (letter-spacing)
- `text-center`, `text-right`, `text-justify`, `truncate`, `line-clamp-*`
- `bg-{color}-{shade}`, dégradés : `bg-gradient-to-r`, `from-*`, `via-*`, `to-*`
- Opacité : `opacity-*`, `text-opacity-*`, `bg-opacity-*`

**QCM (10 questions, ID T03)** :
1. Comment écrire du texte en gris moyen avec Tailwind ? → `text-gray-500`
2. Quelle classe crée un texte très grand (titre hero) ? → `text-5xl` ou `text-6xl`
3. Comment créer un fond avec gradient de gauche à droite ? → `bg-gradient-to-r from-blue-500 to-purple-500`
4. Quelle classe tronque le texte avec ellipsis ? → `truncate`
5. Comment limiter un texte à 3 lignes ? → `line-clamp-3`
6. Quelle shade Tailwind est la plus claire ? → 50 (ex: `blue-50`)
7. Quelle shade est la plus foncée ? → 950 (ex: `blue-950`)
8. Comment rendre un texte semi-transparent ? → `text-black/50` ou `opacity-50`
9. Quelle classe correspond à `font-weight: 600` ? → `font-semibold`
10. Comment espacer les lettres largement ? → `tracking-widest`

**Mini-projet** : Page d'atterrissage avec hero gradient et hiérarchie typographique

---

### 04 — Flexbox & Grid
**Dossier** : `04-flexbox-grid/`
**Topics** :
- Flexbox : `flex`, `flex-row`, `flex-col`, `flex-wrap`
- `justify-*` : `justify-start`, `justify-center`, `justify-between`, `justify-around`, `justify-evenly`
- `items-*` : `items-start`, `items-center`, `items-end`, `items-stretch`
- `gap-*`, `flex-1`, `flex-auto`, `flex-none`, `grow`, `shrink`, `basis-*`
- `self-*` : alignement individuel
- Grid : `grid`, `grid-cols-{n}`, `grid-rows-{n}`, `col-span-*`, `row-span-*`
- `gap-*`, `place-items-*`, `place-content-*`
- Grid auto : `grid-flow-col`, `auto-cols-*`

**QCM (10 questions, ID T04)** :
1. Comment centrer parfaitement un élément avec Flexbox Tailwind ? → `flex items-center justify-center`
2. Quelle classe Tailwind crée une grille de 3 colonnes ? → `grid grid-cols-3`
3. Comment faire qu'un item flex prend tout l'espace disponible ? → `flex-1`
4. Quelle classe répartit l'espace entre les items flex ? → `justify-between`
5. Comment créer un espace de 4 entre les items d'un flex/grid ? → `gap-4`
6. Comment faire s'étendre un item sur 2 colonnes ? → `col-span-2`
7. Quelle classe empêche un item flex de rétrécir ? → `flex-none` ou `shrink-0`
8. Comment créer une navbar avec logo à gauche et liens à droite ? → `flex justify-between items-center`
9. Quelle classe place les items dans une colonne flex ? → `flex-col`
10. Comment définir 12 colonnes comme Bootstrap ? → `grid grid-cols-12`

**Mini-projet** : Clone de grille Bootstrap en Tailwind (navbar + hero + cards grid + footer)

---

### 05 — Responsive & States
**Dossier** : `05-responsive-states/`
**Topics** :
- Breakpoints Tailwind : `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1536px)
- Mobile-first : pas de préfixe = mobile, préfixe = au-dessus
- `sm:`, `md:`, `lg:`, `xl:`, `2xl:` sur n'importe quelle classe
- State variants : `hover:`, `focus:`, `active:`, `disabled:`
- `focus-visible:`, `focus-within:`
- `group` et `group-hover:` : hover sur le parent
- `peer` et `peer-checked:` : styles conditionnels entre siblings
- `first:`, `last:`, `odd:`, `even:`, `nth-*:`
- `aria-*:` variants pour l'accessibilité

**QCM (10 questions, ID T05)** :
1. Comment cacher un élément sur mobile uniquement ? → `block md:hidden` (visible ≥768px, masqué dessous)
2. Quelle classe change le fond au hover ? → `hover:bg-blue-600`
3. Comment appliquer un style uniquement sur tablette (768px-1024px) ? → `md:... lg:...` (override)
4. Que fait la classe `group` sur un conteneur ? → Permet aux enfants d'utiliser `group-hover:` selon le hover du parent
5. Comment changer la couleur d'un texte quand un sibling checkbox est coché ? → `peer` sur le checkbox + `peer-checked:text-blue-500` sur le texte
6. Quelle classe style uniquement le dernier enfant ? → `last:mb-0`
7. Comment créer un ring de focus accessible ? → `focus-visible:ring-2 focus-visible:ring-blue-500`
8. Quelle est la philosophie Mobile First de Tailwind ? → Les classes sans préfixe s'appliquent à tous les écrans, les préfixes (`sm:`) s'ajoutent au-dessus
9. Comment appliquer des styles aux lignes impaires d'un tableau ? → `odd:bg-gray-50`
10. Comment déclencher un style depuis un état ARIA ? → `aria-expanded:rotate-180`

**Mini-projet** : Menu hamburger responsive avec `group` + grille adaptative mobile/desktop

---

### 06 — Dark Mode
**Dossier** : `06-dark-mode/`
**Topics** :
- Mode `dark:` en Tailwind : `media` (système) vs `class` (manuel)
- Configuration `darkMode: 'class'` dans tailwind.config.js
- Toggle JS : `document.documentElement.classList.toggle('dark')`
- Persistance avec `localStorage`
- Couleurs semantiques avec variables CSS + Tailwind
- `dark:bg-*`, `dark:text-*`, `dark:border-*`
- Composants dark-mode-ready
- Outils : `prefers-color-scheme` media, System Detection

**QCM (10 questions, ID T06)** :
1. Quelle valeur active le dark mode manuel (classe) dans Tailwind ? → `darkMode: 'class'` dans tailwind.config.js
2. Comment appliquer un fond sombre en dark mode ? → `dark:bg-gray-900`
3. Comment toggler le dark mode avec JS ? → `document.documentElement.classList.toggle('dark')`
4. Comment détecter la préférence système en JS ? → `window.matchMedia('(prefers-color-scheme: dark)').matches`
5. Quel est l'avantage du mode `class` vs `media` ? → Permet un toggle manuel indépendant du système
6. Comment persister le choix de thème ? → `localStorage.setItem('theme', 'dark')`
7. Comment appliquer un texte blanc uniquement en dark mode ? → `dark:text-white`
8. Que fait `dark:hidden` ? → Cache l'élément en dark mode
9. Comment montrer une icône soleil/lune selon le thème ? → `dark:hidden` sur l'icône soleil + `hidden dark:block` sur la lune
10. Peut-on imbriquer les variantes ? Ex: `dark:hover:bg-*` → Oui, Tailwind supporte les variantes imbriquées

**Mini-projet** : Page complète avec toggle thème clair/sombre persistant

---

### 07 — Configuration & Plugins
**Dossier** : `07-configuration/`
**Topics** :
- `tailwind.config.js` complet : `content`, `theme`, `extend`, `plugins`
- Étendre le thème : couleurs custom, fonts, breakpoints, spacing
- `theme.extend` vs `theme` (écraser ou étendre)
- Plugins officiels : `@tailwindcss/typography`, `@tailwindcss/forms`, `@tailwindcss/aspect-ratio`
- Créer un plugin custom : `plugin(({ addUtilities, addComponents, theme }))`
- `@apply` dans CSS : réutiliser des classes Tailwind dans le CSS custom
- Build et PurgeCSS : `content: ['./src/**/*.html']`
- Tailwind v4 (aperçu) : configuration en CSS, auto-detection

**QCM (10 questions, ID T07)** :
1. Comment ajouter une couleur custom à Tailwind ? → `theme.extend.colors: { brand: '#hex' }`
2. Quelle différence entre `theme.colors` et `theme.extend.colors` ? → `theme.colors` écrase toutes les couleurs, `extend.colors` les ajoute
3. À quoi sert le plugin `@tailwindcss/typography` ? → Classe `.prose` pour styler du contenu HTML riche (articles)
4. Comment utiliser des classes Tailwind dans un fichier CSS ? → `@apply flex items-center;`
5. Comment ajouter un breakpoint `3xl` à 1920px ? → `theme.extend.screens: { '3xl': '1920px' }`
6. Quel tableau `content` dans la config scanne les fichiers HTML ? → `content: ['./src/**/*.html', './src/**/*.js']`
7. Comment créer un plugin utilitaire custom ? → `plugin(({ addUtilities }) => addUtilities({ '.scroll-snap-x': { 'scroll-snap-type': 'x mandatory' } }))`
8. À quoi sert `@tailwindcss/forms` ? → Réinitialise et style tous les éléments de formulaire
9. Comment créer un composant réutilisable avec Tailwind ? → `addComponents` dans un plugin ou `@layer components { .btn { @apply ... } }`
10. Quelle est la grande nouveauté de Tailwind v4 ? → Configuration en CSS natif (pas de tailwind.config.js), auto-detection des fichiers

**Mini-projet** : Tailwind config custom avec palette de marque, breakpoints extra et plugin de composants

---

## Quiz index
- LocalStorage key format : `tailwind-quiz-T01` … `tailwind-quiz-TFINAL`
- `lireResultat(moduleId)` lit `localStorage.getItem('tailwind-quiz-' + moduleId)`

## Projet final
**Dossier** : `projet-final/`
**Titre** : SaaS Dashboard Application
**Description** :
- Sidebar de navigation avec icônes
- Header avec search + avatar + notifications
- Grille de KPI cards
- Tableau de données
- Graphique placeholder (div stylisées)
- Toggle dark mode avec persistance localStorage
- 100% responsive (mobile collapse sidebar)
- Tailwind uniquement (zero CSS custom)

---

## Couleurs & style
- Couleur principale : `#06b6d4` (cyan Tailwind)
- Gradient : `linear-gradient(135deg, #06b6d4, #0891b2)`
- Badge niveau : Intermédiaire (jaune `#fbbf24`)

## Référence croisée
- Prérequis : formation-css
- Alternative : formation-bootstrap (même niveau, paradigme différent)
- Utilisé dans : formation-react, formation-vue (souvent combiné)
