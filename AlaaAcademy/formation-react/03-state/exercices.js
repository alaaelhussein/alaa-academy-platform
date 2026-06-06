// R03 — useState — Exercices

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
    if (!code.includes('useState')) return '❌ Importer et utiliser useState';
    if (!code.match(/const\s*\[\s*\w+\s*,\s*set\w+\s*\]\s*=\s*useState/)) return '❌ Déstructurer le retour de useState : const [val, setVal] = useState(...)';
    return '✅ useState basique correct !';
  },
  2(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState pour le compteur';
    if (!code.match(/prev\s*=>/)) return '❌ Utiliser la forme updater : setCount(prev => prev + 1)';
    return '✅ Compteur avec forme updater correct !';
  },
  3(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState';
    if (!code.includes('!')) return '❌ Inverser le booléen avec ! pour le toggle';
    return '✅ Toggle booléen correct !';
  },
  4(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState pour le formulaire';
    if (!code.includes('onChange')) return '❌ Utiliser onChange pour synchroniser le champ avec le state';
    if (!code.includes('value=')) return '❌ Lier le champ au state avec value={...}';
    return '✅ Champ contrôlé (controlled input) correct !';
  },
  5(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState';
    if (!code.includes('...') && !code.includes('Object.assign')) return '❌ Utiliser le spread operator {...obj, clé: val} pour mettre à jour un objet';
    return '✅ State objet avec spread operator correct !';
  },
  6(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState pour le tableau';
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour supprimer un élément';
    if (!code.includes('map(')) return '❌ Utiliser .map() pour afficher la liste';
    return '✅ State tableau avec filter/map correct !';
  },
  7(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState';
    if (!code.match(/\w+\.length/) && !code.match(/filter.*\.length/)) return '❌ Calculer une valeur dérivée depuis le state (pas de useState pour ça)';
    const countUseState = (code.match(/useState/g) || []).length;
    if (countUseState > 2) return '⚠️ Probablement trop de useState — une donnée calculable n\'a pas besoin de son propre state';
    return '✅ State dérivé calculé correctement !';
  },
  8(code) {
    const countUseState = (code.match(/useState/g) || []).length;
    if (countUseState < 2) return '❌ Utiliser plusieurs useState pour gérer des états différents';
    return '✅ États multiples avec plusieurs useState correct !';
  },
  9(code) {
    const fns = code.match(/function\s+[A-Z]\w*/g) || [];
    if (fns.length < 2) return '❌ Créer au moins 2 composants pour remonter le state';
    if (!code.includes('useState')) return '❌ Le state doit être dans le composant parent';
    if (!code.match(/on\w+=\{/)) return '❌ Passer le setter via une prop callback au composant enfant';
    return '✅ Lifting state up correct — state dans le parent, callback via props !';
  },
  10(code) {
    if (!code.includes('useState')) return '❌ Utiliser useState pour la liste de todos';
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour supprimer des todos';
    if (!code.includes('map(')) return '❌ Utiliser .map() pour rendre la liste';
    if (!code.match(/key=/)) return '❌ Ajouter key= sur chaque todo';
    return '✅ Todo list complète avec state, map, filter et keys !';
  },
};

const solutions = {
  1: `// useState basique — compteur simple
import { useState } from 'react';

function Compteur() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2 style={{ color: '#61dafb' }}>{count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,

  2: `// Forme updater : setCount(prev => prev + 1)
import { useState } from 'react';

function Compteur() {
  const [count, setCount] = useState(0);

  function incrementer() {
    setCount(prev => prev + 1);
  }

  function decrementer() {
    setCount(prev => Math.max(0, prev - 1));
  }

  return (
    <div>
      <p style={{ fontSize: '3rem', color: '#61dafb' }}>{count}</p>
      <button onClick={incrementer}>+</button>
      <button onClick={decrementer}>-</button>
    </div>
  );
}`,

  3: `// Toggle booléen
import { useState } from 'react';

function ToggleMode() {
  const [sombre, setSombre] = useState(false);

  return (
    <div style={{ background: sombre ? '#0a0e1a' : '#f0f6fc', color: sombre ? '#e6edf3' : '#0a0e1a', padding: '2rem', transition: 'all 0.3s' }}>
      <h2>{sombre ? '🌙 Mode sombre' : '☀️ Mode clair'}</h2>
      <button onClick={() => setSombre(prev => !prev)}>
        Basculer en mode {sombre ? 'clair' : 'sombre'}
      </button>
    </div>
  );
}`,

  4: `// Champ contrôlé (controlled input)
import { useState } from 'react';

function Formulaire() {
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div>
      <div>
        <label>Prénom :</label>
        <input
          type="text"
          value={prenom}
          onChange={e => setPrenom(e.target.value)}
          placeholder="Votre prénom"
        />
      </div>
      <div>
        <label>Email :</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="votre@email.com"
        />
      </div>
      <p>Bonjour {prenom || '...'} — {email || '...'}</p>
    </div>
  );
}`,

  5: `// State objet avec spread operator
import { useState } from 'react';

