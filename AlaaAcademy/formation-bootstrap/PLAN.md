# Plan — Formation Bootstrap 5

## Infos formation
- **Slug** : `formation-bootstrap`
- **Titre** : Bootstrap 5
- **Icône** : 🅱️
- **Couleur** : `#7952b3` (violet Bootstrap)
- **Niveau** : Débutant → Intermédiaire
- **Durée** : 6h
- **Modules** : 6
- **Exercices** : 10 par module
- **Mini-projet final** : Landing page e-commerce responsive

---

## Structure des dossiers

```
formation-bootstrap/
├── index.html
├── shared.css
├── shared.js           ← courseSlug = 'formation-bootstrap'
├── 01-introduction/
├── 02-grid/
├── 03-composants/
├── 04-formulaires/
├── 05-composants-avances/
├── 06-personnalisation/
├── quiz/
│   ├── index.html
│   ├── data.js         ← QUIZ_DATA IDs B01…B06 + BFINAL
│   └── quiz.html
└── projet-final/
```

---

## Modules

### 01 — Introduction & Mise en place
**Dossier** : `01-introduction/`
**Topics** :
- Qu'est-ce que Bootstrap 5 ? Historique (v3/v4/v5), différences v5 vs v4
- Installation : CDN vs npm, fichiers CSS/JS
- Fichier HTML minimal Bootstrap 5
- Mobile-first par défaut
- Classes utilitaires de base : `d-flex`, `d-grid`, `d-none`, `m-*`, `p-*`
- Breakpoints Bootstrap : xs (<576px), sm (≥576px), md (≥768px), lg (≥992px), xl (≥1200px), xxl (≥1400px)
- Système de conteneurs : `.container`, `.container-fluid`, `.container-{breakpoint}`
- Reset/Reboot Bootstrap

**QCM (10 questions, ID B01)** :
1. Quelle est la principale nouveauté de Bootstrap 5 vs 4 ? → Suppression de jQuery
2. Comment inclure Bootstrap 5 via CDN ? → `<link>` CSS dans `<head>` + `<script>` JS avant `</body>`
3. Quelle classe crée un conteneur à largeur maximale centrée ? → `.container`
4. Quelle classe occupe toute la largeur disponible ? → `.container-fluid`
5. Quel breakpoint Bootstrap cible les écrans ≥ 768px ? → `md`
6. Comment afficher un élément uniquement en desktop (≥992px) ? → `d-none d-lg-block`
7. Quelle est la classe pour masquer un élément ? → `d-none`
8. Bootstrap 5 a-t-il encore besoin de jQuery ? → Non, supprimé en v5
9. Quelle classe ajoute une marge de 3 unités tout autour ? → `m-3`
10. Comment ajouter un padding horizontal de 4 unités ? → `px-4`

**Mini-projet** : Page "Hello Bootstrap" avec navbar, hero section et footer

---

### 02 — Système de Grille
**Dossier** : `02-grid/`
**Topics** :
- Principe : `.container` > `.row` > `.col-*`
- Colonnes : `col`, `col-{n}`, `col-{bp}-{n}` (12 colonnes)
- Offset : `offset-{n}`, `offset-{bp}-{n}`
- `order-{n}` pour réordonner
- Gutters : `g-*`, `gx-*`, `gy-*`
- `.row-cols-*` pour les grilles de cartes uniformes
- Nesting de grilles
- CSS Grid option de Bootstrap : `display:grid` mode

**QCM (10 questions, ID B02)** :
1. Combien de colonnes contient la grille Bootstrap par défaut ? → 12
2. Comment créer 3 colonnes égales ? → `.col-4` ou `.col` (x3)
3. Que fait `col-md-6 col-lg-4` ? → 6/12 à partir de md, 4/12 à partir de lg
4. Comment décaler une colonne de 3 ? → `.offset-3`
5. Quelle classe contrôle l'espacement entre colonnes ? → `g-*` (gutter)
6. Comment créer une grille de 4 cartes par ligne ? → `.row-cols-4`
7. Faut-il toujours `<div class="container">` avant `.row` ? → Oui (ou container-fluid)
8. Comment inverser l'ordre de 2 colonnes sur mobile ? → `order-1 order-md-2` (et vice versa)
9. Quelle classe supprime les gouttières entre colonnes ? → `g-0`
10. Les colonnes sans taille (`col`) se répartissent-elles équitablement ? → Oui, largeur égale automatique

