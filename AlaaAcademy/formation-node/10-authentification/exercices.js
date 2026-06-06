// N10 — Authentification JWT — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('jwt.sign'))
      return '❌ Utilisez jwt.sign() pour créer un token';
    if (!code.includes('secret') && !code.includes('SECRET') && !code.includes('JWT_SECRET'))
      return '❌ Fournissez un secret (2ème argument de jwt.sign)';
    return '✅ jwt.sign avec payload et secret — token créé !';
  },
  2(code) {
    if (!code.includes('jwt.verify'))
      return '❌ Utilisez jwt.verify() pour valider le token';
    return '✅ jwt.verify utilisé correctement !';
  },
  3(code) {
    if (!code.includes('bcrypt.hash'))
      return '❌ Utilisez bcrypt.hash() pour hacher le mot de passe';
    if (!code.includes('await') && !code.includes('.then'))
      return '❌ bcrypt.hash est asynchrone — utilisez await ou .then()';
    return '✅ bcrypt.hash avec await — hachage sécurisé !';
  },
  4(code) {
    if (!code.includes('bcrypt.compare'))
      return '❌ Utilisez bcrypt.compare() pour vérifier le mot de passe';
    return '✅ bcrypt.compare utilisé pour vérifier le mot de passe !';
  },
  5(code) {
    if (!code.includes('authorization'))
      return '❌ Lisez req.headers.authorization pour extraire le token';
    if (!code.includes('Bearer'))
      return '❌ Vérifiez le format "Bearer <token>" dans le header';
    if (!code.includes('jwt.verify'))
      return '❌ Vérifiez le token avec jwt.verify()';
    if (!code.includes('next()'))
      return '❌ Appelez next() si le token est valide';
    return '✅ Middleware verifyToken complet — auth sécurisée !';
  },
  6(code) {
    if (!code.includes('login'))
      return '❌ La route doit être nommée login (ex: /auth/login)';
    if (!code.includes('jwt.sign'))
      return '❌ Retournez un JWT avec jwt.sign après vérification';
    if (!code.includes('bcrypt.compare'))
      return '❌ Vérifiez le mot de passe avec bcrypt.compare';
    return '✅ Route login avec bcrypt.compare + jwt.sign — parfait !';
  },
  7(code) {
    if (!code.includes('verifyToken') && !(code.includes('(req, res, next)') && code.includes('jwt.verify')))
      return '❌ Utilisez verifyToken comme middleware (ou définissez-le avec jwt.verify + next())';
    return '✅ Route protégée avec middleware d\'authentification !';
  },
  8(code) {
    if (!code.includes('req.user'))
      return '❌ Accédez à req.user pour récupérer les données du token';
    if (!code.includes('userId') && !code.includes('id'))
      return '❌ Extrayez userId (ou id) depuis req.user';
    return '✅ userId extrait depuis req.user — super !';
  },
  9(code) {
    if (!code.includes('TokenExpiredError') && !(code.includes('catch') && code.includes('401')))
      return '❌ Gérez TokenExpiredError (ou retournez 401 dans le catch)';
    return '✅ Gestion de l\'expiration du token — robuste !';
  },
  10(code) {
    if (!code.includes('jwt.sign'))
      return '❌ Manque jwt.sign pour créer les tokens';
    if (!code.includes('bcrypt.hash'))
      return '❌ Manque bcrypt.hash pour hacher les mots de passe';
    if (!code.includes('authorization'))
      return '❌ Manque la vérification du header Authorization';
    if (code.length <= 300)
      return '❌ Le système auth est trop court — écrivez un code plus complet (> 300 caractères)';
    return '✅ Système d\'authentification complet — excellent travail !';
  }
};

