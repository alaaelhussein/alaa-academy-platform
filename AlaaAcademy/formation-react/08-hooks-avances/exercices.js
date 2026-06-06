// R08 — Hooks Avancés — Exercices

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('useRef')) return '❌ Utiliser useRef';
    if (!code.includes('ref=')) return '❌ Attacher la ref à un élément avec ref={...}';
    return '✅ useRef pour accès DOM correct !';
  },
  2(code) {
    if (!code.includes('useRef')) return '❌ Utiliser useRef pour stocker une valeur persistante';
    if (code.includes('useState') && !code.match(/useRef\s*\(/)) return '❌ useRef ne déclenche pas de re-render — préférable ici';
    return '✅ useRef pour valeur persistante sans re-render correct !';
  },
  3(code) {
    if (!code.includes('useMemo')) return '❌ Utiliser useMemo pour mémoïser le calcul';
    if (!code.match(/useMemo\s*\(\s*\(\s*\)\s*=>/)) return '❌ Syntaxe : useMemo(() => calcul, [deps])';
    return '✅ useMemo pour calcul mémoïsé correct !';
  },
  4(code) {
    if (!code.includes('useCallback')) return '❌ Utiliser useCallback pour mémoïser la fonction';
    if (!code.match(/useCallback\s*\(/)) return '❌ Syntaxe : useCallback(() => ..., [deps])';
    return '✅ useCallback pour fonction mémoïsée correct !';
  },
  5(code) {
    if (!code.includes('React.memo') && !code.includes('memo(')) return '❌ Envelopper le composant enfant avec React.memo';
    return '✅ React.memo pour éviter les re-renders inutiles correct !';
  },
  6(code) {
    if (!code.includes('useReducer')) return '❌ Utiliser useReducer';
    if (!code.includes('reducer') || !code.match(/switch|if.*action\.type/)) return '❌ Créer une fonction reducer avec switch/case';
    return '✅ useReducer avec reducer correct !';
  },
  7(code) {
    if (!code.includes('useMemo') && !code.includes('useCallback')) return '❌ Utiliser useMemo ou useCallback';
    if (!code.match(/\[.*\]/)) return '❌ Définir les dépendances dans le tableau';
    return '✅ Optimisation avec useMemo/useCallback correcte !';
  },
  8(code) {
    if (!code.includes('useRef')) return '❌ Utiliser useRef pour stocker l\'ID du timer';
    if (!code.includes('clearInterval') && !code.includes('clearTimeout')) return '❌ Nettoyer le timer avec clearInterval ou clearTimeout';
    return '✅ Timer avec useRef pour l\'ID correct !';
  },
  9(code) {
    if (!code.includes('useReducer')) return '❌ Utiliser useReducer pour le state complexe';
    if (!code.match(/dispatch\s*\(/)) return '❌ Appeler dispatch({ type: ... }) pour mettre à jour le state';
    return '✅ useReducer avec dispatch correct !';
  },
  10(code) {
    if (!code.includes('useRef')) return '❌ Utiliser useRef';
    if (!code.includes('useMemo') && !code.includes('useCallback') && !code.includes('React.memo') && !code.includes('useReducer')) return '❌ Utiliser au moins un autre hook avancé (useMemo, useCallback, memo, useReducer)';
    return '✅ Combinaison de hooks avancés correcte !';
  },
};

const solutions = {
  1:`// useRef pour accès DOM
import { useRef, useEffect } from 'react';

function FormAutoFocus() {
  const nomRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    nomRef.current.focus();
  }, []);

  function allerEmail() {
    emailRef.current.focus();
  }

  return (
    <form>
      <input ref={nomRef} placeholder="Nom" />
      <input ref={emailRef} type="email" placeholder="Email" />
      <button type="button" onClick={allerEmail}>Focus Email</button>
    </form>
  );
}`,

  2:`// useRef pour valeur persistante
import { useRef, useState } from 'react';

function CompteurRendus() {
  const [count, setCount] = useState(0);
  const rendusRef = useRef(0);

  rendusRef.current += 1; // s'incrémente sans déclencher de re-render

  return (
    <div>
      <p>State : {count}</p>
      <p>Nombre de rendus : {rendusRef.current}</p>
      <button onClick={() => setCount(c => c + 1)}>Changer le state</button>
    </div>
  );
}`,

  3:`// useMemo pour calcul mémoïsé
import { useState, useMemo } from 'react';

function ListeFiltre({ items }) {
  const [filtre, setFiltre] = useState('');
  const [compteurRendus, setCompteurRendus] = useState(0);

  const resultats = useMemo(() => {
    console.log('Filtrage exécuté');
    return items.filter(i => i.toLowerCase().includes(filtre.toLowerCase()));
  }, [items, filtre]);

  return (
    <div>
      <input value={filtre} onChange={e => setFiltre(e.target.value)} placeholder="Filtrer..." />
      <button onClick={() => setCompteurRendus(c => c + 1)}>Re-render ({compteurRendus})</button>
      <p>{resultats.length} résultats</p>
    </div>
  );
}`,

  4:`// useCallback pour mémoïser une fonction
import { useState, useCallback, memo } from 'react';

const BoutonMemo = memo(function BoutonMemo({ onClick, label }) {
  console.log('BoutonMemo rendu :', label);
  return <button onClick={onClick}>{label}</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount(c => c + 1);
  }, []); // jamais recréée

  return (
    <div>
      <p>Count : {count} | Other : {other}</p>
      <BoutonMemo onClick={handleIncrement} label="Incrémenter" />
      <button onClick={() => setOther(o => o + 1)}>Changer other</button>
    </div>
  );
}`,

  5:`// React.memo pour éviter les re-renders
import { useState, memo } from 'react';

const CarteStatique = memo(function CarteStatique({ titre, couleur }) {
  console.log('CarteStatique rendu :', titre);
  return (
    <div style={{ border: '1px solid ' + couleur, padding: '1rem', borderRadius: '8px' }}>
      <h3 style={{ color: couleur }}>{titre}</h3>
    </div>
  );
});

function App() {
  const [tick, setTick] = useState(0);
  return (
    <div>
      <p>Tick : {tick}</p>
      <button onClick={() => setTick(t => t + 1)}>Tick (ne re-rend pas CarteStatique)</button>
      <CarteStatique titre="React" couleur="#61dafb" />
    </div>
  );
}`,

  6:`// useReducer basique
import { useReducer } from 'react';

const init = { count: 0, step: 1 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { ...state, count: state.count + state.step };
    case 'decrement': return { ...state, count: state.count - state.step };
    case 'reset':     return init;
    case 'setStep':   return { ...state, step: action.payload };
    default: return state;
  }
}

function Compteur() {
  const [state, dispatch] = useReducer(reducer, init);
  return (
    <div>
      <p>{state.count} (step : {state.step})</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'setStep', payload: 5 })}>Étape = 5</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}`,

  7:`// useMemo + useCallback combinés
import { useState, useMemo, useCallback, memo } from 'react';

const Item = memo(function Item({ item, onDelete }) {
  return <li>{item.nom} <button onClick={() => onDelete(item.id)}>×</button></li>;
});

function ListeAvancee() {
  const [items, setItems] = useState([
    { id: 1, nom: 'React', cat: 'lib' },
    { id: 2, nom: 'Vue', cat: 'lib' },
    { id: 3, nom: 'Node.js', cat: 'runtime' },
  ]);
  const [cat, setCat] = useState('tous');

  const filtres = useMemo(() =>
    cat === 'tous' ? items : items.filter(i => i.cat === cat),
    [items, cat]
  );

  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  return (
    <div>
      <select value={cat} onChange={e => setCat(e.target.value)}>
        <option value="tous">Tous</option>
        <option value="lib">Lib</option>
        <option value="runtime">Runtime</option>
      </select>
      <ul>{filtres.map(i => <Item key={i.id} item={i} onDelete={handleDelete} />)}</ul>
    </div>
  );
}`,

  8:`// useRef pour stocker l'ID du timer
import { useState, useRef } from 'react';

function Chronometre() {
  const [temps, setTemps] = useState(0);
  const [actif, setActif] = useState(false);
  const intervalRef = useRef(null);

  function demarrer() {
    if (actif) return;
    setActif(true);
    intervalRef.current = setInterval(() => setTemps(t => t + 1), 100);
  }

  function arreter() {
    clearInterval(intervalRef.current);
    setActif(false);
  }

  function reset() {
    clearInterval(intervalRef.current);
    setActif(false);
    setTemps(0);
  }

  return (
    <div>
      <p style={{ fontSize: '3rem', fontFamily: 'monospace' }}>{(temps / 10).toFixed(1)}s</p>
      <button onClick={demarrer} disabled={actif}>▶ Start</button>
      <button onClick={arreter} disabled={!actif}>⏸ Stop</button>
      <button onClick={reset}>↺ Reset</button>
    </div>
  );
}`,

  9:`// useReducer pour state complexe
import { useReducer } from 'react';

const initState = {
  items: [],
  filtre: 'tous',
  tri: 'date',
  chargement: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'setItems': return { ...state, items: action.payload, chargement: false };
    case 'setFiltre': return { ...state, filtre: action.payload };
    case 'setTri': return { ...state, tri: action.payload };
    case 'loading': return { ...state, chargement: true };
    case 'deleteItem': return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    default: return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initState);

  function charger() {
    dispatch({ type: 'loading' });
    setTimeout(() => {
      dispatch({ type: 'setItems', payload: [{ id: 1, nom: 'React' }, { id: 2, nom: 'Vue' }] });
    }, 500);
  }

  return (
    <div>
      {state.chargement ? <p>Chargement...</p> : null}
      <ul>{state.items.map(i => <li key={i.id}>{i.nom} <button onClick={() => dispatch({ type: 'deleteItem', payload: i.id })}>×</button></li>)}</ul>
      <button onClick={charger}>Charger</button>
    </div>
  );
}`,

  10:`// Combinaison useRef + useMemo + useCallback + memo + useReducer
import { useRef, useMemo, useCallback, memo, useReducer, useEffect } from 'react';

const INIT = { query: '', items: Array.from({ length: 1000 }, (_, i) => ({ id: i, nom: 'Item ' + i, val: Math.random() })) };

function reducer(state, action) {
  if (action.type === 'query') return { ...state, query: action.payload };
  return state;
}

const Row = memo(function Row({ item }) { return <li>{item.nom} — {item.val.toFixed(4)}</li>; });

function BigList() {
  const [state, dispatch] = useReducer(reducer, INIT);
  const inputRef = useRef(null);

  const filtres = useMemo(() =>
    state.items.filter(i => i.nom.toLowerCase().includes(state.query.toLowerCase())).slice(0, 50),
    [state.items, state.query]
  );

  const handleChange = useCallback((e) => {
    dispatch({ type: 'query', payload: e.target.value });
  }, []);

  useEffect(() => { inputRef.current.focus(); }, []);

  return (
    <div>
      <input ref={inputRef} value={state.query} onChange={handleChange} placeholder="Rechercher dans 1000 items..." />
      <p>{filtres.length} résultats (50 max)</p>
      <ul style={{ maxHeight: '200px', overflow: 'auto' }}>{filtres.map(i => <Row key={i.id} item={i} />)}</ul>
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
  a.download = 'r08-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
