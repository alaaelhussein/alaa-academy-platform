// R04 — useEffect — Exercices

function esc(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.includes('document.title')) return '❌ Modifier document.title dans useEffect';
    return '✅ Mise à jour du titre de la page avec useEffect !';
  },
  2(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.match(/useEffect\s*\(\s*\(\s*\)\s*=>/)) return '❌ Syntaxe : useEffect(() => { ... })';
    if (!code.includes('[]')) return '❌ Ajouter [] comme deuxième argument pour exécuter une seule fois au montage';
    return '✅ useEffect au montage (effet avec []) correct !';
  },
  3(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.match(/useEffect.*\[.*\w+.*\]/s)) return '❌ Ajouter les dépendances dans le tableau [dep1, dep2]';
    return '✅ useEffect avec dépendances correct !';
  },
  4(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.includes('return')) return '❌ Retourner une fonction de cleanup dans useEffect';
    if (!code.includes('clearInterval') && !code.includes('clearTimeout') && !code.includes('removeEventListener')) return '❌ La cleanup doit nettoyer le timer ou l\'écouteur';
    return '✅ Fonction de cleanup (nettoyage) correcte !';
  },
  5(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect pour le fetch';
    if (!code.includes('fetch(') && !code.includes('async')) return '❌ Effectuer un appel fetch dans useEffect';
    if (!code.includes('[]')) return '❌ Ajouter [] pour ne fetcher qu\'au montage';
    return '✅ Fetch de données avec useEffect correct !';
  },
  6(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.includes('setInterval') && !code.includes('setTimeout')) return '❌ Utiliser setInterval pour le timer';
    if (!code.includes('return')) return '❌ Nettoyer le timer avec clearInterval dans la cleanup';
    return '✅ Timer avec useEffect et cleanup correct !';
  },
  7(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.includes('addEventListener')) return '❌ Ajouter un écouteur d\'événement dans useEffect';
    if (!code.includes('removeEventListener')) return '❌ Retirer l\'écouteur dans la cleanup (return)';
    return '✅ Écouteur d\'événement avec cleanup correct !';
  },
  8(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.includes('loading') && !code.match(/isLoading|chargement/i)) return '❌ Gérer l\'état de chargement (loading)';
    if (!code.includes('error') && !code.match(/erreur/i)) return '❌ Gérer les erreurs';
    return '✅ Gestion loading/erreur avec useEffect correct !';
  },
  9(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    if (!code.includes('AbortController') && !code.includes('abort')) return '❌ Utiliser AbortController pour annuler le fetch au démontage';
    return '✅ AbortController pour cleanup du fetch correct !';
  },
  10(code) {
    if (!code.includes('useEffect')) return '❌ Utiliser useEffect';
    const countEffect = (code.match(/useEffect/g) || []).length;
    if (countEffect < 2) return '❌ Utiliser plusieurs useEffect pour des effets différents';
    return '✅ Plusieurs useEffect indépendants correct !';
  },
};

