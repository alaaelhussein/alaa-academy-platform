// R07 — Context API — Exercices

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('createContext')) return '❌ Utiliser createContext() pour créer un context';
    return '✅ createContext utilisé correctement !';
  },
  2(code) {
    if (!code.includes('Provider')) return '❌ Envelopper les enfants avec <Context.Provider>';
    if (!code.includes('value=')) return '❌ Passer une valeur avec value={...} au Provider';
    return '✅ Provider avec value correctement configuré !';
  },
  3(code) {
    if (!code.includes('useContext')) return '❌ Utiliser useContext pour consommer le context';
    if (!code.includes('createContext')) return '❌ Context doit être créé avec createContext';
    return '✅ useContext pour consommer le context correct !';
  },
  4(code) {
    if (!code.includes('createContext')) return '❌ Créer un ThemeContext';
    if (!code.includes('Provider')) return '❌ Créer un ThemeProvider';
    if (!code.includes('useContext')) return '❌ Consommer le context avec useContext';
    return '✅ Theme context complet !';
  },
  5(code) {
    if (!code.includes('createContext')) return '❌ Créer un AuthContext';
    if (!code.includes('Provider')) return '❌ Créer un AuthProvider';
    if (!code.includes('user') && !code.match(/login|auth/i)) return '❌ Stocker les données d\'authentification';
    return '✅ Auth context correct !';
  },
  6(code) {
    if (!code.includes('createContext')) return '❌ Créer un context';
    if (!code.includes('function use')) return '❌ Créer un hook personnalisé (useXxx) pour consommer le context';
    return '✅ Hook personnalisé pour le context correct !';
  },
  7(code) {
    if (!code.includes('createContext')) return '❌ Créer un context pour la langue';
    if (!code.includes('Provider')) return '❌ Créer un LangueProvider';
    return '✅ Context de langue (internationalisation) correct !';
  },
  8(code) {
    if (!code.includes('createContext')) return '❌ Créer un context pour le panier';
    if (!code.includes('Provider')) return '❌ Créer un CartProvider';
    if (!code.includes('useState')) return '❌ Stocker le panier dans le state du Provider';
    return '✅ Context panier d\'achats correct !';
  },
  9(code) {
    const nbContexts = (code.match(/createContext/g) || []).length;
    if (nbContexts < 2) return '❌ Créer au moins 2 contexts différents (ex: theme + auth)';
    return '✅ Plusieurs contexts imbriqués correct !';
  },
  10(code) {
    if (!code.includes('createContext')) return '❌ Créer un context';
    if (!code.includes('Provider')) return '❌ Créer un Provider';
    if (!code.includes('useContext')) return '❌ Consommer avec useContext';
    if (!code.includes('function use')) return '❌ Créer un hook personnalisé';
    return '✅ Architecture context complète avec hook personnalisé !';
  },
};

