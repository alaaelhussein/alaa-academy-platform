// R10 — React Router — Exercices

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('BrowserRouter') && !code.includes('createBrowserRouter')) return '❌ Configurer BrowserRouter (ou createBrowserRouter)';
    if (!code.includes('Routes') && !code.includes('RouterProvider')) return '❌ Utiliser Routes pour définir les routes';
    return '✅ Configuration du router correcte !';
  },
  2(code) {
    if (!code.includes('Route') || !code.includes('path=')) return '❌ Définir des Route avec path=';
    if (!code.includes('element=')) return '❌ Utiliser element={<Composant />} pour chaque route';
    return '✅ Routes de base correctement définies !';
  },
  3(code) {
    if (!code.includes('Link') && !code.includes('NavLink')) return '❌ Utiliser Link ou NavLink pour la navigation';
    if (!code.includes('to=') && !code.includes('to ')) return '❌ Spécifier la destination avec to="..."';
    return '✅ Navigation avec Link/NavLink correcte !';
  },
  4(code) {
    if (!code.includes('useNavigate')) return '❌ Utiliser useNavigate pour la navigation programmatique';
    if (!code.match(/navigate\s*\(/)) return '❌ Appeler navigate("/chemin") pour naviguer';
    return '✅ Navigation programmatique avec useNavigate correcte !';
  },
  5(code) {
    if (!code.includes('useParams')) return '❌ Utiliser useParams pour récupérer les paramètres d\'URL';
    if (!code.match(/:\w+/) && !code.includes('params.')) return '❌ Définir un paramètre dynamique avec :nom dans le path';
    return '✅ Paramètres URL avec useParams correct !';
  },
  6(code) {
    if (!code.includes('useSearchParams')) return '❌ Utiliser useSearchParams pour la query string';
    if (!code.match(/searchParams\.get|setSearchParams/)) return '❌ Utiliser searchParams.get() et setSearchParams()';
    return '✅ Query string avec useSearchParams correcte !';
  },
  7(code) {
    if (!code.includes('Outlet')) return '❌ Utiliser <Outlet /> dans le layout pour les routes enfants';
    if (!code.match(/Route[^>]*>\s*<Route|<Route[^/]*>[\s\S]*?<Route/)) return '❌ Créer des routes imbriquées (Route enfant dans Route parent)';
    return '✅ Routes imbriquées avec Outlet correctes !';
  },
  8(code) {
    if (!code.includes('Navigate') && !code.includes('navigate(')) return '❌ Utiliser Navigate ou navigate() pour la redirection';
    if (!code.match(/user|auth|isLogged|authenticated/i)) return '❌ Vérifier l\'authentification avant d\'afficher la route';
    return '✅ Route protégée correctement implémentée !';
  },
  9(code) {
    if (!code.includes('useLocation')) return '❌ Utiliser useLocation pour lire l\'URL actuelle';
    if (!code.match(/pathname|location\./)) return '❌ Utiliser location.pathname ou location.search';
    return '✅ useLocation correctement utilisé !';
  },
  10(code) {
    if (!code.includes('Routes') && !code.includes('createBrowserRouter')) return '❌ Définir les routes avec Routes';
    if (!code.includes('Link') && !code.includes('NavLink') && !code.includes('useNavigate')) return '❌ Ajouter la navigation (Link, NavLink ou useNavigate)';
    if (!code.includes('useParams') && !code.includes('Outlet')) return '❌ Utiliser useParams ou Outlet pour les routes avancées';
    if (!code.includes('Navigate') && !code.match(/auth|protected|protected/i)) return '❌ Protéger au moins une route';
    return '✅ Application complète avec React Router !';
  },
};

