# PROMPT — Formation MySQL & SQL

## Objectif
Générer une formation complète **MySQL & SQL** dans `formation-mysql/`,
en suivant exactement la même architecture que `formation-php/`.

---

## Stack technique
- **Langage** : SQL (MySQL 8+), avec connexions depuis PHP (PDO) et Node.js (mysql2)
- **Couleur accent** : `#00758f` (bleu MySQL officiel)
- **Gradient héro** : `linear-gradient(135deg, #00758f 0%, #00b4d8 55%, #48cae4 90%)`
- **Dark glassmorphism** : même système CSS que formation-php (variables CSS partagées)
- **Highlight.js** : version 11.9.0, langage `language-sql` et `language-javascript`

---

## Structure générée

```
formation-mysql/
├── PROMPT.md
├── shared.css              ← Thème MySQL (#00758f)
├── shared.js               ← Identique à formation-php/shared.js
├── index.html              ← Page d'accueil 8 modules
├── quiz/
│   ├── data.js             ← QUIZ_DATA_SQL : 90 questions (8×10 + SQLFINAL×10)
│   ├── index.html          ← Liste des QCM
│   └── quiz.html           ← Moteur de quiz
├── 01-introduction/
│   ├── cours.html
│   ├── exercices.sql
│   ├── solutions.sql
│   └── mini-projet/
│       ├── index.html
│       └── solution.sql
├── 02-select/
├── 03-jointures/
├── 04-agregation/
├── 05-modifications/
├── 06-structure/
├── 07-avance/
├── 08-connexion/
└── projet-final/
    ├── index.html
    └── solution/
        ├── schema.sql       ← Script de création complet
        ├── app.php          ← Application PHP
        └── app.js           ← Version Node.js
```

---

## Modules

| # | Dossier | Titre | Mini-projet |
|---|---------|-------|-------------|
| 01 | `01-introduction/` | Introduction & Types | Schéma Bibliothèque |
| 02 | `02-select/` | SELECT & Filtres | Requêtes Catalogue |
| 03 | `03-jointures/` | Jointures (JOINs) | Rapport Commandes |
| 04 | `04-agregation/` | Agrégation & GROUP BY | Statistiques Ventes |
| 05 | `05-modifications/` | INSERT / UPDATE / DELETE | Gestion Inventaire |
| 06 | `06-structure/` | Structure & Index | Conception Schéma |
| 07 | `07-avance/` | Sous-requêtes, Vues, Procédures | Tableau de Bord |
| 08 | `08-connexion/` | Connexion PHP & Node.js | API Bibliothèque |

---

## Règles de génération

### Fichiers SQL (cours, exercices, solutions)
- Les fichiers `.sql` sont de vrais scripts SQL exécutables dans MySQL
- `exercices.sql` : contient des `-- TODO :` à la place des requêtes
- `solutions.sql` : contient les requêtes complètes avec commentaires `-- Pourquoi : ...`
- Toujours inclure `USE formation_mysql;` en tête des scripts
- Toujours précéder les CREATE TABLE de `DROP TABLE IF EXISTS`
- Données de test insérées avec des `INSERT INTO` réalistes

### cours.html
- Structure identique à formation-php : header sticky + sidebar 220px + main 820px
- Sections avec `<pre><code class="language-sql">` + highlight.js
- Sidebar : sections du cours + mini-projet + QCM + Précédent/Suivant
- Accent couleur : `#00758f` (bleu MySQL) sur les h2 des sections

### Mini-projets
- `index.html` : présentation + schéma SQL + instructions d'exécution
- `solution.sql` : script SQL complet avec commentaires pédagogiques
- Instructions : `mysql -u root -p < solution.sql` ou via XAMPP/phpMyAdmin

### Quiz (data.js)
- Variable : `const QUIZ_DATA_SQL = { SQL01, SQL02, ... SQL08, SQLFINAL }`
- Format : `{ q, choices: [A,B,C,D], answer: 0|1|2|3, expl }`
- Storage key : `'mysql-quiz-result-'`
- Réponses équilibrées (2-3 par position A/B/C/D par module de 10 questions)

### Sécurité & bonnes pratiques
- Toujours montrer les requêtes préparées (protection injection SQL)
- INDEX sur les colonnes souvent filtrées ou jointurées
- FOREIGN KEY avec ON DELETE CASCADE ou RESTRICT selon le contexte
- Transactions pour les opérations multi-tables
- `EXPLAIN` pour analyser les performances

---

## Données de test (schéma fil rouge)

Le fil rouge de toute la formation est une base `formation_mysql` avec ces tables :

```sql
-- Tables principales réutilisées dans tous les modules
CREATE TABLE categories (id, nom, description);
CREATE TABLE produits (id, nom, prix, stock, categorie_id FK, created_at);
CREATE TABLE clients (id, nom, email, ville, created_at);
CREATE TABLE commandes (id, client_id FK, date_commande, statut, total);
CREATE TABLE commande_produits (commande_id FK, produit_id FK, quantite, prix_unitaire);
CREATE TABLE employes (id, nom, poste, salaire, manager_id FK auto-ref, dept_id FK);
CREATE TABLE departements (id, nom, budget);
```
