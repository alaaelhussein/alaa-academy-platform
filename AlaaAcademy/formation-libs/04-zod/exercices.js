// L04 — Zod — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('z.string'))
      return '❌ Utilisez z.string() comme base du schéma';
    if (!code.includes('.min') && !code.includes('.max'))
      return '❌ Ajoutez .min(3) et .max(50) pour limiter la longueur';
    if (!code.includes('.min(3') && !code.includes('.min( 3'))
      return '❌ La longueur minimum doit être 3 (utilisez .min(3))';
    return '✅ Schéma de validation nom d\'utilisateur — parfait !';
  },
  2(code) {
    if (!code.includes('z.string'))
      return '❌ Utilisez z.string() comme base';
    if (!code.includes('.email'))
      return '❌ Ajoutez .email() pour valider le format d\'email';
    return '✅ Validation email avec z.string().email() — correct !';
  },
  3(code) {
    if (!code.includes('z.number'))
      return '❌ Utilisez z.number() pour valider un nombre';
    if (!code.includes('.min') || !code.includes('.max'))
      return '❌ Ajoutez .min(0) et .max(100) pour borner le score';
    return '✅ Validation de score avec z.number().min().max() — bien !';
  },
  4(code) {
    if (!code.includes('z.object'))
      return '❌ Utilisez z.object({}) pour définir un schéma d\'objet';
    if (!code.includes('z.string') && !code.includes('z.number'))
      return '❌ Définissez les propriétés avec z.string(), z.number()...';
    return '✅ Schéma z.object() avec propriétés typées — excellent !';
  },
  5(code) {
    if (!code.includes('.optional') && !code.includes('.nullable'))
      return '❌ Utilisez .optional() ou .nullable() selon le besoin';
    if (!code.includes('.optional'))
      return '❌ Montrez aussi l\'usage de .optional() (valeur peut être undefined)';
    if (!code.includes('.nullable'))
      return '❌ Montrez aussi l\'usage de .nullable() (valeur peut être null)';
    return '✅ Différence .optional() vs .nullable() bien comprise !';
  },
  6(code) {
    if (!code.includes('safeParse'))
      return '❌ Utilisez .safeParse() pour valider sans lever d\'exception';
    if (!code.includes('.success') && !code.includes('result.success') && !code.includes('if (') && !code.includes('if('))
      return '❌ Vérifiez result.success pour savoir si la validation a réussi';
    return '✅ safeParse avec vérification du résultat — bonne pratique !';
  },
  7(code) {
    if (!code.includes('z.array'))
      return '❌ Utilisez z.array() pour valider un tableau';
    if (!code.includes('z.string') && !code.includes('z.number') && !code.includes('z.object'))
      return '❌ Précisez le type des éléments : z.array(z.string()) par exemple';
    return '✅ Validation de tableau avec z.array() — parfait !';
  },
  8(code) {
    if (!code.includes('.refine'))
      return '❌ Utilisez .refine() pour ajouter une validation personnalisée';
    if (!code.includes('=>') && !code.includes('function'))
      return '❌ Passez une fonction de validation à .refine(val => condition)';
    return '✅ Validation personnalisée avec .refine() — maîtrise avancée !';
  },
  9(code) {
    if (!code.includes('.transform'))
      return '❌ Utilisez .transform() pour normaliser les données à la validation';
    if (!code.includes('=>'))
      return '❌ Passez une fonction de transformation : .transform(val => ...)';
    return '✅ Transformation des données avec .transform() — excellent !';
  },
  10(code) {
    if (!code.includes('z.object'))
      return '❌ Créez un schéma z.object() complet pour le formulaire';
    if (!code.includes('.email'))
      return '❌ Validez l\'email avec .email()';
    if (!code.includes('.refine'))
      return '❌ Utilisez .refine() pour vérifier la concordance des mots de passe';
    if (!code.includes('safeParse'))
      return '❌ Utilisez .safeParse() pour afficher les erreurs sans crash';
    return '✅ Schéma complet avec .refine() et safeParse — maîtrise totale de Zod !';
  }
};

