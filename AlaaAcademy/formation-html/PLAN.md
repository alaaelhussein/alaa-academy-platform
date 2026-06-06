# Plan — Formation HTML Fondamentaux

## Infos formation
- **Slug** : `formation-html`
- **Titre** : HTML Fondamentaux
- **Icône** : 🏗️
- **Couleur** : `#e34c26` (orange HTML5)
- **Niveau** : Débutant
- **Durée** : 6h
- **Modules** : 6
- **Exercices** : 10 par module
- **Mini-projet final** : CV Builder interactif

---

## Structure des dossiers à créer

```
formation-html/
├── index.html          ← page d'accueil de la formation
├── shared.css          ← copie/adaptation de formation-js/shared.css
├── shared.js           ← copie/adaptation avec courseSlug = 'formation-html'
├── 01-structure/
│   ├── cours.html
│   ├── exercices.js
│   ├── mini-projet/
│   └── solutions.js
├── 02-semantique/
├── 03-formulaires/
├── 04-multimedia/
├── 05-accessibilite/
├── 06-seo/
├── quiz/
│   ├── index.html      ← liste des QCM (copie pattern formation-js)
│   ├── data.js         ← QUIZ_DATA avec IDs H01…H06 + HFINAL
│   └── quiz.html       ← moteur QCM générique
└── projet-final/
    └── index.html      ← CV Builder interactif
```

---

## Modules

### 01 — Structure & Bases HTML5
**Dossier** : `01-structure/`
**Durée** : 1h
**Topics** :
- Doctype, balise `<html>`, `<head>`, `<body>`
- Encodage UTF-8, `<meta>`, `<title>`, `<link>`
- Balises de texte : `<h1>`–`<h6>`, `<p>`, `<strong>`, `<em>`, `<span>`, `<br>`, `<hr>`
- Listes : `<ul>`, `<ol>`, `<li>`, `<dl>`, `<dt>`, `<dd>`
- Liens : `<a href>`, `target`, `rel`, liens internes/externes/ancres
- Images : `<img>`, `src`, `alt`, `width`, `height`, formats (jpg/png/webp/svg)

**QCM (10 questions, ID H01)** :
1. Quelle balise définit la racine d'un document HTML ? → `<html>`
2. À quoi sert l'attribut `alt` sur `<img>` ? → Texte alternatif si image non chargée + accessibilité
3. Quelle est la bonne structure de base d'un HTML5 ? → `<!DOCTYPE html>` + `<html lang>` + `<head>` + `<body>`
4. Quelle balise crée un lien hypertexte ? → `<a href="">`
5. Comment ouvrir un lien dans un nouvel onglet ? → `target="_blank"`
6. Quelle est la différence entre `<strong>` et `<b>` ? → `<strong>` a une importance sémantique
7. Quelle balise crée une liste non ordonnée ? → `<ul>`
8. Quel attribut spécifie l'encodage de la page ? → `<meta charset="UTF-8">`
9. Comment créer un titre de niveau 2 ? → `<h2>`
10. À quoi sert `rel="noopener noreferrer"` ? → Sécurité lors de `target="_blank"`

**Exercices** : structure une page CV basique, page blog avec titre/articles/liens

**Mini-projet** : Page "À propos" avec photo, texte biographique, listes de compétences et liens sociaux

---

### 02 — Sémantique HTML5
**Dossier** : `02-semantique/`
**Durée** : 1h
**Topics** :
- Éléments sectionnants : `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`
- Contenu : `<figure>`, `<figcaption>`, `<blockquote>`, `<cite>`, `<time>`, `<mark>`, `<details>`, `<summary>`
- Structure de page sémantique complète
- Différence `<div>`/`<span>` vs éléments sémantiques
- Microdata et outline de document

**QCM (10 questions, ID H02)** :
1. Quelle balise représente le contenu principal unique de la page ? → `<main>`
2. Quelle balise est la plus adaptée pour un article de blog ? → `<article>`
3. À quoi sert `<aside>` ? → Contenu tangentiellement lié (sidebar, publicité)
4. Quelle balise englobe une image et sa légende ? → `<figure>`
5. Quelle est la différence entre `<section>` et `<article>` ? → `<article>` est autonome/redistribuable
6. Quelle balise représente la navigation principale ? → `<nav>`
7. Combien de balises `<main>` peut-on avoir par page ? → 1 seule
8. À quoi sert l'attribut `datetime` sur `<time>` ? → Format machine de la date
9. Quelle balise crée un contenu repliable/dépliable nativement ? → `<details>` + `<summary>`
10. Pourquoi préfère-t-on les balises sémantiques aux `<div>` ? → SEO, accessibilité, maintenabilité