const solutions = {
  1: `// Modifier document.title avec useEffect
import { useState, useEffect } from 'react';

function Compteur() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = 'Compteur : ' + count;
  });

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
    </div>
  );
}`,

  2: `// useEffect au montage — []
import { useState, useEffect } from 'react';

function BienvenuePage() {
  const [heure, setHeure] = useState('');

  useEffect(() => {
    const now = new Date().toLocaleTimeString('fr-FR');
    setHeure(now);
    console.log('Composant monté à', now);
  }, []);

  return <p>Bienvenue ! Arrivé à : {heure}</p>;
}`,

  3: `// useEffect avec dépendances
import { useState, useEffect } from 'react';

function Recherche() {
  const [query, setQuery] = useState('');
  const [resultats, setResultats] = useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setResultats([]);
      return;
    }
    console.log('Recherche pour :', query);
    // Simuler un appel API
    const faux = ['React', 'ReactDOM', 'React Router'].filter(t =>
      t.toLowerCase().includes(query.toLowerCase())
    );
    setResultats(faux);
  }, [query]); // Re-exécute chaque fois que query change

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher..." />
      <ul>{resultats.map(r => <li key={r}>{r}</li>)}</ul>
    </div>
  );
}`,

  4: `// Cleanup — clearInterval pour timer
import { useState, useEffect } from 'react';

function Chronometre() {
  const [secondes, setSecondes] = useState(0);
  const [actif, setActif] = useState(false);

  useEffect(() => {
    if (!actif) return;
    const id = setInterval(() => {
      setSecondes(s => s + 1);
    }, 1000);
    return () => clearInterval(id); // cleanup
  }, [actif]);

  return (
    <div>
      <p style={{ fontSize: '2rem' }}>{secondes}s</p>
      <button onClick={() => setActif(a => !a)}>{actif ? 'Pause' : 'Démarrer'}</button>
      <button onClick={() => { setActif(false); setSecondes(0); }}>Reset</button>
    </div>
  );
}`,

  5: `// Fetch de données avec useEffect
import { useState, useEffect } from 'react';

function ListePostes() {
  const [postes, setPostes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function charger() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        if (!res.ok) throw new Error('Erreur ' + res.status);
        const data = await res.json();
        setPostes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    charger();
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  return <ul>{postes.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}`,

  6: `// Timer avec setInterval et cleanup
import { useState, useEffect } from 'react';

function HorlogeTempsReel() {
  const [heure, setHeure] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setHeure(new Date());
    }, 1000);
    return () => clearInterval(id); // évite la fuite mémoire
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <p style={{ fontSize: '3rem', fontFamily: 'monospace', color: '#61dafb' }}>
        {heure.toLocaleTimeString('fr-FR')}
      </p>
    </div>
  );
}`,

  7: `// Écouteur d'événement avec cleanup
import { useState, useEffect } from 'react';

function TailleEcran() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <p>
      Taille : {width} × {height} px
      {width < 768 ? ' 📱 Mobile' : ' 🖥️ Desktop'}
    </p>
  );
}`,

  8: `// Gestion loading / erreur
import { useState, useEffect } from 'react';

function Utilisateur({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    setError(null);

    fetch('https://jsonplaceholder.typicode.com/users/' + userId)
      .then(res => { if (!res.ok) throw new Error('Non trouvé'); return res.json(); })
      .then(data => { setUser(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [userId]);

  if (loading) return <p>⏳ Chargement...</p>;
  if (error) return <p style={{ color: '#f85149' }}>❌ {error}</p>;
  if (!user) return <p>Sélectionnez un utilisateur</p>;
  return <p>👤 {user.name} — {user.email}</p>;
}`,

  9: `// AbortController pour cleanup du fetch
import { useState, useEffect } from 'react';

function ArticleDetail({ articleId }) {
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://jsonplaceholder.typicode.com/posts/' + articleId, {
      signal: controller.signal
    })
      .then(res => res.json())
      .then(data => setArticle(data))
      .catch(err => {
        if (err.name !== 'AbortError') console.error(err);
      });

    return () => controller.abort(); // annule si le composant démonte
  }, [articleId]);

  return article ? <h2>{article.title}</h2> : <p>Chargement...</p>;
}`,

  10: `// Plusieurs useEffect indépendants
import { useState, useEffect } from 'react';

function Dashboard() {
  const [count, setCount] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);
  const [heure, setHeure] = useState(new Date());

  // Effet 1 : titre de la page
  useEffect(() => {
    document.title = 'Dashboard — ' + count + ' notifications';
  }, [count]);

  // Effet 2 : statut réseau
  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Effet 3 : horloge
  useEffect(() => {
    const id = setInterval(() => setHeure(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <p>{online ? '🟢 En ligne' : '🔴 Hors ligne'}</p>
      <p>⏰ {heure.toLocaleTimeString()}</p>
      <p>🔔 {count} notifications</p>
      <button onClick={() => setCount(c => c + 1)}>+notif</button>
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
  const ed = document.getElementById('ed' + num);
  ed.value = solutions[num];
  show(num, '💡 Solution affichée !', true);
}

function telecharger(num) {
  const contenu = solutions[num];
  const blob = new Blob([contenu], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'r04-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
