// N11 — Sécurité & Production — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('helmet'))
      return '❌ Importez helmet avec require(\'helmet\') ou import helmet';
    if (!code.includes('app.use') && !code.includes('app.use(helmet'))
      return '❌ Utilisez app.use(helmet()) pour activer les en-têtes de sécurité';
    if (!code.includes('helmet()'))
      return '❌ Appelez helmet() comme une fonction : app.use(helmet())';
    return '✅ helmet() ajouté comme middleware — en-têtes de sécurité activés !';
  },
  2(code) {
    if (!code.includes('cors'))
      return '❌ Importez cors avec require(\'cors\')';
    if (!code.includes('origin'))
      return '❌ Configurez la whitelist avec l\'option origin: [...]';
    if (!code.includes('[') && !code.includes('origin'))
      return '❌ Définissez un tableau d\'origines autorisées';
    return '✅ cors() configuré avec whitelist d\'origines autorisées !';
  },
  3(code) {
    if (!code.includes('rateLimit') && !code.includes('rate-limit') && !code.includes('express-rate-limit'))
      return '❌ Utilisez express-rate-limit : require(\'express-rate-limit\')';
    if (!code.includes('windowMs'))
      return '❌ Définissez windowMs (ex: 15 * 60 * 1000 pour 15 minutes)';
    if (!code.includes('max'))
      return '❌ Définissez max (nombre de requêtes max par fenêtre)';
    if (!code.includes('app.use'))
      return '❌ Appliquez le rate limiter avec app.use()';
    return '✅ express-rate-limit configuré avec windowMs et max — protection DDoS active !';
  },
  4(code) {
    if (!code.includes('dotenv') && !code.includes('.config()'))
      return '❌ Chargez les variables d\'environnement avec require(\'dotenv\').config()';
    if (!code.includes('process.env.PORT') && !code.includes('process.env'))
      return '❌ Utilisez process.env.PORT pour lire le port depuis .env';
    return '✅ dotenv.config() + process.env.PORT — variables d\'environnement chargées !';
  },
  5(code) {
    if (!code.includes('asyncHandler'))
      return '❌ Nommez la fonction asyncHandler';
    if (!code.includes('Promise.resolve'))
      return '❌ Utilisez Promise.resolve(fn(req,res,next)) pour wrapper la fonction';
    if (!code.includes('.catch(next)'))
      return '❌ Chaînez .catch(next) pour propager les erreurs vers Express';
    return '✅ asyncHandler — wrapper try/catch automatique avec Promise.resolve().catch(next) !';
  },
  6(code) {
    const hasErrHandler = code.includes('(err, req, res, next)') || code.includes('err,req,res,next');
    if (!hasErrHandler)
      return '❌ Un error handler Express nécessite 4 paramètres : (err, req, res, next)';
    if (!code.includes('NODE_ENV') && !code.includes('isDev') && !code.includes('production'))
      return '❌ Vérifiez NODE_ENV (ou isDev) pour masquer les détails en production';
    if (!code.includes('500'))
      return '❌ Retournez le status 500 par défaut pour les erreurs serveur';
    return '✅ Error handler production-ready — stack masqué si NODE_ENV=production !';
  },
  7(code) {
    if (!code.includes('PORT'))
      return '❌ Incluez PORT dans votre .env.example';
    if (!code.includes('JWT_SECRET') && !code.includes('SECRET'))
      return '❌ Incluez JWT_SECRET ou un secret applicatif';
    if (!code.includes('NODE_ENV'))
      return '❌ Incluez NODE_ENV (development/production)';
    return '✅ .env.example bien structuré avec PORT, JWT_SECRET et NODE_ENV !';
  },
  8(code) {
    if (!code.includes('process.env'))
      return '❌ Vérifiez les variables avec process.env[key] ou process.env.KEY';
    if (!code.includes('process.exit') && !code.includes('exit(1)'))
      return '❌ Utilisez process.exit(1) si une variable requise est manquante';
    if (!code.includes('forEach') && !code.includes('for') && !code.includes('every'))
      return '❌ Itérez sur la liste des variables requises pour vérifier chacune';
    return '✅ Validation des variables d\'environnement au démarrage — exit(1) si manquantes !';
  },
  9(code) {
    if (!code.includes('X-Content-Type-Options') && !code.includes('nosniff'))
      return '❌ Ajoutez l\'en-tête X-Content-Type-Options: nosniff';
    if (!code.includes('X-Frame-Options') && !code.includes('DENY') && !code.includes('SAMEORIGIN'))
      return '❌ Ajoutez l\'en-tête X-Frame-Options: DENY ou SAMEORIGIN';
    if (!code.includes('setHeader') && !code.includes('set('))
      return '❌ Utilisez res.setHeader() ou res.set() pour définir les en-têtes';
    return '✅ En-têtes de sécurité manuels — X-Content-Type-Options et X-Frame-Options !';
  },
  10(code) {
    if (!code.includes('morgan'))
      return '❌ Importez morgan avec require(\'morgan\')';
    if (!code.includes('NODE_ENV') && !code.includes('isDev') && !code.includes('development'))
      return '❌ Vérifiez NODE_ENV pour activer morgan uniquement en développement';
    if (!code.includes('production') && !code.includes('!=='))
      return '❌ Excluez morgan en production (if NODE_ENV !== \'production\')';
    return '✅ morgan activé uniquement en développement — pas de logs en production !';
  }
};

