// R09 — Custom Hooks — Exercices

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('function use') && !code.match(/const use\w+\s*=/)) return '❌ Le nom du hook doit commencer par "use" (ex: useToggle)';
    if (!code.includes('useState')) return '❌ Utiliser useState dans le hook';
    return '✅ useToggle correctement créé !';
  },
  2(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer une fonction hook commençant par "use"';
    if (!code.includes('localStorage')) return '❌ Utiliser localStorage pour la persistance';
    if (!code.includes('useState')) return '❌ Initialiser le state depuis localStorage';
    return '✅ useLocalStorage correct !';
  },
  3(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('fetch')) return '❌ Utiliser fetch pour la requête HTTP';
    if (!code.includes('loading') && !code.includes('isLoading')) return '❌ Gérer l\'état de chargement';
    if (!code.includes('error')) return '❌ Gérer les erreurs';
    return '✅ useFetch avec loading et error correct !';
  },
  4(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('setTimeout') && !code.includes('debounce')) return '❌ Utiliser setTimeout pour le debounce';
    if (!code.includes('clearTimeout')) return '❌ Nettoyer le timeout dans useEffect (clearTimeout)';
    return '✅ useDebounce correct !';
  },
  5(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('useRef')) return '❌ Utiliser useRef pour stocker la valeur précédente';
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect pour mettre à jour la ref';
    return '✅ usePrevious correct !';
  },
  6(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('addEventListener') && !code.includes('addEventList')) return '❌ Utiliser addEventListener pour écouter les touches';
    if (!code.includes('removeEventListener')) return '❌ Nettoyer l\'event listener dans useEffect';
    return '✅ useKeyPress correct !';
  },
  7(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('IntersectionObserver')) return '❌ Utiliser IntersectionObserver pour détecter la visibilité';
    if (!code.includes('useRef')) return '❌ Utiliser useRef pour la référence à l\'élément';
    return '✅ useIntersection correct !';
  },
  8(code) {
    if (!code.match(/function use\w+|const use\w+\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('setInterval') && !code.includes('setTimeout')) return '❌ Utiliser setInterval ou setTimeout pour le timer';
    if (!code.includes('clearInterval') && !code.includes('clearTimeout')) return '❌ Nettoyer le timer (clearInterval/clearTimeout)';
    return '✅ useTimer / useInterval correct !';
  },
  9(code) {
    const hooks = (code.match(/function use[A-Z]\w*/g) || []).length + (code.match(/const use[A-Z]\w*\s*=/g) || []).length;
    if (hooks < 2) return '❌ Créer au moins 2 hooks personnalisés distincts';
    if (!code.includes('useState') && !code.includes('useEffect')) return '❌ Les hooks doivent utiliser des hooks React internes';
    return '✅ Bibliothèque de hooks (2+) correcte !';
  },
  10(code) {
    if (!code.match(/function use[A-Z]\w*|const use[A-Z]\w*\s*=/)) return '❌ Créer un hook commençant par "use"';
    if (!code.includes('useState') || !code.includes('useEffect')) return '❌ Combiner useState et useEffect dans le hook';
    if (!code.includes('useCallback') && !code.includes('useMemo') && !code.includes('useRef')) return '❌ Utiliser au moins un hook d\'optimisation (useCallback, useMemo, useRef)';
    return '✅ Custom hook avancé complet !';
  },
};

