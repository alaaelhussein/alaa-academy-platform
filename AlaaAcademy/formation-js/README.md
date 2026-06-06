# Formation JavaScript — Du Zéro au Niveau Avancé

## Comment utiliser cette formation

1. Ouvre `index.html` dans Chrome pour accéder au dashboard
2. Suis les modules dans l'ordre **01 → 11**
3. Pour chaque module : lis `cours.md`, fais les `exercices.js`, vérifie avec `solutions.js`
4. Ouvre le `mini-projet/index.html` directement dans Chrome — aucun serveur requis
5. Consulte `ressources/index.html` comme référence pendant et après la formation

---

## Progression

| Module | Thème | Mini-Projet |
|--------|-------|-------------|
| 01 | Les Bases | Calculatrice |
| 02 | Fonctions Avancées | Générateur de couleur |
| 03 | Tableaux & Objets | Todo App |
| 04 | DOM & Browser | App de notes |
| 05 | Asynchrone | Dashboard météo |
| 06 | Modules & Classes | Gestionnaire de contacts |
| 07 | Outils & Environnement | Script Node.js |
| **08** | **Event Loop & JS Approfondi** | Visualiseur Event Loop |
| **09** | **Patterns & Architecture** | Mini Redux |
| **10** | **Tests Unitaires (Vitest)** | Suite de tests complète |
| **11** | **Tooling Moderne (Vite/ESLint)** | Setup projet pro |
| — | **Projet Final** | Dashboard de Veille Marché |

> **Modules 08–11** = niveau avancé pour être prêt à attaquer React/Vue

---

## Prérequis

- Google Chrome (ou Firefox)
- VS Code avec l'extension **Live Server**
- Node.js installé (requis pour les modules 07, 10, 11 et le projet final)

---

## Règles de la formation

- **Lis** le `cours.md` d'abord (max 150 lignes, aller droit au but)
- **Fais** les exercices SANS regarder les solutions
- **Modifie** le mini-projet pour le personnaliser — c'est comme ça qu'on apprend
- **Cumule** : chaque module s'appuie sur le précédent

---

## Projet fil rouge

Le **Dashboard de Veille Marché** (projet final) intègre tous les modules :
- Module 01 : variables & affichage des données
- Module 03 : map/filter/reduce sur les actifs
- Module 04 : interface DOM, localStorage favoris
- Module 05 : fetch CoinGecko async/await
- Module 06 : classes `Actif`, import/export ES6
- Module 08 : Proxy pour la réactivité du store, async generator pagination
- Module 09 : Observer (EventEmitter), Singleton (AppStore), immutabilité
- Module 10 : 25+ tests Vitest dans `utils.test.js`
- Module 11 : Vite bundler, ESLint, Prettier, deploy GitHub Pages

---

## Structure des fichiers

```
formation-js/
├── README.md              ← ce fichier
├── index.html             ← dashboard de navigation (progress tracker)
├── 01-bases/
│   ├── cours.md
│   ├── exercices.js
│   ├── solutions.js
│   └── mini-projet/index.html      ← Calculatrice
├── 02-fonctions/
│   └── mini-projet/index.html      ← Générateur de couleur
├── 03-tableaux-objets/
│   └── mini-projet/index.html      ← Todo App
├── 04-dom/
│   └── mini-projet/index.html      ← App de notes
├── 05-async/
│   └── mini-projet/index.html      ← Dashboard météo
├── 06-modules-classes/
│   └── mini-projet/index.html      ← Gestionnaire de contacts
├── 07-outils/
│   └── mini-projet/rapport.js      ← Script Node.js (npm install && node rapport.js)
├── 08-event-loop/
│   └── mini-projet/index.html      ← Visualiseur Event Loop interactif
├── 09-patterns/
│   └── mini-projet/index.html      ← Mini Redux (Observer + Singleton)
├── 10-tests/
│   └── mini-projet/                ← npm install && npm test
├── 11-tooling/
│   └── mini-projet/setup.md        ← Guide setup projet pro complet
├── ressources/
│   └── index.html                  ← Cheat sheets, JS→React/Vue, roadmap
└── projet-final/                   ← npm install && npm run dev
    └── src/
        ├── main.js / store.js / api.js / ui.js / utils.js
        └── utils.test.js
```