function ProfilEdit() {
  const [profil, setProfil] = useState({
    nom: 'Alice',
    age: 28,
    ville: 'Paris',
  });

  function changerVille(nouvelleVille) {
    setProfil(prev => ({ ...prev, ville: nouvelleVille }));
  }

  function vieillir() {
    setProfil(prev => ({ ...prev, age: prev.age + 1 }));
  }

  return (
    <div>
      <p>Nom : {profil.nom}</p>
      <p>Age : {profil.age} <button onClick={vieillir}>+1 an</button></p>
      <p>Ville : {profil.ville}</p>
      <input
        value={profil.ville}
        onChange={e => changerVille(e.target.value)}
      />
    </div>
  );
}`,

  6: `// State tableau — ajouter/supprimer
import { useState } from 'react';

function ListeCourses() {
  const [courses, setCourses] = useState([
    { id: 1, nom: 'Tomates' },
    { id: 2, nom: 'Pain' },
  ]);
  const [nouvel, setNouvel] = useState('');
  let nextId = courses.length + 1;

  function ajouter() {
    if (!nouvel.trim()) return;
    setCourses(prev => [...prev, { id: nextId++, nom: nouvel.trim() }]);
    setNouvel('');
  }

  function supprimer(id) {
    setCourses(prev => prev.filter(c => c.id !== id));
  }

  return (
    <div>
      <div>
        <input value={nouvel} onChange={e => setNouvel(e.target.value)} placeholder="Nouvel article" />
        <button onClick={ajouter}>Ajouter</button>
      </div>
      <ul>
        {courses.map(c => (
          <li key={c.id}>
            {c.nom} <button onClick={() => supprimer(c.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,

  7: `// State dérivé — calculé depuis le state
import { useState } from 'react';

function Statistics() {
  const [scores, setScores] = useState([85, 92, 78, 96, 88]);

  // State dérivé — calculé, pas stocké
  const total = scores.length;
  const somme = scores.reduce((a, b) => a + b, 0);
  const moyenne = total > 0 ? (somme / total).toFixed(1) : 0;
  const max = Math.max(...scores);
  const min = Math.min(...scores);

  function ajouterScore(s) {
    setScores(prev => [...prev, s]);
  }

  return (
    <div>
      <p>Nombre : {total} | Moyenne : {moyenne} | Max : {max} | Min : {min}</p>
      <button onClick={() => ajouterScore(Math.floor(Math.random() * 40) + 60)}>
        Ajouter score aléatoire
      </button>
    </div>
  );
}`,

  8: `// États multiples indépendants
import { useState } from 'react';

function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [donnees, setDonnees] = useState(null);

  function simulerChargement() {
    setLoading(true);
    setErreur(null);
    setTimeout(() => {
      setDonnees({ utilisateurs: 128, ventes: 42 });
      setLoading(false);
    }, 1500);
  }

  if (loading) return <p>Chargement...</p>;
  if (erreur) return <p style={{ color: 'red' }}>Erreur : {erreur}</p>;

  return (
    <div>
      {donnees ? (
        <div>
          <p>👥 {donnees.utilisateurs} utilisateurs</p>
          <p>🛒 {donnees.ventes} ventes</p>
        </div>
      ) : <p>Pas de données</p>}
      <button onClick={simulerChargement}>Charger les données</button>
    </div>
  );
}`,

  9: `// Lifting State Up — partager le state entre composants
import { useState } from 'react';

function InputCelsius({ valeur, onChange }) {
  return (
    <div>
      <label>Celsius : </label>
      <input
        type="number"
        value={valeur}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function AffichageFahrenheit({ celsius }) {
  const fahrenheit = (celsius * 9 / 5 + 32).toFixed(1);
  return <p>= {fahrenheit} °F</p>;
}

function Convertisseur() {
  const [celsius, setCelsius] = useState(22);

  return (
    <div>
      <h3>Convertisseur de température</h3>
      <InputCelsius valeur={celsius} onChange={setCelsius} />
      <AffichageFahrenheit celsius={celsius} />
    </div>
  );
}`,

  10: `// Todo list complète avec useState
import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, texte: 'Apprendre React', done: true },
    { id: 2, texte: 'Créer un composant', done: false },
  ]);
  const [saisie, setSaisie] = useState('');

  function ajouter(e) {
    e.preventDefault();
    if (!saisie.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), texte: saisie.trim(), done: false }]);
    setSaisie('');
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function supprimer(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  const termines = todos.filter(t => t.done).length;

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2 style={{ color: '#61dafb' }}>Todo List ({termines}/{todos.length})</h2>
      <form onSubmit={ajouter} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input value={saisie} onChange={e => setSaisie(e.target.value)} placeholder="Nouvelle tâche" style={{ flex: 1 }} />
        <button type="submit">Ajouter</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(t => (
          <li key={t.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
            <span style={{ flex: 1, textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#8b949e' : '#e6edf3' }}>
              {t.texte}
            </span>
            <button onClick={() => supprimer(t.id)}>×</button>
          </li>
        ))}
      </ul>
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
  a.download = 'r03-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