**Mini-projet** : Page responsive avec layout à 3 colonnes sur desktop, 1 sur mobile

---

### 03 — Composants Essentiels
**Dossier** : `03-composants/`
**Topics** :
- `navbar` : `.navbar`, `.navbar-brand`, `.navbar-toggler`, `.navbar-collapse`, `.nav-link`, sticky/fixed
- `card` : `.card`, `.card-body`, `.card-title`, `.card-text`, `.card-img-top`, `.card-footer`
- `badge` : `.badge`, couleurs
- `btn` : variantes, tailles, état `disabled`, groupes
- `alert` : `.alert`, `.alert-dismissible`, couleurs
- `list-group`, `breadcrumb`, `pagination`
- `table` : `.table`, `.table-striped`, `.table-hover`, `.table-responsive`
- `progress` : `.progress-bar`, striped, animated

**QCM (10 questions, ID B03)** :
1. Quelle classe Bootstrap crée un bouton primaire ? → `.btn-primary` (+ `.btn`)
2. Comment rendre une navbar collante en haut ? → `.sticky-top`
3. Quelle classe crée une barre de navigation qui s'effondre sur mobile ? → `.navbar-collapse` + `.navbar-toggler`
4. Comment créer un badge rouge ? → `.badge .bg-danger`
5. Quelle classe crée un tableau avec lignes alternées ? → `.table-striped`
6. Comment rendre un tableau scrollable horizontalement sur mobile ? → `.table-responsive`
7. Quelle classe crée une alerte fermable ? → `.alert-dismissible` + bouton `.btn-close`
8. Comment faire une card avec image en haut ? → `.card-img-top` sur `<img>` avant `.card-body`
9. Quelle classe Bootstrap crée un lien de navigation ? → `.nav-link`
10. Comment créer un bouton de grande taille ? → `.btn-lg`

**Mini-projet** : Page de blog avec navbar, grille de cartes articles et pagination

---

### 04 — Formulaires Bootstrap
**Dossier** : `04-formulaires/`
**Topics** :
- `.form-control`, `.form-label`, `.form-text`
- `.form-check`, `.form-check-input` (checkbox/radio)
- `.form-select`, `.form-range`
- Validation Bootstrap : `.was-validated`, `.is-valid`, `.is-invalid`, `.valid-feedback`, `.invalid-feedback`
- Input groups : `.input-group`, `.input-group-text`
- Floating labels : `.form-floating`
- Layout formulaires : colonnes, grille
- `.form-switch` pour les toggles

**QCM (10 questions, ID B04)** :
1. Quelle classe Bootstrap applique le style d'un champ texte ? → `.form-control`
2. Comment créer un input avec un icône/texte collé ? → `.input-group` + `.input-group-text`
3. Quelle classe affiche un message d'erreur si le champ est invalide ? → `.invalid-feedback`
4. Comment déclencher la validation visuelle Bootstrap ? → Ajouter `.was-validated` sur le `<form>`
5. Quelle classe crée un label flottant animé ? → `.form-floating`
6. Comment créer un toggle (interrupteur) ? → `.form-check.form-switch` + `type="checkbox"`
7. Quelle classe style un `<select>` ? → `.form-select`
8. Comment créer un range slider stylisé ? → `type="range" class="form-range"`
9. Quelle classe ajoute un texte d'aide sous un champ ? → `.form-text`
10. Comment aligner checkbox et label ? → `.form-check` + `.form-check-input` + `.form-check-label`

**Mini-projet** : Formulaire d'inscription multi-étapes avec validation

---

### 05 — Composants Avancés (JS)
**Dossier** : `05-composants-avances/`
**Topics** :
- `modal` : `.modal`, `.modal-dialog`, `data-bs-toggle="modal"`, tailles, backdrop
- `dropdown` : `.dropdown`, `data-bs-toggle="dropdown"`, items, dividers
- `collapse` : `data-bs-toggle="collapse"`, accordion
- `carousel` : `.carousel`, `data-bs-ride`, indicators, controls, autoplay
- `toast` : `.toast`, `data-bs-autohide`, stack
- `tooltip` et `popover` : `data-bs-toggle`, placement, contenu HTML
- `offcanvas` : drawer latéral
- API JavaScript Bootstrap : `const modal = new bootstrap.Modal(el)`

