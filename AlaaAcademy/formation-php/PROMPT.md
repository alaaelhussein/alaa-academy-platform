# Prompt — Formation PHP

> Fichier de référence pour la génération de la formation PHP complète.
> Structure identique à `formation-js/`.

---

## Objectif

Générer une formation PHP complète dans le dossier `formation-php/`
en suivant EXACTEMENT la même structure et le même design que `formation-js/`.

---

## Structure à reproduire

```
formation-php/
├── index.html               ← Page d'accueil (grille des 8 modules)
├── shared.css               ← Même design system que formation-js
├── shared.js                ← Même utilitaires que formation-js
├── quiz/
│   ├── index.html           ← Liste des QCM
│   ├── quiz.html            ← Interface du quiz
│   ├── quiz.js              ← Logique quiz
│   └── data.js              ← QUIZ_DATA_PHP — 8 modules × 10 questions + PHPFINAL
├── 01-bases/
│   ├── cours.html
│   ├── exercices.php
│   ├── solutions.php
│   └── mini-projet/
│       ├── index.html
│       └── solution.php
├── 02-fonctions/            ← même structure
├── 03-tableaux-chaines/
├── 04-formulaires/
├── 05-fichiers-sessions/
├── 06-poo/
├── 07-mysql-pdo/
├── 08-api-rest/
└── projet-final/
    ├── index.html
    └── solution/            ← Blog PHP MVC complet
```

---

## Design System — Variables CSS

```css
--bg: #0a0e1a
--bg-2: #0d1117
--bg-3: #161b22
--glass: rgba(22, 27, 34, 0.70)
--border: rgba(255,255,255,0.08)
--text: #e6edf3
--muted: #8b949e
--faint: #484f58
--yellow: #f0c419
--blue: #79c0ff
--green: #3fb950
--purple: #d2a8ff
--red: #f85149
--orange: #f78166
--php: #8892be        ← couleur accent PHP officielle
--radius: 12px
--blur: blur(20px)
```

Gradient titre PHP : `linear-gradient(135deg, #8892be, #b0b9e8)`

---

## Contenu — 8 Modules PHP

### MODULE 01 — PHP Bases
**cours.html** — Sections :
1. Introduction à PHP (`<?php`, echo, commentaires, balises courtes)
2. Variables & Types (string, int, float, bool, null, gettype, var_dump)
3. Opérateurs (arithmétiques, comparaison `===`, logiques, ternaire, null coalescent `??`)
4. Conditions (if/elseif/else, switch, match — PHP 8)
5. Boucles (for, while, do-while, foreach)
6. Tableau récap + lien mini-projet + lien QCM

**exercices.php** — 5 exercices :
- Ex1 🟢 : Déclarer des variables, les afficher avec var_dump()
- Ex2 🟢 : Fonction `parite($n)` — retourne "pair" ou "impair"
- Ex3 🟢 : Afficher la table de multiplication de $n
- Ex4 🟡 : Fonction `noteLettre($note)` — A/B/C/D/F
- Ex5 🔴 : FizzBuzz 1→100 avec match au lieu de if

**solutions.php** — Chaque exercice commenté ligne par ligne.
Expliquer POURQUOI chaque choix (`===` vs `==`, match vs switch, etc.)

**mini-projet : Calculatrice PHP CLI/Web**
- `index.html` : Cahier des charges, instructions XAMPP / `php -S localhost:8000`
- `solution.php` : Calculatrice via GET `?op=add&a=5&b=3` → JSON
  Operations : +, -, *, /, modulo, puissance — validation + division par zéro

---

### MODULE 02 — Fonctions & Portée
**cours.html** — Sections :
1. Déclaration & appel (function, return, valeurs par défaut)
2. Type hints & return types (PHP 7+) : int, string, ?string, void
3. Portée (global, static, closures avec `use`)
4. Fonctions anonymes & closures
5. Arrow functions (`fn() =>` — PHP 7.4)
6. Fonctions variadiques (`...$args`)
7. Fonctions built-in incontournables

**exercices.php** — 5 exercices :
- Ex1 🟢 : Factorielle récursive
- Ex2 🟢 : Closure avec mémoïsation (static $cache)
- Ex3 🟡 : Transformer un tableau de prix avec array_map + closure
- Ex4 🟡 : Fonction currifiée (currying manuel)
- Ex5 🔴 : Pipeline de transformations (`...$fns`) appliqué à une valeur

**mini-projet : Convertisseur universel**
Températures (°C/°F/K), distances (km/miles/m), poids (kg/lb/g)