const solutions = {
  1: `// EX1 — jwt.sign avec payload
const jwt = require('jsonwebtoken');

const payload = {
  userId: '42',
  email: 'alice@example.com',
  name: 'Alice'
};

const secret = process.env.JWT_SECRET || 'mon-secret-dev';

const token = jwt.sign(payload, secret, { expiresIn: '7d' });
console.log('Token créé :', token.substring(0, 30) + '...');`,

  2: `// EX2 — jwt.verify pour valider un token
const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'mon-secret-dev';

// Supposons un token reçu dans req.headers.authorization
const token = 'votre_token_ici';

try {
  const decoded = jwt.verify(token, secret);
  console.log('Token valide, payload :', decoded);
  console.log('UserId :', decoded.userId);
  console.log('Expire le :', new Date(decoded.exp * 1000).toLocaleString());
} catch (err) {
  console.error('Token invalide :', err.message);
}`,

  3: `// EX3 — bcrypt.hash pour sécuriser un mot de passe
const bcrypt = require('bcryptjs');

async function hashMotDePasse(motDePasse) {
  // 10 salt rounds = bon équilibre sécurité/performance
  const hash = await bcrypt.hash(motDePasse, 10);
  console.log('Hash généré :', hash);
  return hash;
}

hashMotDePasse('MonMotDePasse123!');`,

  4: `// EX4 — bcrypt.compare pour vérifier un mot de passe
const bcrypt = require('bcryptjs');

async function verifier(motDePasse, hashStocke) {
  const valide = await bcrypt.compare(motDePasse, hashStocke);
  if (valide) {
    console.log('✅ Mot de passe correct');
  } else {
    console.log('❌ Mot de passe incorrect');
  }
  return valide;
}

// Utilisation
const hash = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';
verifier('MonMotDePasse123!', hash);`,

  5: `// EX5 — Middleware verifyToken complet
const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Token manquant. Format: Authorization: Bearer <token>'
    });
  }

  const token = authHeader.slice(7);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    req.user = decoded;
    next();
  } catch (err) {
    const msg = err.name === 'TokenExpiredError' ? 'Token expiré' : 'Token invalide';
    res.status(401).json({ success: false, error: msg });
  }
}

module.exports = verifyToken;`,

  6: `// EX6 — Route login retournant un JWT
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Utilisateurs fictifs pour l'exemple
const users = [
  { id: '1', email: 'alice@example.com', passwordHash: '$2a$10$...', name: 'Alice' }
];

router.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, error: 'email et password requis' });

  const user = users.find(u => u.email === email);
  if (!user)
    return res.status(401).json({ success: false, error: 'Email ou mot de passe incorrect' });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid)
    return res.status(401).json({ success: false, error: 'Email ou mot de passe incorrect' });

  const token = jwt.sign(
    { userId: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET || 'dev-secret',
    { expiresIn: '7d' }
  );

  res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email } });
});`,

  7: `// EX7 — Route protégée avec verifyToken
const express = require('express');
const jwt = require('jsonwebtoken');

// Middleware verifyToken
function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ success: false, error: 'Token manquant' });
  try {
    req.user = jwt.verify(auth.slice(7), process.env.JWT_SECRET || 'dev-secret');
    next();
  } catch (e) {
    res.status(401).json({ success: false, error: 'Token invalide' });
  }
}

const app = express();
app.use(express.json());

// Route protégée — verifyToken en middleware
app.get('/auth/profile', verifyToken, (req, res) => {
  res.json({ success: true, user: req.user });
});`,

  8: `// EX8 — Extraire userId depuis req.user
function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ success: false, error: 'Token manquant' });
  try {
    req.user = jwt.verify(auth.slice(7), process.env.JWT_SECRET || 'dev-secret');
    next();
  } catch { res.status(401).json({ success: false, error: 'Token invalide' }); }
}

// Dans un handler protégé
app.get('/api/mes-commandes', verifyToken, async (req, res) => {
  const { userId, email, name } = req.user; // extrait du token JWT
  console.log('Requête pour userId :', userId);
  // Récupérer les commandes de cet utilisateur
  const commandes = await Commande.findByUserId(userId);
  res.json({ success: true, userId, commandes });
});`,

  9: `// EX9 — Gestion de TokenExpiredError
const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ success: false, error: 'Token manquant' });

  const token = auth.slice(7);
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    next();
  } catch (err) {
    // Gestion précise selon le type d'erreur
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Session expirée — veuillez vous reconnecter',
        code: 'TOKEN_EXPIRED'
      });
    }
    return res.status(401).json({
      success: false,
      error: 'Token invalide',
      code: 'TOKEN_INVALID'
    });
  }
}`,

  10: `// EX10 — Système d'authentification complet
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-prod';
let users = [];

// Middleware auth
function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ success: false, error: 'Token manquant' });
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET);
    next();
  } catch (e) {
    const msg = e.name === 'TokenExpiredError' ? 'Token expiré' : 'Token invalide';
    res.status(401).json({ success: false, error: msg });
  }
}

// Route register
async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ success: false, error: 'Champs requis' });
  if (users.find(u => u.email === email))
    return res.status(409).json({ success: false, error: 'Email déjà utilisé' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: Date.now().toString(), name, email, passwordHash };
  users.push(user);
  const token = jwt.sign({ userId: user.id, email, name }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ success: true, token, user: { id: user.id, name, email } });
}

// Route login
async function login(req, res) {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ success: false, error: 'Identifiants invalides' });
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ success: false, error: 'Identifiants invalides' });
  const token = jwt.sign({ userId: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email } });
}`
};

function valider(num) {
  const code = document.getElementById('ed' + num).value.trim();
  if (!code) { show(num, '❌ Éditeur vide — écrivez du code !', false); return; }
  const msg = validations[num](code);
  show(num, msg, msg.startsWith('✅'));
}

function solution(num) {
  document.getElementById('ed' + num).value = solutions[num];
  show(num, '💡 Solution affichée — étudiez-la puis réessayez !', true);
}

function telecharger(num) {
  const blob = new Blob([solutions[num]], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'n10-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