const solutions = {
  1:`// useToggle — hook simple
import { useState, useCallback } from 'react';

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue  = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  return [value, toggle, setTrue, setFalse];
}

// Usage
function Modal() {
  const [open, toggleOpen, openModal, closeModal] = useToggle(false);
  return (
    <div>
      <button onClick={openModal}>Ouvrir</button>
      {open && (
        <div style={{ border: '1px solid #61dafb', padding: '1rem', borderRadius: '8px' }}>
          <p>Contenu de la modal</p>
          <button onClick={closeModal}>Fermer</button>
        </div>
      )}
    </div>
  );
}`,

  2:`// useLocalStorage — persistance
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage error:', e);
    }
  }, [key, value]);

  return [value, setValue];
}

// Usage
function Preferences() {
  const [theme, setTheme] = useLocalStorage('pref-theme', 'dark');
  return (
    <div>
      <p>Thème actuel : {theme}</p>
      <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
        Basculer (persisté)
      </button>
    </div>
  );
}`,

  3:`// useFetch — requête HTTP
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) { setLoading(false); return; }
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(setData)
      .catch(err => { if (err.name !== 'AbortError') setError(err.message); })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// Usage
function Posts() {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;
  return <ul>{data?.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}`,

  4:`// useDebounce — retarder une valeur
import { useState, useEffect } from 'react';

function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// Usage
function Recherche() {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 400);

  useEffect(() => {
    if (debounced) console.log('Recherche API :', debounced);
  }, [debounced]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tapez pour rechercher..." />
      <p>Valeur deboncée : {debounced || '—'}</p>
    </div>
  );
}`,

  5:`// usePrevious — valeur du rendu précédent
import { useRef, useEffect, useState } from 'react';

function usePrevious(value) {
  const ref = useRef(undefined);
  useEffect(() => { ref.current = value; });
  return ref.current;
}

// Usage
function Compteur() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Avant : {prevCount ?? '—'} → Maintenant : {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(c => c - 1)}>-</button>
    </div>
  );
}`,

  6:`// useKeyPress — détecter une touche clavier
import { useState, useEffect } from 'react';

function useKeyPress(targetKey) {
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    function onDown(e) { if (e.key === targetKey) setPressed(true); }
    function onUp(e)   { if (e.key === targetKey) setPressed(false); }

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [targetKey]);

  return pressed;
}

// Usage
function Demo() {
  const enterPressed = useKeyPress('Enter');
  const escPressed = useKeyPress('Escape');
  return (
    <div>
      <p>Entrée : {enterPressed ? '⬇ pressée' : 'relâchée'}</p>
      <p>Échap : {escPressed ? '⬇ pressée' : 'relâchée'}</p>
    </div>
  );
}`,

  7:`// useIntersection — visibilité d'un élément (Intersection Observer)
import { useState, useEffect, useRef } from 'react';

function useIntersection(options = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, ...options }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return [ref, isVisible];
}

// Usage
function LazySection({ children }) {
  const [ref, isVisible] = useIntersection({ threshold: 0.2 });
  return (
    <div ref={ref} style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s' }}>
      {isVisible ? children : <div style={{ height: '100px' }} />}
    </div>
  );
}`,

  8:`// useInterval — setInterval déclaratif
import { useEffect, useRef } from 'react';

function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  useEffect(() => { savedCallback.current = callback; }, [callback]);

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// Usage
import { useState } from 'react';

function Horloge() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
  return <p style={{ fontFamily: 'monospace', fontSize: '2rem' }}>{time}</p>;
}`,

  9:`// Bibliothèque de hooks utilitaires
import { useState, useEffect, useCallback, useRef } from 'react';

// Hook 1 : useWindowSize
function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return size;
}

// Hook 2 : useClipboard
function useClipboard() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) { console.error(e); }
  }, []);
  return { copied, copy };
}

// Hook 3 : useOnline
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on  = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return online;
}`,

  10:`// Custom hook avancé : useSearch
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';

function useSearch(items, searchFn, delay = 300) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const inputRef = useRef(null);

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), delay);
    return () => clearTimeout(timer);
  }, [query, delay]);

  // Résultats mémoïsés
  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return items;
    return items.filter(item => searchFn(item, debouncedQuery));
  }, [items, debouncedQuery, searchFn]);

  const handleChange = useCallback((e) => setQuery(e.target.value), []);
  const clear = useCallback(() => { setQuery(''); inputRef.current?.focus(); }, []);

  return { query, results, handleChange, clear, inputRef, isFiltered: debouncedQuery.length > 0 };
}

// Usage
function SearchDemo({ items }) {
  const search = useCallback((item, q) => item.nom.toLowerCase().includes(q.toLowerCase()), []);
  const { query, results, handleChange, clear, inputRef, isFiltered } = useSearch(items, search);

  return (
    <div>
      <input ref={inputRef} value={query} onChange={handleChange} placeholder="Rechercher..." />
      {isFiltered && <button onClick={clear}>✕</button>}
      <p>{results.length} résultats</p>
      <ul>{results.map(i => <li key={i.id}>{i.nom}</li>)}</ul>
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
  a.download = 'r09-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