**Mini-projet** : Restructurer une page "div soup" en HTML sémantique correct

---

### 03 — Formulaires & Validation
**Dossier** : `03-formulaires/`
**Durée** : 1h
**Topics** :
- `<form>`, `action`, `method` (GET/POST)
- Types d'input : `text`, `email`, `password`, `number`, `date`, `tel`, `url`, `checkbox`, `radio`, `file`, `range`, `color`, `hidden`
- `<label>`, `for`/`id`, `<fieldset>`, `<legend>`
- `<select>`, `<option>`, `<optgroup>`, `<datalist>`, `<textarea>`
- `<button>`, types (`submit`, `reset`, `button`)
- Attributs de validation HTML5 : `required`, `min`, `max`, `minlength`, `maxlength`, `pattern`
- Attributs UX : `placeholder`, `autofocus`, `autocomplete`, `disabled`, `readonly`

**QCM (10 questions, ID H03)** :
1. Quel attribut rend un champ obligatoire ? → `required`
2. Quelle méthode HTTP envoie les données dans l'URL ? → GET
3. Comment associer un label à un input ? → `for` du label = `id` de l'input
4. Quel type d'input valide automatiquement le format email ? → `type="email"`
5. À quoi sert `<fieldset>` ? → Grouper des champs liés dans un formulaire
6. Comment limiter la longueur d'un texte ? → `maxlength`
7. Quelle balise crée une liste de suggestions pour un input ? → `<datalist>`
8. Quelle différence entre `disabled` et `readonly` ? → `disabled` exclut de la soumission
9. Quel attribut définit une regex de validation ? → `pattern`
10. Comment préremplir un input avec une valeur modifiable ? → `value`

**Mini-projet** : Formulaire d'inscription complet avec validation HTML5

---

### 04 — Multimédia & Tableaux
**Dossier** : `04-multimedia/`
**Durée** : 1h
**Topics** :
- `<img>` avancé : `srcset`, `sizes`, `loading="lazy"`, `<picture>`
- `<video>` : `controls`, `autoplay`, `muted`, `loop`, `poster`, `<source>`, formats (mp4/webm)
- `<audio>` : `controls`, `<source>`, formats (mp3/ogg)
- `<iframe>` : YouTube, Google Maps, `loading="lazy"`, sécurité `sandbox`
- `<table>` : `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `colspan`, `rowspan`, `scope`
- Tableaux accessibles : `<caption>`, `headers`

**QCM (10 questions, ID H04)** :
1. À quoi sert l'attribut `srcset` ? → Images responsives selon la résolution/taille écran
2. Quel attribut évite de charger une image hors écran ? → `loading="lazy"`
3. Quelle balise permet de servir différents formats d'image ? → `<picture>`
4. Comment rendre une vidéo muette pour l'autoplay ? → `muted`
5. Quel attribut affiche une image avant chargement d'une vidéo ? → `poster`
6. À quoi sert `colspan` dans un tableau ? → Fusionner des colonnes
7. Quelle balise décrit le contenu d'un tableau pour l'accessibilité ? → `<caption>`
8. Quel attribut sécurise une iframe externe ? → `sandbox`
9. Comment empêcher une iframe d'exécuter des scripts ? → `sandbox` sans valeur ou sans `allow-scripts`
10. Quelle balise regroupe les lignes d'en-tête d'un tableau ? → `<thead>`

**Mini-projet** : Page "Portfolio" avec galerie responsive et tableau de compétences

---

### 05 — Accessibilité (ARIA)
**Dossier** : `05-accessibilite/`
**Durée** : 1h
**Topics** :
- Qu'est-ce que l'accessibilité (a11y) et pourquoi c'est important (WCAG)
- HTML sémantique comme base de l'accessibilité
- Attributs ARIA : `role`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-hidden`, `aria-expanded`, `aria-live`
- Focus et navigation clavier : `tabindex`, `:focus-visible`
- Contenu masqué visuellement mais lisible par screen reader (classe `.sr-only`)
- Contraste de couleurs (ratio WCAG AA : 4.5:1)
- Tests : lecteurs d'écran (NVDA, VoiceOver), axe DevTools

