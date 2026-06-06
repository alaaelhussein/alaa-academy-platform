// R11 — Performance React — Exercices

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('React.memo') && !code.includes('memo(')) return '❌ Envelopper le composant dans React.memo';
    if (!code.includes('useCallback') && !code.includes('useMemo')) return '❌ Utiliser useCallback ou useMemo pour stabiliser les props';
    return '✅ Optimisation React.memo + useCallback/useMemo correcte !';
  },
  2(code) {
    if (!code.includes('useMemo')) return '❌ Utiliser useMemo pour mémoïser le calcul coûteux';
    if (!code.match(/useMemo\s*\(\s*\(\s*\)\s*=>/)) return '❌ Syntaxe useMemo(() => calcul, [deps])';
    return '✅ useMemo pour calcul coûteux correct !';
  },
  3(code) {
    if (!code.includes('lazy') || !code.includes('Suspense')) return '❌ Utiliser React.lazy() + Suspense pour le code splitting';
    if (!code.includes('import(')) return '❌ lazy() prend une fonction qui retourne import()';
    return '✅ Code splitting avec lazy + Suspense correct !';
  },
  4(code) {
    if (!code.includes('IntersectionObserver') && !code.match(/loading\s*=\s*["']lazy["']/)) return '❌ Utiliser IntersectionObserver ou loading="lazy" pour le lazy loading';
    return '✅ Lazy loading d\'images correct !';
  },
  5(code) {
    if (!code.includes('React.Profiler') && !code.includes('<Profiler')) return '❌ Utiliser <Profiler> ou React.Profiler pour mesurer';
    if (!code.includes('onRender')) return '❌ Passer une fonction onRender au Profiler';
    return '✅ React.Profiler correctement utilisé !';
  },
  6(code) {
    if (!code.match(/style\s*=\s*\{[^}]*\}/) && !code.includes('className')) return '❌ Démontrer la différence entre styles inline instables et stables';
    if (!code.match(/const\s+\w+Style|style\s*=\s*\{\s*\.\.\./)) return '❌ Stabiliser les styles en les définissant hors du render ou via useMemo';
    return '✅ Optimisation des styles inline correcte !';
  },
  7(code) {
    if (!code.includes('key=') || code.match(/key=\{[^}]*index[^}]*\}/)) return '❌ Utiliser des clés stables (id, slug...) — pas l\'index du tableau';
    if (!code.match(/\.map\s*\(/)) return '❌ Démontrer le rendu de liste avec clés stables';
    return '✅ Clés stables dans les listes correctes !';
  },
  8(code) {
    if (!code.match(/slice\s*\(|\.slice|maxHeight|overflow.*auto|scroll/)) return '❌ Implémenter une forme de virtualisation ou pagination pour les grandes listes';
    return '✅ Optimisation de liste (virtualisation/pagination) correcte !';
  },
  9(code) {
    if (!code.includes('useCallback') || !code.includes('useMemo')) return '❌ Utiliser useCallback ET useMemo ensemble';
    if (!code.includes('React.memo') && !code.includes('memo(')) return '❌ Combiner avec React.memo sur les composants enfants';
    return '✅ Combinaison optimisations correcte !';
  },
  10(code) {
    if (!code.includes('React.memo') && !code.includes('memo(')) return '❌ Utiliser React.memo';
    if (!code.includes('useMemo')) return '❌ Utiliser useMemo';
    if (!code.includes('useCallback')) return '❌ Utiliser useCallback';
    if (!code.includes('lazy') && !code.includes('Suspense')) return '❌ Utiliser lazy/Suspense pour le code splitting';
    return '✅ Application complète avec toutes les optimisations !';
  },
};

const solutions = {
  1:`// React.memo + useCallback pour éviter les re-renders
import { useState, useCallback, memo } from 'react';

// Sans memo, BoutonAction se re-render à chaque changement de count
const BoutonAction = memo(function BoutonAction({ onAction, label }) {
  console.log('BoutonAction rendu :', label); // ne s'affiche plus inutilement
  return (
    <button onClick={onAction} style={{ margin: '0.25rem', padding: '0.5rem 1rem' }}>
      {label}
    </button>
  );
});

function Parent() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // Sans useCallback, nouvelle référence à chaque render → BoutonAction se re-rend
  const handleIncrement = useCallback(() => setCount(c => c + 1), []);
  const handleReset     = useCallback(() => setCount(0), []);

  return (
    <div>
      <p>Count : {count} | Other : {other}</p>
      <BoutonAction onAction={handleIncrement} label="Incrémenter" />
      <BoutonAction onAction={handleReset}     label="Reset" />
      <button onClick={() => setOther(o => o + 1)}>
        Changer other (BoutonAction ne se re-rend pas)
      </button>
    </div>
  );
}`,

  2:`// useMemo pour calcul coûteux
import { useState, useMemo } from 'react';

function nthFibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

function FibCalculateur() {
  const [n, setN] = useState(30);
  const [other, setOther] = useState(0); // état qui ne doit pas redéclencher le calcul

  // Sans useMemo : recalculé à chaque render (même si seul 'other' change)
  const resultat = useMemo(() => {
    console.log('Calcul Fibonacci...');
    return nthFibonacci(n);
  }, [n]); // recalcule seulement si n change

  return (
    <div>
      <label>
        N : <input type="range" min="0" max="45" value={n} onChange={e => setN(+e.target.value)} />
        {n}
      </label>
      <p>Fibonacci({n}) = <strong>{resultat}</strong></p>
      <button onClick={() => setOther(o => o + 1)}>
        Re-render sans recalcul ({other})
      </button>
    </div>
  );
}`,

  3:`// Code splitting avec React.lazy + Suspense
import { lazy, Suspense, useState } from 'react';

// Chargement à la demande — le bundle de Dashboard n'est chargé
// que quand l'utilisateur navigue vers cette page
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings  = lazy(() => import('./pages/Settings'));
const Charts    = lazy(() => import('./components/Charts'));

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
      <div style={{ width: '32px', height: '32px', border: '3px solid rgba(97,218,251,0.2)', borderTopColor: '#61dafb', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  );
}

function App() {
  const [page, setPage] = useState('home');
  return (
    <div>
      <nav>
        <button onClick={() => setPage('home')}>Accueil</button>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('settings')}>Paramètres</button>
      </nav>
      <Suspense fallback={<LoadingSpinner />}>
        {page === 'dashboard' && <Dashboard />}
        {page === 'settings'  && <Settings />}
        {page === 'home'      && <p>Bienvenue !</p>}
      </Suspense>
    </div>
  );
}`,

  4:`// Lazy loading d'images avec IntersectionObserver
import { useState, useEffect, useRef, memo } from 'react';

const LazyImage = memo(function LazyImage({ src, alt, width, height }) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ width, height, background: inView ? 'none' : '#161b22', borderRadius: '8px', overflow: 'hidden' }}>
      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}
        />
      )}
    </div>
  );
});`,

  5:`// React.Profiler pour mesurer les performances
import { Profiler, useState, memo } from 'react';

const renderLog = [];

function onRenderCallback(id, phase, actualDuration, baseDuration, startTime, commitTime) {
  const entry = { id, phase, actual: actualDuration.toFixed(2), base: baseDuration.toFixed(2) };
  renderLog.push(entry);
  console.log(\`Profiler [\${id}] \${phase}: \${actualDuration.toFixed(2)}ms (base: \${baseDuration.toFixed(2)}ms)\`);
}

const LourdeComposant = memo(function LourdeComposant({ items }) {
  // Simule un calcul
  const total = items.reduce((acc, i) => acc + i, 0);
  return <p>Total : {total} ({items.length} items)</p>;
});

function App() {
  const [tick, setTick] = useState(0);
  const items = Array.from({ length: 100 }, (_, i) => i);

  return (
    <div>
      <Profiler id="ListeComposant" onRender={onRenderCallback}>
        <LourdeComposant items={items} />
      </Profiler>
      <button onClick={() => setTick(t => t + 1)}>
        Re-render #{tick} (ouvrir la console)
      </button>
    </div>
  );
}`,

  6:`// Éviter les styles inline instables
import { useState, useMemo, memo } from 'react';

// ❌ Instable — nouvel objet {} à chaque render du parent
function ParentInstable() {
  const [count, setCount] = useState(0);
  return (
    <div>
      {/* Même si EnfantMemo est mémoïsé, il se re-rend car style est un nouvel objet */}
      <EnfantMemo style={{ color: 'red', padding: '1rem' }} label="Instable" />
      <button onClick={() => setCount(c => c + 1)}>tick {count}</button>
    </div>
  );
}

// ✅ Stable — style défini une seule fois hors du composant
const STABLE_STYLE = { color: 'red', padding: '1rem' };

function ParentStable() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <EnfantMemo style={STABLE_STYLE} label="Stable" />
      <button onClick={() => setCount(c => c + 1)}>tick {count}</button>
    </div>
  );
}

// ✅ Ou avec useMemo si le style dépend du state
function ParentDynamique({ couleur }) {
  const style = useMemo(() => ({ color: couleur, padding: '1rem' }), [couleur]);
  return <EnfantMemo style={style} label="Dynamique mémoïsé" />;
}

const EnfantMemo = memo(function Enfant({ style, label }) {
  console.log('Enfant rendu :', label);
  return <p style={style}>{label}</p>;
});`,

  7:`// Clés stables dans les listes
import { useState, memo } from 'react';

// ❌ Mauvais — clé = index (problèmes avec ajout/suppression/tri)
function ListeIndex({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item.nom}</li> // React peut réutiliser le mauvais DOM
      ))}
    </ul>
  );
}

// ✅ Bon — clé = identifiant unique stable
const ItemMemo = memo(function Item({ item, onDelete }) {
  console.log('Item rendu :', item.nom);
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem' }}>
      <span>{item.nom}</span>
      <button onClick={() => onDelete(item.id)} style={{ fontSize: '0.75rem' }}>×</button>
    </li>
  );
});

function ListeStable() {
  const [items, setItems] = useState([
    { id: 'react', nom: 'React' },
    { id: 'vue',   nom: 'Vue' },
    { id: 'svelte', nom: 'Svelte' },
  ]);

  function supprimer(id) { setItems(prev => prev.filter(i => i.id !== id)); }
  function ajouter() {
    const id = Date.now().toString();
    setItems(prev => [...prev, { id, nom: 'Item ' + id.slice(-4) }]);
  }

  return (
    <div>
      <ul>{items.map(item => <ItemMemo key={item.id} item={item} onDelete={supprimer} />)}</ul>
      <button onClick={ajouter}>Ajouter</button>
    </div>
  );
}`,

  8:`// Virtualisation manuelle d'une grande liste
import { useState, useMemo, useRef, useCallback } from 'react';

const ITEM_HEIGHT = 48;
const VISIBLE_COUNT = 10;
const OVERSCAN = 3;

function VirtualList({ items }) {
  const [scrollTop, setScrollTop] = useState(0);

  const { startIndex, visibleItems } = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN);
    const end = Math.min(items.length, start + VISIBLE_COUNT + OVERSCAN * 2);
    return { startIndex: start, visibleItems: items.slice(start, end) };
  }, [items, scrollTop]);

  const handleScroll = useCallback((e) => setScrollTop(e.target.scrollTop), []);

  return (
    <div
      onScroll={handleScroll}
      style={{ height: VISIBLE_COUNT * ITEM_HEIGHT + 'px', overflowY: 'auto', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
    >
      <div style={{ height: items.length * ITEM_HEIGHT + 'px', position: 'relative' }}>
        {visibleItems.map((item, i) => (
          <div
            key={item.id}
            style={{ position: 'absolute', top: (startIndex + i) * ITEM_HEIGHT + 'px', height: ITEM_HEIGHT + 'px', width: '100%', display: 'flex', alignItems: 'center', padding: '0 1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
          >
            #{item.id.toString().padStart(4, '0')} — {item.nom}
          </div>
        ))}
      </div>
    </div>
  );
}

// Usage
const BIG_LIST = Array.from({ length: 10000 }, (_, i) => ({ id: i, nom: 'Élément ' + i }));
function App() { return <VirtualList items={BIG_LIST} />; }`,

  9:`// Combinaison complète des optimisations
import { useState, useMemo, useCallback, memo, useReducer } from 'react';

// 1. Reducer pour le state complexe
function reducer(state, action) {
  switch (action.type) {
    case 'setQuery':  return { ...state, query: action.payload };
    case 'setFilter': return { ...state, filter: action.payload };
    case 'delete':    return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    default: return state;
  }
}

// 2. Composant enfant mémoïsé
const ItemRow = memo(function ItemRow({ item, onDelete }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem' }}>
      <span>{item.nom}</span>
      <span style={{ color: '#8b949e', fontSize: '0.8rem' }}>{item.cat}</span>
      <button onClick={() => onDelete(item.id)}>×</button>
    </div>
  );
});

function OptimizedList() {
  const INIT = {
    query: '', filter: 'tous',
    items: Array.from({ length: 200 }, (_, i) => ({ id: i, nom: 'Item ' + i, cat: i % 2 === 0 ? 'A' : 'B' }))
  };
  const [state, dispatch] = useReducer(reducer, INIT);

  // 3. useMemo pour le filtrage
  const filtered = useMemo(() => {
    let r = state.items;
    if (state.filter !== 'tous') r = r.filter(i => i.cat === state.filter);
    if (state.query) r = r.filter(i => i.nom.toLowerCase().includes(state.query));
    return r.slice(0, 50);
  }, [state.items, state.query, state.filter]);

  // 4. useCallback pour les handlers
  const handleDelete = useCallback((id) => dispatch({ type: 'delete', payload: id }), []);
  const handleQuery  = useCallback((e) => dispatch({ type: 'setQuery', payload: e.target.value }), []);

  return (
    <div>
      <input value={state.query} onChange={handleQuery} placeholder="Rechercher..." />
      <select onChange={e => dispatch({ type: 'setFilter', payload: e.target.value })}>
        <option value="tous">Tous</option>
        <option value="A">Catégorie A</option>
        <option value="B">Catégorie B</option>
      </select>
      <p>{filtered.length} résultats</p>
      {filtered.map(item => <ItemRow key={item.id} item={item} onDelete={handleDelete} />)}
    </div>
  );
}`,

  10:`// Application complète avec toutes les optimisations
import { lazy, Suspense, useState, useMemo, useCallback, memo, useReducer, useRef, useEffect } from 'react';

// Code splitting
const HeavyChart = lazy(() => import('./HeavyChart'));
const AdminPanel  = lazy(() => import('./AdminPanel'));

// Reducer
const initState = { items: [], query: '', page: 1, perPage: 20, loading: false };
function reducer(state, action) {
  switch (action.type) {
    case 'setItems': return { ...state, items: action.payload, loading: false };
    case 'setQuery': return { ...state, query: action.payload, page: 1 };
    case 'nextPage': return { ...state, page: state.page + 1 };
    case 'loading':  return { ...state, loading: true };
    default: return state;
  }
}

// Mémoïsé avec clé stable
const DataRow = memo(function DataRow({ item }) {
  return <div style={{ padding: '0.4rem 0.75rem' }}>{item.nom} — {item.val}</div>;
});

function App() {
  const [state, dispatch] = useReducer(reducer, initState);
  const [showChart, setShowChart] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    dispatch({ type: 'loading' });
    setTimeout(() => {
      dispatch({ type: 'setItems', payload: Array.from({ length: 500 }, (_, i) => ({ id: i, nom: 'Item ' + i, val: (Math.random() * 100).toFixed(2) })) });
    }, 500);
    inputRef.current?.focus();
  }, []);

  // useMemo : filtrage + pagination
  const displayed = useMemo(() => {
    const filtered = state.query ? state.items.filter(i => i.nom.includes(state.query)) : state.items;
    return filtered.slice(0, state.page * state.perPage);
  }, [state.items, state.query, state.page, state.perPage]);

  const handleQuery = useCallback((e) => dispatch({ type: 'setQuery', payload: e.target.value }), []);

  return (
    <div>
      {/* React.Profiler en dev uniquement */}
      <input ref={inputRef} onChange={handleQuery} placeholder="Rechercher..." />
      {state.loading ? <p>Chargement...</p> : <p>{displayed.length} items</p>}
      <div style={{ maxHeight: '300px', overflow: 'auto' }}>
        {displayed.map(item => <DataRow key={item.id} item={item} />)}
      </div>
      <button onClick={() => dispatch({ type: 'nextPage' })}>Charger plus</button>
      <button onClick={() => setShowChart(s => !s)}>Toggle Chart (lazy)</button>
      {showChart && (
        <Suspense fallback={<p>Chargement du graphique...</p>}>
          <HeavyChart data={displayed} />
        </Suspense>
      )}
    </div>
  );
}`,
};

function valider(num) {
  const code = document.getElementById('ed' + num).value;
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}
function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée !', true);
}
function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'r11-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