const solutions = {
  1:`// Créer un context simple
import { createContext } from 'react';

// Valeur par défaut (utilisée si aucun Provider parent)
const ThemeContext = createContext('dark');
const UserContext = createContext(null);
const LangueContext = createContext('fr');

export { ThemeContext, UserContext, LangueContext };`,

  2:`// Provider avec value
import { createContext, useState } from 'react';

const ThemeContext = createContext('dark');

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  );
}`,

  3:`// useContext pour consommer
import { createContext, useState, useContext } from 'react';

const CompteContext = createContext(0);

function CompteProvider({ children }) {
  const [count, setCount] = useState(0);
  return (
    <CompteContext.Provider value={{ count, setCount }}>
      {children}
    </CompteContext.Provider>
  );
}

function Affichage() {
  const { count } = useContext(CompteContext);
  return <p>Valeur : {count}</p>;
}

function Bouton() {
  const { setCount } = useContext(CompteContext);
  return <button onClick={() => setCount(c => c + 1)}>+1</button>;
}`,

  4:`// Theme context complet
import { createContext, useState, useContext } from 'react';

const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  function toggleTheme() { setTheme(t => t === 'dark' ? 'light' : 'dark'); }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div style={{ background: theme === 'dark' ? '#0a0e1a' : '#fff', color: theme === 'dark' ? '#e6edf3' : '#000', minHeight: '100vh', padding: '2rem' }}>
      <button onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'} Basculer</button>
      <p>Mode : {theme}</p>
    </div>
  );
}

function WrappedApp() {
  return <ThemeProvider><App /></ThemeProvider>;
}`,

  5:`// Auth context
import { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(email) {
    setUser({ email, name: email.split('@')[0] });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

function ProfilPage() {
  const { user, logout } = useAuth();
  if (!user) return <p>Non connecté</p>;
  return (
    <div>
      <p>Bonjour {user.name} !</p>
      <button onClick={logout}>Déconnexion</button>
    </div>
  );
}`,

  6:`// Hook personnalisé pour le context
import { createContext, useState, useContext } from 'react';

const NotifContext = createContext(null);

function NotifProvider({ children }) {
  const [notifs, setNotifs] = useState([]);

  function ajouterNotif(message, type = 'info') {
    const id = Date.now();
    setNotifs(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifs(prev => prev.filter(n => n.id !== id)), 3000);
  }

  return (
    <NotifContext.Provider value={{ notifs, ajouterNotif }}>
      {children}
    </NotifContext.Provider>
  );
}

// Hook personnalisé
function useNotif() {
  const ctx = useContext(NotifContext);
  if (!ctx) throw new Error('useNotif doit être dans NotifProvider');
  return ctx;
}

function BoutonTest() {
  const { ajouterNotif } = useNotif();
  return <button onClick={() => ajouterNotif('Sauvegardé !', 'success')}>Notifier</button>;
}`,

  7:`// Context de langue (i18n simple)
import { createContext, useState, useContext } from 'react';

const translations = {
  fr: { accueil: 'Accueil', bonjour: 'Bonjour', quitter: 'Quitter' },
  en: { accueil: 'Home', bonjour: 'Hello', quitter: 'Logout' },
};

const LangueContext = createContext('fr');

function LangueProvider({ children }) {
  const [langue, setLangue] = useState('fr');
  const t = translations[langue];
  return (
    <LangueContext.Provider value={{ langue, setLangue, t }}>
      {children}
    </LangueContext.Provider>
  );
}

function useLangue() { return useContext(LangueContext); }

function Nav() {
  const { t, langue, setLangue } = useLangue();
  return (
    <nav>
      <span>{t.accueil}</span>
      <button onClick={() => setLangue(l => l === 'fr' ? 'en' : 'fr')}>
        {langue === 'fr' ? '🇬🇧 EN' : '🇫🇷 FR'}
      </button>
    </nav>
  );
}`,

  8:`// Context panier d'achats
import { createContext, useState, useContext } from 'react';

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [panier, setPanier] = useState([]);

  function ajouter(produit) {
    setPanier(prev => {
      const existe = prev.find(i => i.id === produit.id);
      if (existe) return prev.map(i => i.id === produit.id ? { ...i, qte: i.qte + 1 } : i);
      return [...prev, { ...produit, qte: 1 }];
    });
  }

  function supprimer(id) {
    setPanier(prev => prev.filter(i => i.id !== id));
  }

  const total = panier.reduce((acc, i) => acc + i.prix * i.qte, 0);

  return (
    <CartContext.Provider value={{ panier, ajouter, supprimer, total }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() { return useContext(CartContext); }`,

  9:`// Plusieurs contexts imbriqués
import { createContext, useState, useContext } from 'react';

const ThemeContext = createContext(null);
const AuthContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Main />
      </AuthProvider>
    </ThemeProvider>
  );
}

function Main() {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);
  return <p>{theme} | {user ? user.email : 'Anonyme'}</p>;
}`,

  10:`// Architecture context complète
import { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext(null);

function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [user, setUser] = useState(null);
  const [langue, setLangue] = useState('fr');

  function toggleTheme() { setTheme(t => t === 'dark' ? 'light' : 'dark'); }

  function login(email) { setUser({ email, name: email.split('@')[0] }); }
  function logout() { setUser(null); }

  const value = { theme, toggleTheme, user, login, logout, langue, setLangue };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp doit être dans AppProvider');
  return ctx;
}

function Dashboard() {
  const { theme, toggleTheme, user, logout, langue } = useApp();
  return (
    <div>
      <button onClick={toggleTheme}>Mode {theme}</button>
      {user ? <><p>Bonjour {user.name}</p><button onClick={logout}>Déconnexion</button></> : <p>Non connecté</p>}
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
  a.download = 'r07-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