const solutions = {
  1: `// EX1 — Ajouter helmet() à une app Express
const express = require('express');
const helmet  = require('helmet'); // npm install helmet

const app = express();

// helmet() configure automatiquement ~15 en-têtes HTTP de sécurité :
// Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, etc.
app.use(helmet());

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Serveur sécurisé avec helmet !' });
});

app.listen(3000);`,

  2: `// EX2 — Configurer cors() avec une whitelist
const express = require('express');
const cors    = require('cors'); // npm install cors
const app     = express();

// Whitelist des origines autorisées
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',   // Vite dev server
  'https://mon-domaine.com'
];

app.use(cors({
  origin: allowedOrigins,
  methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true  // Autoriser les cookies cross-origin
}));

app.use(express.json());
app.listen(3000);`,

  3: `// EX3 — Rate limiting avec express-rate-limit
const express   = require('express');
const rateLimit = require('express-rate-limit'); // npm install express-rate-limit
const app       = express();

// Limiter toutes les routes : 100 requêtes par 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes en ms
  max:      100,             // Nombre max de requêtes par IP
  standardHeaders: true,     // Retourner RateLimit-* headers
  legacyHeaders:   false,
  message: {
    success: false,
    error:   'Trop de requêtes depuis cette IP. Réessayez dans 15 minutes.'
  }
});

// Appliquer sur toutes les routes
app.use(limiter);

app.use(express.json());
app.get('/api/data', (req, res) => res.json({ data: 'ok' }));
app.listen(3000);`,

  4: `// EX4 — dotenv + process.env.PORT
// npm install dotenv

// IMPORTANT : require('dotenv').config() doit être en PREMIÈRE ligne
require('dotenv').config();

const express = require('express');
const app     = express();

// Lire le port depuis .env, fallback à 3000
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({
    status:  'ok',
    port:    PORT,
    env:     process.env.NODE_ENV || 'development',
    secret:  process.env.JWT_SECRET ? '***défini***' : 'NON DÉFINI'
  });
});

app.listen(PORT, () => {
  console.log(\`Serveur démarré sur http://localhost:\${PORT}\`);
});

// Fichier .env :
// PORT=3011
// NODE_ENV=development
// JWT_SECRET=super_secret_key`,

  5: `// EX5 — asyncHandler — wrapper async pour Express
// Évite les try/catch répétitifs dans chaque route async

const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Sans asyncHandler (verbeux) :
// app.get('/users', async (req, res, next) => {
//   try { const users = await User.find(); res.json(users); }
//   catch (err) { next(err); }
// });

// Avec asyncHandler (propre) :
const express = require('express');
const app     = express();

app.get('/users', asyncHandler(async (req, res) => {
  // Si cette ligne lève une erreur, .catch(next) la propage automatiquement
  const users = await Promise.resolve([{ id: 1, name: 'Alice' }]);
  res.json({ success: true, data: users });
}));

// Error handler pour attraper les erreurs propagées par next()
app.use((err, req, res, next) => {
  res.status(500).json({ success: false, error: err.message });
});`,

  6: `// EX6 — Error handler production-ready
require('dotenv').config();
const express = require('express');
const app     = express();
const isDev   = process.env.NODE_ENV !== 'production';

app.use(express.json());

// Route exemple qui lève une erreur
app.get('/crash', (req, res, next) => {
  next(new Error('Erreur simulée !'));
});

// ── Error handler : 4 paramètres OBLIGATOIRES (err, req, res, next) ─────────
app.use((err, req, res, next) => {
  // Logger l'erreur côté serveur (toujours, pas l'utilisateur)
  if (isDev) console.error(err.stack);

  // Utiliser le status défini sur l'erreur, sinon 500
  const status = err.status || err.statusCode || 500;

  res.status(status).json({
    success: false,
    // En développement : message complet pour debug
    // En production : message générique, jamais le stack trace
    error: isDev ? err.message : 'Erreur serveur interne'
  });
});

app.listen(3000);`,

  7: `# .env.example — Template à copier en .env
# NE PAS COMMITTER .env dans git — seulement .env.example

PORT=3011
NODE_ENV=development
JWT_SECRET=change_this_secret_in_production
JWT_EXPIRES_IN=7d
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
DB_PATH=./data/db.json`,

  8: `// EX8 — Valider les variables d'environnement au démarrage
require('dotenv').config();

// Liste des variables requises en production
const required = ['PORT', 'NODE_ENV', 'JWT_SECRET'];

// Vérifier chaque variable
required.forEach(key => {
  if (!process.env[key]) {
    console.error(\`❌ Variable d'environnement manquante : \${key}\`);
    console.error('   Copiez .env.example en .env et remplissez les valeurs.');
    process.exit(1); // Arrêter immédiatement le processus
  }
});

console.log('✅ Variables d\'environnement validées');

const express = require('express');
const app     = express();

const PORT = parseInt(process.env.PORT);
app.listen(PORT, () => console.log(\`Serveur sur http://localhost:\${PORT}\`));`,

  9: `// EX9 — En-têtes de sécurité manuels (sans helmet)
const express = require('express');
const app     = express();

// Middleware custom qui ajoute les en-têtes de sécurité
app.use((req, res, next) => {
  // Empêche le MIME sniffing des navigateurs
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Empêche le chargement dans un <iframe> (protection clickjacking)
  res.setHeader('X-Frame-Options', 'DENY');

  // (Bonus) Force HTTPS si disponible
  // res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

  // (Bonus) Referrer policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  next();
});

app.use(express.json());
app.get('/', (req, res) => res.json({ secured: true }));
app.listen(3000);`,

  10: `// EX10 — morgan conditionnel (dev uniquement)
require('dotenv').config();
const express = require('express');
const morgan  = require('morgan'); // npm install morgan
const app     = express();

const isDev = process.env.NODE_ENV !== 'production';

// morgan loggue chaque requête HTTP — inutile (et verbeux) en production
if (isDev) {
  app.use(morgan('dev'));
  // Format 'dev' : GET /api/users 200 12ms - 234b
}

// En production, utiliser un logger structuré (ex: winston, pino)
// if (!isDev) app.use(morgan('combined', { stream: logger.stream }));

app.use(express.json());

app.get('/test', (req, res) => {
  res.json({ env: process.env.NODE_ENV, logging: isDev ? 'morgan actif' : 'silencieux' });
});

app.listen(process.env.PORT || 3000);`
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
  const ext  = num === 7 ? '.env.example' : '.js';
  const blob = new Blob([solutions[num]], { type: 'text/plain' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = 'n11-exercice-' + num + '-solution' + ext;
  a.click();
  URL.revokeObjectURL(a.href);
}