---

### MODULE 03 — Tableaux & Chaînes
**cours.html** — Sections :
1. Tableaux indexés ([], array(), push, pop, shift, unshift)
2. Tableaux associatifs (['clé' => valeur])
3. Tableaux multidimensionnels + foreach nested
4. Fonctions array_ : sort/rsort, asort, ksort, array_map/filter/reduce,
   array_merge, array_slice, array_unique, in_array, array_search,
   array_flip, array_combine, array_chunk, array_column
5. Manipulation de chaînes : strlen, strtolower/upper, trim, str_replace,
   substr, strpos, explode, implode, sprintf, str_pad, preg_match, preg_replace

**exercices.php** — 5 exercices :
- Ex1 🟢 : Tableau de prénoms (sort, unique, implode)
- Ex2 🟢 : Tableau associatif de notes → moyenne, min, max
- Ex3 🟡 : array_map + array_filter sur un catalogue de produits
- Ex4 🟡 : Parser une chaîne CSV en tableau associatif
- Ex5 🔴 : Implémenter array_group_by() sans fonction native

**mini-projet : Gestionnaire de contacts** (tableau PHP, pas de BDD)

---

### MODULE 04 — Formulaires & Superglobales
**cours.html** — Sections :
1. Superglobales $_GET, $_POST, $_SERVER, $_REQUEST, $_ENV
2. Validation : isset, empty, filter_var (FILTER_VALIDATE_EMAIL, INT, URL)
3. Sécurisation : htmlspecialchars, strip_tags, trim, intval
4. Protection CSRF (token dans session)
5. Upload de fichiers ($_FILES, move_uploaded_file, validation MIME)
6. ⚠️ Vulnérabilités courantes : XSS, injection via forms

**exercices.php** — 5 exercices :
- Ex1 🟢 : Traiter un formulaire GET (recherche)
- Ex2 🟢 : Valider email + téléphone avec filter_var
- Ex3 🟡 : Formulaire POST avec validation complète
- Ex4 🟡 : Protection XSS : sanitiser une entrée
- Ex5 🔴 : Token CSRF (génération + vérification)

**mini-projet : Formulaire de contact sécurisé**
Validation JS + PHP, protection CSRF, sécurisation des sorties

---

### MODULE 05 — Fichiers, Sessions & Cookies
**cours.html** — Sections :
1. Fichiers : fopen/fclose, fread/fwrite, file_get_contents/put_contents,
   fgets, file(), file_exists, unlink
2. Sessions : session_start, $_SESSION, session_destroy, session_regenerate_id
3. Cookies : setcookie (path, domain, secure, httponly, samesite), $_COOKIE
4. Sécurité : session fixation, session hijacking, flags HttpOnly & Secure

**exercices.php** — 5 exercices :
- Ex1 🟢 : Lire un fichier texte (lignes/mots/caractères)
- Ex2 🟢 : Logger les accès dans un fichier (date + IP)
- Ex3 🟡 : Préférences utilisateur via cookies
- Ex4 🟡 : Panier d'achat avec $_SESSION
- Ex5 🔴 : Authentification simple avec sessions sécurisées

**mini-projet : Système de connexion** (login, dashboard, logout)

---

### MODULE 06 — POO — Classes & Objets
**cours.html** — Sections :
1. Classes, propriétés, méthodes, __construct, $this
2. Modificateurs : public, protected, private + getters/setters
3. Héritage : extends, parent::, override, final
4. Interfaces (implements) et classes abstraites (abstract)
5. Traits (`use`) — réutilisation horizontale
6. Méthodes & propriétés statiques (static::, self::)
7. Magic methods : __toString, __get, __set, __isset, __call
8. Namespaces et autoloading PSR-4

**exercices.php** — 5 exercices :
- Ex1 🟢 : Classe Produit (nom, prix, quantité)
- Ex2 🟢 : Héritage : Vehicule → Voiture, Moto
- Ex3 🟡 : Interface Payable (Carte, Virement, Espèces)
- Ex4 🟡 : Trait Horodatable (createdAt, updatedAt)
- Ex5 🔴 : Mini Collection avec map(), filter(), first(), toArray()

**mini-projet : Système de bibliothèque** (Livre, Auteur, Membre, Emprunt)

---