const solutions = {
  1: `// EX1 — Valider un nom d'utilisateur
const { z } = Zod;

const UsernameSchema = z.string()
  .min(3, 'Minimum 3 caractères')
  .max(50, 'Maximum 50 caractères')
  .regex(/^[a-zA-Z0-9_]+$/, 'Lettres, chiffres et _ seulement');

// Tests
console.log(UsernameSchema.safeParse('alice').success); // ✅ true
console.log(UsernameSchema.safeParse('al').success);    // ❌ false (trop court)
console.log(UsernameSchema.safeParse('alice dupont').success); // ❌ false (espace)

const result = UsernameSchema.safeParse('alice123');
if (result.success) {
  console.log('Nom valide :', result.data);
} else {
  result.error.issues.forEach(i => console.log('❌', i.message));
}`,

  2: `// EX2 — Valider une adresse email
const { z } = Zod;

const EmailSchema = z.string()
  .email('Format d\'email invalide')
  .toLowerCase(); // Normaliser

// Tests
const emails = ['alice@example.com', 'ALICE@TEST.FR', 'pas-un-email', '@test.com'];

emails.forEach(email => {
  const result = EmailSchema.safeParse(email);
  if (result.success) {
    console.log('✅', email, '→', result.data);
  } else {
    console.log('❌', email, ':', result.error.issues[0].message);
  }
});`,

  3: `// EX3 — Valider un score entre 0 et 100
const { z } = Zod;

const ScoreSchema = z.number()
  .min(0, 'Le score ne peut pas être négatif')
  .max(100, 'Le score ne peut pas dépasser 100')
  .int('Le score doit être un nombre entier');

// Tests
[0, 50, 100, -1, 101, 75.5].forEach(score => {
  const result = ScoreSchema.safeParse(score);
  if (result.success) {
    console.log('✅ Score valide :', result.data);
  } else {
    console.log('❌ Score', score, ':', result.error.issues[0].message);
  }
});`,

  4: `// EX4 — Schéma utilisateur avec z.object()
const { z } = Zod;

const UserSchema = z.object({
  id:    z.number().int().positive(),
  nom:   z.string().min(2).max(50),
  email: z.string().email(),
  age:   z.number().min(0).max(120).optional(),
  role:  z.enum(['admin', 'user', 'moderateur']).default('user'),
});

// Valider un utilisateur valide
const result1 = UserSchema.safeParse({
  id: 1,
  nom: 'Alice Dupont',
  email: 'alice@example.com',
  role: 'admin'
});
console.log('Valide :', result1.success, result1.success ? result1.data : '');

// Valider un utilisateur invalide
const result2 = UserSchema.safeParse({
  id: -1,        // ❌ doit être positif
  nom: 'A',      // ❌ trop court
  email: 'pas-email', // ❌ format invalide
});
console.log('Erreurs :');
result2.error?.issues.forEach(i => console.log('  -', i.path.join('.'), ':', i.message));`,

  5: `// EX5 — .optional() vs .nullable()
const { z } = Zod;

// .optional() — la valeur peut être undefined (champ absent)
const PrenomSchema = z.string().optional();
console.log('=== .optional() ===');
console.log(PrenomSchema.safeParse('Alice').success);    // ✅ string présente
console.log(PrenomSchema.safeParse(undefined).success);  // ✅ undefined OK
console.log(PrenomSchema.safeParse(null).success);       // ❌ null non accepté

// .nullable() — la valeur peut être null (champ explicitement vide)
const BioSchema = z.string().nullable();
console.log('=== .nullable() ===');
console.log(BioSchema.safeParse('Dev passionné').success); // ✅
console.log(BioSchema.safeParse(null).success);             // ✅ null OK
console.log(BioSchema.safeParse(undefined).success);        // ❌ undefined non accepté

// Combinaison : accepter string, null ET undefined
const DescriptionSchema = z.string().optional().nullable();
console.log('=== .optional().nullable() ===');
console.log(DescriptionSchema.safeParse('texte').success);    // ✅
console.log(DescriptionSchema.safeParse(null).success);       // ✅
console.log(DescriptionSchema.safeParse(undefined).success);  // ✅`,

  6: `// EX6 — .safeParse() pour afficher les erreurs
const { z } = Zod;

const ProfilSchema = z.object({
  nom:   z.string().min(2, 'Nom trop court'),
  email: z.string().email('Email invalide'),
  age:   z.number().min(0).max(120),
});

const donnees = {
  nom:   'A',              // ❌ trop court
  email: 'pas-un-email',  // ❌ format invalide
  age:   150,              // ❌ dépasse 120
};

const result = ProfilSchema.safeParse(donnees);

if (result.success) {
  console.log('✅ Données valides :', result.data);
} else {
  console.log('❌ Validation échouée :');
  // Grouper les erreurs par champ
  const erreurs = {};
  result.error.issues.forEach(issue => {
    const champ = issue.path[0] || 'général';
    erreurs[champ] = issue.message;
    console.log('  •', champ, ':', issue.message);
  });
  console.log('Objet erreurs :', erreurs);
}`,

  7: `// EX7 — z.array() pour valider un tableau
const { z } = Zod;

// Tableau de strings
const TagsSchema = z.array(z.string().min(1)).min(1).max(5);

console.log('=== Tableau de tags ===');
console.log(TagsSchema.safeParse(['js', 'css', 'html']).success); // ✅
console.log(TagsSchema.safeParse([]).success);    // ❌ min 1 élément
console.log(TagsSchema.safeParse(['', 'ok']).success); // ❌ string vide

// Tableau d'objets
const ProduitsSchema = z.array(z.object({
  id:  z.number(),
  nom: z.string(),
})).nonempty('Panier vide !');

const result = ProduitsSchema.safeParse([
  { id: 1, nom: 'Laptop' },
  { id: 2, nom: 'Souris' }
]);
console.log('Produits valides :', result.success, result.success ? result.data.length + ' produits' : result.error.issues[0].message);`,

  8: `// EX8 — .refine() pour validation personnalisée
const { z } = Zod;

// Refine simple — vérifier une règle métier
const AgeAdulteSchema = z.number()
  .min(0)
  .max(120)
  .refine(val => val >= 18, 'Doit être majeur (18 ans minimum)');

console.log(AgeAdulteSchema.safeParse(20).success); // ✅
console.log(AgeAdulteSchema.safeParse(16).success); // ❌
console.log(AgeAdulteSchema.safeParse(16).error?.issues[0].message);

// Refine sur objet — passwords doivent correspondre
const InscriptionSchema = z.object({
  motDePasse:        z.string().min(8),
  confirmMotDePasse: z.string(),
}).refine(
  data => data.motDePasse === data.confirmMotDePasse,
  {
    message: 'Les mots de passe ne correspondent pas',
    path: ['confirmMotDePasse'],
  }
);

console.log(InscriptionSchema.safeParse({
  motDePasse: 'motdepasse123',
  confirmMotDePasse: 'motdepasse123'
}).success); // ✅

console.log(InscriptionSchema.safeParse({
  motDePasse: 'motdepasse123',
  confirmMotDePasse: 'different'
}).success); // ❌`,

  9: `// EX9 — .transform() pour normaliser les données
const { z } = Zod;

// Normaliser un email (trim + lowercase)
const EmailSchema = z.string()
  .email()
  .transform(val => val.toLowerCase().trim());

console.log(EmailSchema.parse('  ALICE@EXAMPLE.COM  ')); // 'alice@example.com'

// Transformer un string en nombre
const PrixSchema = z.string()
  .regex(/^\d+(\.\d{1,2})?$/, 'Format prix invalide')
  .transform(val => parseFloat(val));

console.log(PrixSchema.parse('19.99')); // 19.99 (number, pas string)

// Normaliser un objet complet
const UserInputSchema = z.object({
  nom:   z.string().transform(v => v.trim()),
  email: z.string().email().transform(v => v.toLowerCase()),
  tags:  z.array(z.string()).transform(arr => arr.map(t => t.toLowerCase())),
});

const result = UserInputSchema.parse({
  nom:   '  Alice  ',
  email: 'ALICE@EXAMPLE.COM',
  tags:  ['JavaScript', 'CSS'],
});
console.log(result);
// { nom: 'Alice', email: 'alice@example.com', tags: ['javascript', 'css'] }`,

  10: `// EX10 — Schéma complet d'inscription avec refine + safeParse
const { z } = Zod;

const InscriptionSchema = z.object({
  nom:               z.string({ required_error: 'Le nom est requis' })
                       .min(2, 'Nom trop court (min 2 caractères)')
                       .max(50, 'Nom trop long (max 50 caractères)'),
  email:             z.string({ required_error: 'L\'email est requis' })
                       .email('Adresse email invalide'),
  motDePasse:        z.string()
                       .min(8, 'Mot de passe trop court (min 8 caractères)')
                       .regex(/[A-Z]/, 'Doit contenir au moins une majuscule')
                       .regex(/[0-9]/, 'Doit contenir au moins un chiffre'),
  confirmMotDePasse: z.string(),
  age:               z.number().min(16, 'Doit avoir au moins 16 ans').max(120).optional(),
  bio:               z.string().max(200, 'Bio trop longue (max 200 chars)').optional(),
}).refine(
  data => data.motDePasse === data.confirmMotDePasse,
  { message: 'Les mots de passe ne correspondent pas', path: ['confirmMotDePasse'] }
);

// Tester avec des données invalides
const result = InscriptionSchema.safeParse({
  nom:               'A',
  email:             'pasunemail',
  motDePasse:        'court',
  confirmMotDePasse: 'different',
  age:               15,
});

if (result.success) {
  console.log('✅ Inscription valide :', result.data);
} else {
  console.log('❌ Erreurs de validation :');
  result.error.issues.forEach(issue => {
    console.log('  •', issue.path.join('.') || 'général', ':', issue.message);
  });
}

// Tester avec des données valides
const valide = InscriptionSchema.safeParse({
  nom:               'Alice Dupont',
  email:             'alice@example.com',
  motDePasse:        'MonMotDePasse1',
  confirmMotDePasse: 'MonMotDePasse1',
  age:               25,
});
console.log('Données valides :', valide.success); // true`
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
  a.download = 'l04-exercice-' + num + '-solution.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