const solutions = {
  1:`// Configuration de base du router
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Pages simples
function Home() { return <h1>Accueil</h1>; }
function About() { return <h1>À propos</h1>; }
function NotFound() { return <h1>404 — Page non trouvée</h1>; }`,

  2:`// Routes de base avec composants
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function Home()    { return <main><h1>🏠 Accueil</h1><p>Bienvenue sur notre site.</p></main>; }
function Blog()    { return <main><h1>📝 Blog</h1><p>Derniers articles.</p></main>; }
function Contact() { return <main><h1>📬 Contact</h1><p>Formulaire de contact.</p></main>; }
function NotFound(){ return <main><h1>🔍 404</h1><p>Page introuvable.</p></main>; }

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/blog"    element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*"        element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}`,

  3:`// Navigation avec Link et NavLink
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#161b22' }}>
      <Link to="/" style={{ color: '#61dafb', textDecoration: 'none' }}>Accueil</Link>
      <NavLink
        to="/blog"
        style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb', textDecoration: 'none', fontWeight: isActive ? '700' : '400' })}
      >
        Blog
      </NavLink>
      <NavLink
        to="/contact"
        style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb', textDecoration: 'none', fontWeight: isActive ? '700' : '400' })}
      >
        Contact
      </NavLink>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<p>Accueil</p>} />
        <Route path="/blog" element={<p>Blog</p>} />
        <Route path="/contact" element={<p>Contact</p>} />
      </Routes>
    </BrowserRouter>
  );
}`,

  4:`// Navigation programmatique avec useNavigate
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';

function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (email) {
      // Après login réussi
      navigate('/dashboard');
      // navigate(-1);             // retour arrière
      // navigate('/login', { replace: true }); // sans historique
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <button type="submit">Se connecter</button>
    </form>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => navigate('/')}>Retour accueil</button>
    </div>
  );
}`,

  5:`// Paramètres URL avec useParams
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

const articles = [
  { id: 1, titre: 'Introduction à React', contenu: 'React est une bibliothèque...' },
  { id: 2, titre: 'Les Hooks', contenu: 'useState et useEffect sont...' },
  { id: 3, titre: 'React Router', contenu: 'La navigation dans une SPA...' },
];

function ArticleList() {
  return (
    <ul>
      {articles.map(a => (
        <li key={a.id}><Link to={'/articles/' + a.id}>{a.titre}</Link></li>
      ))}
    </ul>
  );
}

function ArticleDetail() {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));
  if (!article) return <p>Article introuvable</p>;
  return (
    <div>
      <h2>{article.titre}</h2>
      <p>{article.contenu}</p>
      <Link to="/articles">← Retour à la liste</Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
      </Routes>
    </BrowserRouter>
  );
}`,

  6:`// Query string avec useSearchParams
import { BrowserRouter, Routes, Route, useSearchParams } from 'react-router-dom';

const ARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1, titre: 'Article ' + (i + 1), cat: i % 2 === 0 ? 'react' : 'js',
}));

function BlogList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1');
  const cat  = searchParams.get('cat') || 'tous';
  const PAR_PAGE = 5;

  const filtres = cat === 'tous' ? ARTICLES : ARTICLES.filter(a => a.cat === cat);
  const pagines = filtres.slice((page - 1) * PAR_PAGE, page * PAR_PAGE);

  return (
    <div>
      <select value={cat} onChange={e => setSearchParams({ page: 1, cat: e.target.value })}>
        <option value="tous">Tous</option>
        <option value="react">React</option>
        <option value="js">JavaScript</option>
      </select>
      <ul>{pagines.map(a => <li key={a.id}>{a.titre} ({a.cat})</li>)}</ul>
      <button disabled={page <= 1} onClick={() => setSearchParams({ page: page - 1, cat })}>← Précédent</button>
      <span> Page {page} </span>
      <button disabled={pagines.length < PAR_PAGE} onClick={() => setSearchParams({ page: page + 1, cat })}>Suivant →</button>
    </div>
  );
}`,

  7:`// Routes imbriquées avec Outlet
import { BrowserRouter, Routes, Route, Link, Outlet, NavLink } from 'react-router-dom';

// Layout principal
function Layout() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#161b22' }}>
        <NavLink to="/" end style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb' })}>Accueil</NavLink>
        <NavLink to="/blog" style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb' })}>Blog</NavLink>
        <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb' })}>À propos</NavLink>
      </nav>
      <main style={{ padding: '2rem' }}>
        <Outlet /> {/* ici s'affichent les routes enfants */}
      </main>
    </div>
  );
}

const posts = [{ slug: 'hooks', titre: 'Les Hooks React' }, { slug: 'router', titre: 'React Router' }];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<p>Bienvenue !</p>} />
          <Route path="about" element={<p>À propos</p>} />
          <Route path="blog">
            <Route index element={<ul>{posts.map(p => <li key={p.slug}><Link to={p.slug}>{p.titre}</Link></li>)}</ul>} />
            <Route path=":slug" element={<PostDetail posts={posts} />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function PostDetail({ posts }) {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug);
  return post ? <h2>{post.titre}</h2> : <p>Introuvable</p>;
}`,

  8:`// Routes protégées
import { BrowserRouter, Routes, Route, Navigate, Outlet, Link } from 'react-router-dom';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login  = (email) => setUser({ email, name: email.split('@')[0] });
  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

function useAuth() { return useContext(AuthContext); }

// Guard : redirige vers /login si non authentifié
function RequireAuth() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  return <button onClick={() => { login('alice@example.com'); navigate('/dashboard'); }}>Se connecter</button>;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<p>Dashboard privé</p>} />
            <Route path="/profile" element={<p>Profil privé</p>} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}`,

  9:`// useLocation — lire l'URL actuelle
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';

function Breadcrumb() {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  return (
    <nav style={{ fontSize: '0.85rem', color: '#8b949e', marginBottom: '1rem' }}>
      <Link to="/" style={{ color: '#61dafb' }}>Accueil</Link>
      {parts.map((part, i) => {
        const path = '/' + parts.slice(0, i + 1).join('/');
        return (
          <span key={path}>
            {' / '}
            <Link to={path} style={{ color: '#61dafb' }}>{part}</Link>
          </span>
        );
      })}
    </nav>
  );
}

function PageInfo() {
  const location = useLocation();
  return (
    <div>
      <Breadcrumb />
      <p>Chemin : {location.pathname}</p>
      <p>Recherche : {location.search || '—'}</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
        <Link to="/">Accueil</Link>
        <Link to="/blog/react">Blog / React</Link>
      </nav>
      <Routes>
        <Route path="/*" element={<PageInfo />} />
      </Routes>
    </BrowserRouter>
  );
}`,

  10:`// Application complète avec React Router
import { BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate, Navigate, Outlet } from 'react-router-dom';
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  return (
    <AuthContext.Provider value={{ user, login: (u) => setUser(u), logout: () => setUser(null) }}>
      {children}
    </AuthContext.Provider>
  );
}
function useAuth() { return useContext(AuthContext); }
function RequireAuth() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

const PRODUITS = [
  { id: 1, nom: 'React Pro', prix: 49 },
  { id: 2, nom: 'Vue Avancé', prix: 39 },
  { id: 3, nom: 'Node Master', prix: 59 },
];

function Layout() {
  const { user, logout } = useAuth();
  return (
    <div>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#161b22', alignItems: 'center' }}>
        <NavLink to="/" end style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb' })}>Accueil</NavLink>
        <NavLink to="/produits" style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb' })}>Produits</NavLink>
        {user ? (
          <>
            <NavLink to="/dashboard" style={({ isActive }) => ({ color: isActive ? '#fff' : '#61dafb' })}>Dashboard</NavLink>
            <button onClick={logout} style={{ marginLeft: 'auto', background: 'none', border: '1px solid #f85149', color: '#f85149', borderRadius: '6px', padding: '0.2rem 0.7rem', cursor: 'pointer' }}>Déconnexion</button>
          </>
        ) : (
          <NavLink to="/login" style={{ marginLeft: 'auto', color: '#61dafb' }}>Connexion</NavLink>
        )}
      </nav>
      <main style={{ padding: '2rem' }}><Outlet /></main>
    </div>
  );
}

function Home() { return <h1>🏠 Bienvenue !</h1>; }
function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  return <button onClick={() => { login({ name: 'Alice' }); navigate('/dashboard'); }}>Se connecter</button>;
}
function Dashboard() {
  const { user } = useAuth();
  return <h1>Dashboard — {user?.name}</h1>;
}
function ProduitList() {
  return <ul>{PRODUITS.map(p => <li key={p.id}><Link to={'/produits/' + p.id}>{p.nom}</Link></li>)}</ul>;
}
function ProduitDetail() {
  const { id } = useParams();
  const produit = PRODUITS.find(p => p.id === parseInt(id));
  return produit ? <div><h2>{produit.nom}</h2><p>{produit.prix}€</p><Link to="/produits">← Retour</Link></div> : <p>Introuvable</p>;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="produits" element={<ProduitList />} />
            <Route path="produits/:id" element={<ProduitDetail />} />
            <Route element={<RequireAuth />}>
              <Route path="dashboard" element={<Dashboard />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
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
  a.download = 'r10-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