**QCM (10 questions, ID H05)** :
1. Que signifie ARIA ? → Accessible Rich Internet Applications
2. Quel attribut ARIA cache un élément aux technologies d'assistance ? → `aria-hidden="true"`
3. Quel attribut ARIA décrit l'état ouvert/fermé d'un menu ? → `aria-expanded`
4. Quel ratio de contraste minimum WCAG AA requiert pour le texte normal ? → 4.5:1
5. À quoi sert `tabindex="0"` ? → Rend un élément non-interactif focusable au clavier
6. Comment fournir un label accessible à une icône sans texte ? → `aria-label`
7. Quelle classe CSS cache visuellement du texte mais le garde pour les screen readers ? → `.sr-only` (clip pattern)
8. Quel attribut ARIA annonce les changements dynamiques ? → `aria-live`
9. Quelle balise HTML native est la plus accessible pour un bouton cliquable ? → `<button>`
10. À quoi sert `aria-labelledby` ? → Référence l'id d'un élément comme label

**Mini-projet** : Rendre une page existante accessible (audit + corrections)

---

### 06 — SEO & Méta-données
**Dossier** : `06-seo/`
**Durée** : 1h
**Topics** :
- Balises méta essentielles : `<title>`, `description`, `robots`, `canonical`
- Open Graph : `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Twitter Cards : `twitter:card`, `twitter:title`, `twitter:image`
- Données structurées Schema.org (JSON-LD) : Person, Article, BreadcrumbList
- `<link rel>` : `canonical`, `alternate`, `preload`, `preconnect`, `dns-prefetch`
- Performance : Core Web Vitals (LCP, FID/INP, CLS)
- Sitemap XML et robots.txt
- Bonnes pratiques SEO on-page : hiérarchie H1-H6, densité mots-clés, URLs propres

**QCM (10 questions, ID H06)** :
1. Quelle balise méta définit la description affichée dans Google ? → `<meta name="description">`
2. À quoi sert la balise `<link rel="canonical">` ? → Indiquer l'URL préférentielle pour éviter les doublons
3. Quel protocole permet les aperçus enrichis sur Facebook/LinkedIn ? → Open Graph
4. Quel format de données structurées Google recommande ? → JSON-LD
5. Que signifie LCP dans les Core Web Vitals ? → Largest Contentful Paint (chargement)
6. Quel attribut de `<meta name="robots">` empêche l'indexation ? → `noindex`
7. Doit-on avoir plusieurs `<h1>` par page ? → Non, un seul par page recommandé
8. À quoi sert le fichier `robots.txt` ? → Indiquer aux robots quelles pages explorer
9. Quel attribut de lien améliore le chargement des fonts externes ? → `rel="preconnect"`
10. Qu'est-ce que le CLS (Cumulative Layout Shift) ? → Stabilité visuelle — déplacements inattendus de la mise en page

**Mini-projet** : Optimiser le SEO d'une page existante (métas, Schema.org, Open Graph)

---

## Quiz index (quiz/index.html)
- Afficher les cartes QCM H01 à H06 + HFINAL
- LocalStorage key format : `html-quiz-H01`, `html-quiz-H02`, … `html-quiz-HFINAL`
- Seuil de réussite : 80%
- `lireResultat(moduleId)` lit `localStorage.getItem('html-quiz-' + moduleId)`

## Projet final
**Dossier** : `projet-final/`
**Titre** : CV Builder interactif
**Description** : Créer un CV complet en HTML sémantique avec :
- Structure : header (photo, nom, titre), section expérience, formation, compétences, contact
- Formulaire d'édition inline (pas de JS requis — focus sur HTML pur)
- Accessibilité ARIA
- Méta SEO + Open Graph

---

## Couleurs & style
- Couleur principale : `#e34c26` (orange HTML5)
- Couleur secondaire : `#f1662a`
- Gradient : `linear-gradient(135deg, #e34c26, #f1662a)`
- Badge niveau : Débutant (vert `#34d399`)

## Référence croisée
- Suite logique : → formation-css (H02 dans formation-web devient formation-css)
- Niveau requis avant : aucun (première formation du parcours Web)
