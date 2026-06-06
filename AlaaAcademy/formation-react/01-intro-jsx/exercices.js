// R01 — Introduction & JSX — Exercices
// Pattern : validations + solutions + téléchargement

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
    if (!code.includes('function') && !code.match(/=\s*\(/)) return '❌ Pas de composant fonction trouvé. Exemple : function Hello() { ... }';
    if (!code.includes('return')) return '❌ Le composant doit avoir un return';
    if (!code.includes('<') || !code.includes('>')) return '❌ Le return doit contenir du JSX';
    const nom = code.match(/function\s+([A-Z]\w*)/);
    if (!nom) return '❌ Le nom du composant doit commencer par une majuscule';
    return '✅ Composant ' + nom[1] + ' créé ! Le nom en majuscule est correct.';
  },
  2(code) {
    if (!code.includes('className')) return '❌ En JSX, on utilise className (pas class)';
    if (code.includes(' class=') || code.includes('\tclass=')) return '❌ Remplacer class= par className=';
    if (!code.includes('<')) return '❌ Pas de JSX trouvé';
    return '✅ Bonne utilisation de className en JSX !';
  },
  3(code) {
    if (!code.includes('<>') && !code.includes('Fragment')) return '❌ Utilise un Fragment <> </> comme racine unique';
    if (!code.includes('</')) return '❌ Des éléments JSX semblent manquants';
    return '✅ Fragment utilisé correctement — pas de div inutile !';
  },
  4(code) {
    if (!code.includes('{') || !code.includes('}')) return '❌ Pas d\'expression {} trouvée';
    if (!code.match(/\{[^}]+\}/)) return '❌ Ajouter une expression JavaScript entre accolades {}';
    return '✅ Expression JavaScript dans JSX correcte !';
  },
  5(code) {
    if (!code.includes('?') || !code.includes(':')) return '❌ Utiliser le ternaire condition ? <A/> : <B/>';
    if (!code.includes('{')) return '❌ Le ternaire doit être dans des accolades {}';
    return '✅ Rendu conditionnel avec ternaire correct !';
  },
  6(code) {
    if (!code.includes('&&')) return '❌ Utiliser condition && <Composant/> pour le rendu conditionnel';
    if (!code.includes('{')) return '❌ L\'opérateur && doit être dans des accolades {}';
    return '✅ Rendu conditionnel avec && correct !';
  },
  7(code) {
    if (!code.includes('style=')) return '❌ Pas de style inline trouvé';
    if (!code.includes('{{')) return '❌ Le style inline JSX utilise des doubles accolades : style={{ color: "blue" }}';
    if (!code.match(/style=\s*\{\s*\{/)) return '❌ Syntaxe correcte : style={{ propriété: "valeur" }}';
    return '✅ Style inline JSX avec doubles accolades correct !';
  },
  8(code) {
    if (!code.includes('{/*') && !code.includes('/* ')) return '❌ Pas de commentaire JSX trouvé. Syntaxe : {/* commentaire */}';
    if (code.includes('<!-- ')) return '❌ Les commentaires HTML <!-- --> ne fonctionnent pas en JSX. Utiliser {/* */}';
    return '✅ Commentaire JSX correct !';
  },
  9(code) {
    if (!code.includes('ReactDOM') && !code.includes('createRoot')) return '❌ Utiliser ReactDOM.createRoot(element).render(<App/>)';
    if (!code.includes('render')) return '❌ Appeler .render(<App/>) sur le root';
    if (!code.includes('<App') && !code.includes('<app')) return '❌ Passer le composant App au render';
    return '✅ Montage React dans le DOM correct !';
  },
  10(code) {
    if (!code.includes('function') && !code.match(/const\s+\w+\s*=\s*\(/)) return '❌ Pas de composant trouvé';
    if (!code.includes('props') && !code.includes('{') ) return '❌ Accéder aux props avec props.nom ou { nom }';
    if (!code.includes('return')) return '❌ Le composant doit retourner du JSX';
    return '✅ Composant avec props complet !';
  },
};

const solutions = {
  1: `// Composant React fonction (déclaration)
function Bonjour() {
  return (
    <div>
      <h1>Bonjour React !</h1>
      <p>Mon premier composant.</p>
    </div>
  );
}

// Ou avec arrow function
const Bonjour = () => (
  <div>
    <h1>Bonjour React !</h1>
    <p>Mon premier composant.</p>
  </div>
);`,

  2: `// className en JSX (pas class)
function Carte() {
  return (
    <div className="carte">
      <h2 className="carte-titre">Titre</h2>
      <p className="carte-corps">Contenu de la carte</p>
      <button className="btn btn-primary">Action</button>
    </div>
  );
}`,

  3: `// Fragment React — plusieurs éléments sans div racine
function Menu() {
  return (
    <>
      <header>
        <h1>Mon Application</h1>
      </header>
      <nav>
        <a href="/">Accueil</a>
        <a href="/about">À propos</a>
      </nav>
      <main>
        <p>Contenu principal</p>
      </main>
    </>
  );
}`,

  4: `// Expressions JavaScript dans JSX
function Profil() {
  const nom = "Alice";
  const age = 28;
  const anneeNaissance = new Date().getFullYear() - age;
  const skills = ["React", "CSS", "Node.js"];

  return (
    <div>
      <h2>{nom}</h2>
      <p>Age : {age} ans (née en {anneeNaissance})</p>
      <p>Compétences : {skills.join(", ")}</p>
      <p>Score : {age * 2 + 10}</p>
    </div>
  );
}`,

  5: `// Rendu conditionnel avec ternaire
function Statut({ estConnecte }) {
  return (
    <div>
      <h2>Bienvenue !</h2>
      {estConnecte
        ? <p style={{ color: 'green' }}>✅ Vous êtes connecté</p>
        : <p style={{ color: 'red' }}>❌ Veuillez vous connecter</p>
      }
      <button>
        {estConnecte ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}`,

  6: `// Rendu conditionnel avec &&
function Dashboard({ isAdmin, notifications }) {
  return (
    <div>
      <h1>Dashboard</h1>
      {isAdmin && (
        <div className="admin-panel">
          <h2>Panel Administrateur</h2>
          <button>Gérer les utilisateurs</button>
        </div>
      )}
      {notifications > 0 && (
        <span className="badge">{notifications} nouvelles notifications</span>
      )}
    </div>
  );
}`,

  7: `// Style inline JSX — doubles accolades
function BoutonColore({ texte, couleur, taille }) {
  return (
    <button
      style={{
        backgroundColor: couleur || '#61dafb',
        color: '#000',
        fontSize: taille || '1rem',
        padding: '0.5rem 1.2rem',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
      }}
    >
      {texte}
    </button>
  );
}`,

  8: `// Commentaires en JSX
function Composant() {
  return (
    <div>
      {/* Ceci est un commentaire JSX */}
      <h1>Titre</h1>

      {/*
        Commentaire multi-ligne :
        décrit le comportement complexe
        du paragraphe suivant
      */}
      <p>Contenu</p>
    </div>
  );
}`,

  9: `// Monter React dans le DOM (React 18)
import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div>
      <h1>⚛️ Mon App React</h1>
      <p>Montée dans #root</p>
    </div>
  );
}

// Trouver l'élément racine et monter l'app
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);`,

  10: `// Composant avec props
function Carte({ titre, description, couleur = '#61dafb', icone = '⚛️' }) {
  return (
    <div style={{ border: '1px solid ' + couleur, borderRadius: '8px', padding: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.5rem' }}>{icone}</span>
        <h3 style={{ color: couleur }}>{titre}</h3>
      </div>
      <p>{description}</p>
    </div>
  );
}

// Utilisation
function App() {
  return (
    <div>
      <Carte titre="React" description="Bibliothèque UI" couleur="#61dafb" icone="⚛️" />
      <Carte titre="JavaScript" description="Langage de base" couleur="#f0c419" icone="🟨" />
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
  a.download = 'r01-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
