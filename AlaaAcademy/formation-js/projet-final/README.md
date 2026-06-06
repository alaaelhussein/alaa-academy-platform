# Projet Final — Dashboard de Veille Marché

## Lancer le projet

```bash
cd projet-final
npm install
npm run dev       # http://localhost:3000
```

> Ce projet nécessite Node.js. Il utilise Vite comme bundler.

---

## Ce que ce projet démontre — tous les modules

| Module | Concept | Où |
|--------|---------|-----|
| 01 | `const`, `let`, conditions | partout |
| 02 | Arrow functions, callbacks | `store.js`, `api.js` |
| 03 | `map()`, `filter()`, `reduce()` | `ui.js`, `utils.js` |
| 04 | DOM, `addEventListener`, `localStorage` | `main.js`, `store.js` |
| 05 | `fetch()`, `async/await`, `try/catch` | `api.js`, `main.js` |
| 06 | `class Actif`, `class AppStore`, `import/export` | `actif.js`, `store.js` |
| 07 | `console.log`, npm scripts | `package.json` |
| **08** | **Proxy** pour réactivité, **generator** `fetchActifsPages()` | `store.js`, `api.js`, `actif.js` |
| **09** | **Observer** (EventEmitter), **Singleton** (AppStore), **Immutabilité** | `store.js` |
| **10** | **Tests Vitest** complets → `npm test` | `src/utils.test.js` |
| **11** | **Vite**, **ESLint**, **Prettier**, deploy GitHub Pages | config files |

---

## Structure

```
projet-final/
├── index.html           ← entry point HTML (Vite)
├── package.json         ← dépendances + scripts npm
├── vite.config.js       ← config Vite
├── vitest.config.js     ← config tests
├── eslint.config.js     ← règles ESLint
├── .prettierrc          ← formatage
├── .gitignore
└── src/
    ├── main.js          ← orchestration + événements DOM
    ├── store.js         ← Singleton + Observer + Proxy (état global)
    ├── actif.js         ← classe Actif + generator sparkline
    ├── api.js           ← fetch CoinGecko + async generator pagination
    ├── ui.js            ← rendu DOM (renderGrid, renderStats, sparkline)
    ├── utils.js         ← fonctions pures (formatPrix, filtrer, trier...)
    └── utils.test.js    ← 25+ tests Vitest
```

---

## Scripts disponibles

```bash
npm run dev       # serveur de développement
npm run build     # build de production → dist/
npm test          # lance tous les tests
npm run lint      # analyse ESLint
npm run format    # formate avec Prettier
npm run deploy    # déploie sur GitHub Pages
```

---

## API utilisée

CoinGecko — gratuite, sans clé d'API.
Limite : ~10-30 requêtes/minute. Si tu vois une erreur 429, attends 30 secondes.
