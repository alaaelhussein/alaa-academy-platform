// R02 — Composants & Props — Exercices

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
    if (!code.includes('function') && !code.match(/const\s+[A-Z]/)) return '❌ Pas de composant trouvé';
    if (!code.includes('props') && !code.match(/\{[^}]*titre[^}]*\}/)) return '❌ Accéder aux props (props.titre ou déstructuration)';
    if (!code.includes('return')) return '❌ Le composant doit retourner du JSX';
    if (!code.match(/\{.*props\.|titre|description/)) return '❌ Afficher les valeurs des props dans le JSX';
    return '✅ Composant avec props correct !';
  },
  2(code) {
    if (!code.includes('{') || !code.match(/\{[^}]*\w+[^}]*\}/)) return '❌ Pas de destructuration trouvée — utiliser { titre, description }';
    if (!code.match(/function\s+\w+\s*\(\s*\{/)) return '❌ Déstructurer directement dans les paramètres : function Carte({ titre, ... })';
    return '✅ Destructuration des props correcte !';
  },
  3(code) {
    if (!code.match(/=\s*['"][^'"]+['"]/)) return '❌ Pas de valeur par défaut trouvée. Ex : { titre = "Défaut" }';
    if (!code.match(/\w+\s*=\s*['"\d#]/)) return '❌ Syntaxe : { prop = valeurParDefaut }';
    return '✅ Valeurs par défaut des props correctes !';
  },
  4(code) {
    if (!code.includes('children')) return '❌ Pas de prop children trouvée — utiliser { children } ou props.children';
    if (!code.includes('{children}') && !code.includes('props.children')) return '❌ Afficher children dans le JSX : {children}';
    return '✅ Composant avec children correct !';
  },
  5(code) {
    const comps = code.match(/function\s+[A-Z]\w*/g) || [];
    if (comps.length < 2) return '❌ Créer au moins 2 composants distincts';
    if (!code.match(/<[A-Z]\w+/)) return '❌ Utiliser un composant dans un autre composant';
    return '✅ Composition de composants correcte — ' + comps.length + ' composants trouvés !';
  },
  6(code) {
    if (!code.includes('map(')) return '❌ Utiliser .map() pour rendre une liste de composants';
    if (!code.includes('key=') && !code.includes('key={')) return '❌ Ajouter la prop key= sur chaque élément de la liste';
    return '✅ Liste de composants avec key correcte !';
  },
  7(code) {
    if (!code.match(/\?.*:/s)) return '❌ Utiliser le ternaire pour choisir les props selon une condition';
    if (!code.match(/<[A-Z]\w+/)) return '❌ Utiliser un composant avec des props conditionnelles';
    return '✅ Props conditionnelles correctes !';
  },
  8(code) {
    if (!code.includes('onClick') && !code.includes('onChange') && !code.includes('onSubmit')) return '❌ Passer une fonction comme prop (onClick, onChange...)';
    if (!code.match(/on\w+=\{/)) return '❌ Syntaxe : onClick={maFonction}';
    return '✅ Callback via props correct !';
  },
  9(code) {
    if (!code.includes('PropTypes') && !code.includes('propTypes')) return '❌ Déclarer propTypes sur le composant';
    if (!code.includes('isRequired')) return '❌ Marquer au moins une prop comme isRequired';
    return '✅ PropTypes déclarés correctement !';
  },
  10(code) {
    const comps = code.match(/function\s+[A-Z]\w*/g) || [];
    if (comps.length < 3) return '❌ Créer au moins 3 composants (ex: Card, CardList, App)';
    if (!code.includes('map(')) return '❌ Rendre une liste de composants avec .map()';
    if (!code.includes('key=') && !code.includes('key={')) return '❌ Ajouter key= sur chaque élément de la liste';
    if (!code.match(/<[A-Z]\w+\s+\w+=/)) return '❌ Passer des props aux composants enfants';
    return '✅ Architecture composants complète ! ' + comps.length + ' composants, liste avec keys.';
  },
};

const solutions = {
  1: `// Composant avec props
function Profil(props) {
  return (
    <div style={{ border: '1px solid #30363d', borderRadius: '10px', padding: '1rem' }}>
      <h2 style={{ color: '#61dafb' }}>{props.nom}</h2>
      <p>Role : {props.role}</p>
      <p>Ville : {props.ville}</p>
    </div>
  );
}

// Utilisation
function App() {
  return (
    <div>
      <Profil nom="Alice" role="Dev Frontend" ville="Paris" />
      <Profil nom="Bob" role="Dev Backend" ville="Lyon" />
    </div>
  );
}`,

  2: `// Destructuration des props
function Carte({ titre, description, couleur }) {
  return (
    <div style={{ borderLeft: '4px solid ' + couleur, padding: '1rem', marginBottom: '1rem' }}>
      <h3 style={{ color: couleur }}>{titre}</h3>
      <p style={{ color: '#8b949e' }}>{description}</p>
    </div>
  );
}`,

  3: `// Props avec valeurs par défaut
function Badge({ label = 'Tag', couleur = '#61dafb', taille = '0.75rem' }) {
  return (
    <span style={{
      background: couleur + '22',
      color: couleur,
      border: '1px solid ' + couleur + '55',
      borderRadius: '12px',
      padding: '0.2rem 0.6rem',
      fontSize: taille,
      fontWeight: '700'
    }}>
      {label}
    </span>
  );
}

// Sans aucune prop — toutes les valeurs par défaut
function App() {
  return (
    <div>
      <Badge />
      <Badge label="React" couleur="#61dafb" />
      <Badge label="Admin" couleur="#f85149" />
    </div>
  );
}`,

  4: `// Composant avec children
function Panneau({ titre, couleur = '#61dafb', children }) {
  return (
    <div style={{
      border: '1px solid ' + couleur + '44',
      borderRadius: '12px',
      overflow: 'hidden',
      marginBottom: '1rem'
    }}>
      <div style={{ background: couleur + '22', padding: '0.75rem 1rem', borderBottom: '1px solid ' + couleur + '22' }}>
        <strong style={{ color: couleur }}>{titre}</strong>
      </div>
      <div style={{ padding: '1rem' }}>
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <Panneau titre="Informations" couleur="#61dafb">
        <p>Contenu du panneau</p>
        <button>Action</button>
      </Panneau>
      <Panneau titre="Avertissement" couleur="#f0c419">
        <p>⚠️ Attention !</p>
      </Panneau>
    </div>
  );
}`,

  5: `// Composition de composants
function Avatar({ nom, taille = 40 }) {
  return (
    <div style={{
      width: taille, height: taille, borderRadius: '50%',
      background: '#61dafb', display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontWeight: 'bold', fontSize: taille * 0.4, color: '#000'
    }}>
      {nom[0].toUpperCase()}
    </div>
  );
}

function StatutBadge({ actif }) {
  return (
    <span style={{
      fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '10px',
      background: actif ? 'rgba(63,185,80,0.15)' : 'rgba(255,255,255,0.05)',
      color: actif ? '#3fb950' : '#8b949e'
    }}>
      {actif ? '● En ligne' : '○ Hors ligne'}
    </span>
  );
}

function CarteUtilisateur({ nom, role, actif }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '1px solid #30363d', borderRadius: '10px', marginBottom: '0.75rem' }}>
      <Avatar nom={nom} taille={48} />
      <div>
        <div style={{ fontWeight: '600' }}>{nom}</div>
        <div style={{ fontSize: '0.82rem', color: '#8b949e' }}>{role}</div>
        <StatutBadge actif={actif} />
      </div>
    </div>
  );
}`,

  6: `// Liste de composants avec map() et key
const technologies = [
  { id: 1, nom: 'React', couleur: '#61dafb', icone: '⚛️' },
  { id: 2, nom: 'Vue.js', couleur: '#42b883', icone: '💚' },
  { id: 3, nom: 'Angular', couleur: '#dd0031', icone: '🅰️' },
  { id: 4, nom: 'Node.js', couleur: '#3fb950', icone: '🟢' },
];

function TechCard({ nom, couleur, icone }) {
  return (
    <div style={{ border: '1px solid ' + couleur + '44', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
      <div style={{ fontSize: '2rem' }}>{icone}</div>
      <div style={{ color: couleur, fontWeight: '600', marginTop: '0.5rem' }}>{nom}</div>
    </div>
  );
}

function TechGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
      {technologies.map(tech => (
        <TechCard key={tech.id} nom={tech.nom} couleur={tech.couleur} icone={tech.icone} />
      ))}
    </div>
  );
}`,

  7: `// Props conditionnelles
function Alerte({ type = 'info', message }) {
  const styles = {
    success: { couleur: '#3fb950', icone: '✅' },
    error:   { couleur: '#f85149', icone: '❌' },
    warning: { couleur: '#f0c419', icone: '⚠️' },
    info:    { couleur: '#61dafb', icone: 'ℹ️' },
  };
  const { couleur, icone } = styles[type] || styles.info;

  return (
    <div style={{
      border: '1px solid ' + couleur + '44',
      borderLeft: '4px solid ' + couleur,
      borderRadius: '8px',
      padding: '0.75rem 1rem',
      marginBottom: '0.75rem',
      display: 'flex',
      gap: '0.75rem',
      alignItems: 'center'
    }}>
      <span>{icone}</span>
      <span style={{ color: couleur }}>{message}</span>
    </div>
  );
}

function App() {
  return (
    <div>
      <Alerte type="success" message="Sauvegarde réussie !" />
      <Alerte type="error" message="Erreur de connexion" />
      <Alerte type="warning" message="Session expire dans 5 min" />
      <Alerte message="Information générale" />
    </div>
  );
}`,

  8: `// Callbacks via props
function Bouton({ texte, onClick, variante = 'primary' }) {
  const styles = {
    primary: { background: 'rgba(97,218,251,0.15)', color: '#61dafb', border: '1px solid rgba(97,218,251,0.3)' },
    danger:  { background: 'rgba(248,81,73,0.15)', color: '#f85149', border: '1px solid rgba(248,81,73,0.3)' },
    ghost:   { background: 'rgba(255,255,255,0.05)', color: '#8b949e', border: '1px solid rgba(255,255,255,0.1)' },
  };

  return (
    <button
      onClick={onClick}
      style={{ ...styles[variante], padding: '0.5rem 1.2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}
    >
      {texte}
    </button>
  );
}

function App() {
  function handleValider() { alert('Validé !'); }
  function handleSupprimer() { alert('Supprimé !'); }

  return (
    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <Bouton texte="Valider" onClick={handleValider} />
      <Bouton texte="Supprimer" variante="danger" onClick={handleSupprimer} />
      <Bouton texte="Annuler" variante="ghost" onClick={() => alert('Annulé')} />
    </div>
  );
}`,

  9: `// PropTypes (en-dehors des projets CDN, via import PropTypes)
import PropTypes from 'prop-types';

function Utilisateur({ nom, age, email, actif }) {
  return (
    <div>
      <h3>{nom}</h3>
      <p>Age : {age} | Email : {email}</p>
      <span>{actif ? '● En ligne' : '○ Hors ligne'}</span>
    </div>
  );
}

Utilisateur.propTypes = {
  nom:   PropTypes.string.isRequired,
  age:   PropTypes.number.isRequired,
  email: PropTypes.string.isRequired,
  actif: PropTypes.bool,
};

Utilisateur.defaultProps = {
  actif: false,
};`,

  10: `// Architecture complète : composants imbriqués
const projets = [
  { id: 1, titre: 'App Météo', tech: 'React', statut: 'En cours', pct: 65 },
  { id: 2, titre: 'API REST', tech: 'Node.js', statut: 'Terminé', pct: 100 },
  { id: 3, titre: 'Dashboard', tech: 'React', statut: 'En pause', pct: 30 },
];

function ProgressBar({ pct }) {
  const couleur = pct === 100 ? '#3fb950' : pct >= 50 ? '#61dafb' : '#f0c419';
  return (
    <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
      <div style={{ width: pct + '%', height: '100%', background: couleur, transition: 'width 0.5s' }}></div>
    </div>
  );
}

function ProjetCard({ titre, tech, statut, pct }) {
  return (
    <div style={{ border: '1px solid #30363d', borderRadius: '10px', padding: '1rem', marginBottom: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <strong>{titre}</strong>
        <span style={{ fontSize: '0.75rem', color: '#8b949e' }}>{tech}</span>
      </div>
      <ProgressBar pct={pct} />
      <div style={{ fontSize: '0.75rem', color: '#8b949e', marginTop: '0.4rem' }}>{statut} — {pct}%</div>
    </div>
  );
}

function ProjetList({ projets }) {
  return (
    <div>
      {projets.map(p => <ProjetCard key={p.id} {...p} />)}
    </div>
  );
}

function App() {
  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '1rem' }}>
      <h2 style={{ color: '#61dafb', marginBottom: '1rem' }}>Mes Projets</h2>
      <ProjetList projets={projets} />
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
  a.download = 'r02-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