### MODULE 07 — MySQL & PDO
**cours.html** — Sections :
1. Connexion PDO (DSN, options : ERRMODE_EXCEPTION, FETCH_ASSOC)
2. Requêtes simples : query() vs exec()
3. Requêtes préparées : prepare() + execute() — protection SQLi
4. CRUD : SELECT, INSERT, UPDATE, DELETE
5. Transactions (beginTransaction, commit, rollBack)
6. Relations : JOIN, fetchAll, fetch
7. ⚠️ SQL Injection : démonstration + protection

**exercices.php** — 5 exercices :
- Ex1 🟢 : Connexion PDO + SELECT
- Ex2 🟢 : INSERT avec requête préparée
- Ex3 🟡 : UPDATE + DELETE avec transaction
- Ex4 🟡 : Recherche avec LIKE + paramètres liés
- Ex5 🔴 : Pagination (LIMIT + OFFSET)

**mini-projet : CRUD Produits** (list, add, edit, delete — PDO complet)

---

### MODULE 08 — API REST & JSON
**cours.html** — Sections :
1. Rappels REST (ressources, méthodes HTTP, codes de statut)
2. Headers PHP : header(), http_response_code()
3. json_encode / json_decode
4. Lire le corps de la requête (php://input)
5. Routing manuel (parse_url, $_SERVER['REQUEST_METHOD'])
6. CORS : Access-Control-Allow-Origin, preflight OPTIONS
7. Authentification API : Bearer token
8. Gestion d'erreurs propre (try/catch + JSON error response)

**exercices.php** — 5 exercices :
- Ex1 🟢 : Endpoint GET /api/products → JSON
- Ex2 🟢 : Endpoint POST /api/products
- Ex3 🟡 : Router simple CRUD /api/users
- Ex4 🟡 : Middleware d'auth Bearer token
- Ex5 🔴 : API complète /api/tasks GET/POST/PUT/DELETE

**mini-projet : API REST de tâches** (stockage JSON fichier, sans BDD)

---

## Projet Final — Blog PHP MVC

```
solution/
├── Models/
│   ├── User.php
│   ├── Post.php
│   └── Comment.php
├── Views/
│   ├── layout.php
│   ├── home.php
│   ├── post.php
│   ├── login.php
│   └── admin.php
├── Controllers/
│   ├── AuthController.php
│   └── PostController.php
└── public/
    ├── index.php    ← front controller
    └── style.css
```

Fonctionnalités : auth sessions, CRUD articles (admin), commentaires,
pagination, protection CSRF, PDO avec requêtes préparées.

---

## QCM — Structure data.js

```javascript
const QUIZ_DATA_PHP = {
  'P01': { titre: 'PHP Bases',    emoji: '🐘', couleur: '#8892be', questions: [...] },
  'P02': { titre: 'Fonctions',    emoji: '⚙️',  couleur: '#3fb950', questions: [...] },
  'P03': { titre: 'Tableaux',     emoji: '📦',  couleur: '#f0c419', questions: [...] },
  'P04': { titre: 'Formulaires',  emoji: '📝',  couleur: '#79c0ff', questions: [...] },
  'P05': { titre: 'Sessions',     emoji: '🔑',  couleur: '#f78166', questions: [...] },
  'P06': { titre: 'POO',          emoji: '🏗️',  couleur: '#d2a8ff', questions: [...] },
  'P07': { titre: 'MySQL/PDO',    emoji: '🗄️',  couleur: '#00758f', questions: [...] },
  'P08': { titre: 'API REST',     emoji: '🔗',  couleur: '#f85149', questions: [...] },
  'PHPFINAL': { titre: 'QCM Final', emoji: '🏆', couleur: '#8892be', questions: [...] },
};
// Chaque question = { q, choices: [A,B,C,D], answer: 0|1|2|3, expl }
// Répartition answer : équilibrée 0/1/2/3, jamais toujours B
```

---

## Règles importantes

1. Tous les cours.html en **français**, pédagogie progressive
2. Code PHP dans `<pre><code class="language-php">` avec Highlight.js
3. `exercices.php` : commentaires `/* TODO */` pour guider l'étudiant
4. `solutions.php` : chaque ligne importante commentée avec le POURQUOI
5. Modules 01-06 : pas de BDD, tableaux PHP en dur
6. Modules 07-08 : SQL de création de table fourni en commentaire
7. Mentionner XAMPP / `php -S localhost:8000` dans chaque mini-projet
8. CSP dans chaque HTML identique à formation-js
9. Mêmes classes CSS (`.card`, `.btn-yellow`, `.reveal`, `.tip`, `.warn`, `.badge`)
10. Navigation : lien retour index, lien suivant module, lien QCM
11. `index.html` : grille identique à formation-js, couleur accent `#8892be`