**QCM (10 questions, ID B05)** :
1. Comment ouvrir une modal Bootstrap depuis un bouton ? → `data-bs-toggle="modal" data-bs-target="#monModal"`
2. Quelle classe crée un accordion Bootstrap ? → `.accordion` + `.accordion-item` + `.accordion-collapse`
3. Comment empêcher la fermeture d'une modal en cliquant dehors ? → `data-bs-backdrop="static"`
4. Quelle API JS ouvre une modal programmatiquement ? → `new bootstrap.Modal(el).show()`
5. Comment créer un dropdown avec Bootstrap ? → `data-bs-toggle="dropdown"` + `.dropdown-menu`
6. Quelle classe crée un panneau latéral glissant ? → `.offcanvas`
7. Comment afficher un tooltip Bootstrap ? → `data-bs-toggle="tooltip"` + init JS `bootstrap.Tooltip`
8. Quelle classe crée une notification temporaire (toast) ? → `.toast` + `new bootstrap.Toast(el).show()`
9. Comment créer un carousel avec lecture automatique ? → `data-bs-ride="carousel"`
10. Quelle classe crée un accordéon qui ferme les autres items ? → `data-bs-parent="#accordion"`

**Mini-projet** : Page "FAQ" avec accordion + modal de confirmation + toast de succès

---

### 06 — Personnalisation & Thèmes
**Dossier** : `06-personnalisation/`
**Topics** :
- Variables CSS Bootstrap (custom properties)
- Surcharger les variables Bootstrap : `:root { --bs-primary: #... }`
- Sass Bootstrap : installation, personnalisation des variables Sass avant import
- Utilities API : créer/étendre des classes utilitaires
- `data-bs-theme="dark"` : thème sombre natif Bootstrap 5.3
- `rtl` : support droite-à-gauche
- Créer un thème Bootstrap complet
- Purge CSS en production (avec Vite/Webpack)

**QCM (10 questions, ID B06)** :
1. Comment changer la couleur primaire Bootstrap via CSS custom properties ? → `:root { --bs-primary: #hex; --bs-primary-rgb: r,g,b; }`
2. Comment activer le thème sombre Bootstrap 5.3 ? → `data-bs-theme="dark"` sur `<html>` ou un conteneur
3. À quoi sert l'Utilities API Bootstrap ? → Générer des classes utilitaires custom depuis Sass
4. Pourquoi utiliser Sass pour personnaliser Bootstrap ? → Pour surcharger les variables avant la compilation
5. Comment réduire la taille du CSS Bootstrap en production ? → PurgeCSS / Tree-shaking avec Vite
6. Quelle méthode est recommandée pour surcharger Bootstrap : redéfinir après ou variables avant ? → Variables CSS (`--bs-*`) ou variables Sass avant l'import
7. Comment créer une variante de bouton personnalisée ? → Ajouter dans l'Utilities API ou étendre `.btn`
8. Bootstrap 5 supporte-t-il le RTL nativement ? → Oui, fichiers CSS séparés `bootstrap.rtl.css`
9. Comment limiter le thème sombre à une section ? → `data-bs-theme="dark"` sur le conteneur parent
10. Quelle variable Sass Bootstrap contrôle la couleur de fond ? → `$body-bg`

**Mini-projet** : Thème Bootstrap custom (couleurs, typographie, composants) + build Sass

---

## Quiz index
- LocalStorage key format : `bootstrap-quiz-B01` … `bootstrap-quiz-BFINAL`
- `lireResultat(moduleId)` lit `localStorage.getItem('bootstrap-quiz-' + moduleId)`

## Projet final
**Dossier** : `projet-final/`
**Titre** : Landing page e-commerce responsive
**Description** :
- Navbar sticky avec hamburger mobile
- Hero section avec CTA
- Grille de produits (`.row-cols-*`)
- Section testimonials avec carousel
- Modal de détail produit
- Formulaire de contact avec validation
- Footer multi-colonnes
- Thème clair/sombre

---

## Couleurs & style
- Couleur principale : `#7952b3` (violet Bootstrap)
- Gradient : `linear-gradient(135deg, #7952b3, #9a6dd7)`
- Badge niveau : Intermédiaire (jaune `#fbbf24`)

## Référence croisée
- Prérequis : formation-css
- Alternative : formation-tailwind (même niveau, paradigme différent)
