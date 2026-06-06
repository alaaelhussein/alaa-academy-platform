// R05 — Événements & Formulaires — Exercices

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
    if (!code.includes('onClick')) return '❌ Utiliser onClick pour gérer le clic';
    if (!code.match(/onClick=\{/)) return '❌ Syntaxe : onClick={maFonction} ou onClick={() => ...}';
    return '✅ Gestionnaire onClick correct !';
  },
  2(code) {
    if (!code.includes('onChange')) return '❌ Utiliser onChange pour synchroniser le champ';
    if (!code.includes('value=')) return '❌ Lier le champ au state avec value={...}';
    if (!code.match(/e\.target\.value/)) return '❌ Lire la valeur avec e.target.value';
    return '✅ Input contrôlé correct !';
  },
  3(code) {
    if (!code.includes('onSubmit')) return '❌ Utiliser onSubmit sur le <form>';
    if (!code.includes('preventDefault')) return '❌ Appeler e.preventDefault() pour éviter le rechargement';
    return '✅ Soumission de formulaire avec preventDefault correct !';
  },
  4(code) {
    if (!code.includes('onChange')) return '❌ Utiliser onChange pour le select';
    if (!code.includes('<select') && !code.includes('<option')) return '❌ Utiliser un <select> avec des <option>';
    if (!code.includes('value=')) return '❌ Lier le select au state avec value={...}';
    return '✅ Select contrôlé correct !';
  },
  5(code) {
    if (!code.includes('checked=')) return '❌ Utiliser checked={...} pour la checkbox';
    if (!code.match(/e\.target\.checked/)) return '❌ Lire la valeur checkbox avec e.target.checked';
    return '✅ Checkbox contrôlée correct !';
  },
  6(code) {
    if (!code.includes('onFocus') && !code.includes('onBlur')) return '❌ Utiliser onFocus et/ou onBlur pour les événements de focus';
    return '✅ Événements onFocus/onBlur corrects !';
  },
  7(code) {
    if (!code.match(/\{[^}]*&&[^}]*span|p|div/)) return '❌ Afficher les messages d\'erreur conditionnellement avec && ou ternaire';
    if (!code.match(/err|valid|error/i)) return '❌ Stocker l\'état de validation dans une variable';
    return '✅ Affichage des erreurs de validation correct !';
  },
  8(code) {
    if (!code.includes('name=')) return '❌ Utiliser l\'attribut name= sur chaque champ';
    if (!code.match(/e\.target\.name|target\.\[/)) return '❌ Utiliser e.target.name pour identifier le champ dans un handler générique';
    if (!code.includes('...')) return '❌ Utiliser le spread operator pour mettre à jour l\'objet form';
    return '✅ Handler générique avec e.target.name correct !';
  },
  9(code) {
    if (!code.includes('disabled=') && !code.match(/disabled\s*=/)) return '❌ Désactiver le bouton submit avec disabled={condition}';
    if (!code.includes('required') && !code.match(/\.length\s*[<>=]/)) return '❌ Valider les champs requis';
    return '✅ Bouton submit désactivé selon la validation correct !';
  },
  10(code) {
    if (!code.includes('onSubmit')) return '❌ Utiliser onSubmit pour la soumission';
    if (!code.includes('preventDefault')) return '❌ Appeler e.preventDefault()';
    if (!code.match(/err|valid/i)) return '❌ Valider les champs avant soumission';
    if (!code.match(/setForm|reset/i)) return '❌ Réinitialiser le formulaire après soumission réussie';
    return '✅ Formulaire complet avec validation et reset correct !';
  },
};

const solutions = {
  1: `// Gestionnaire onClick
import { useState } from 'react';

function BoutonCompteur() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(prev => prev + 1);
  }

  function handleClickDroit(e) {
    e.preventDefault();
    setCount(prev => prev - 1);
  }

  return (
    <div>
      <p>Clics : {count}</p>
      <button onClick={handleClick}>Clic gauche (+1)</button>
      <button onContextMenu={handleClickDroit}>Clic droit (-1)</button>
    </div>
  );
}`,

  2: `// Input contrôlé
import { useState } from 'react';

function ChampsControlles() {
  const [texte, setTexte] = useState('');

  return (
    <div>
      <input
        type="text"
        value={texte}
        onChange={e => setTexte(e.target.value)}
        placeholder="Tapez quelque chose..."
      />
      <p>Saisi : {texte}</p>
      <p>Longueur : {texte.length} caractères</p>
      <p>Majuscules : {texte.toUpperCase()}</p>
    </div>
  );
}`,

  3: `// Soumission de formulaire
import { useState } from 'react';

function FormContact() {
  const [nom, setNom] = useState('');
  const [message, setMessage] = useState('');
  const [envoye, setEnvoye] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Soumis :', { nom, message });
    setEnvoye(true);
  }

  if (envoye) return <p>✅ Message envoyé de la part de {nom} !</p>;

  return (
    <form onSubmit={handleSubmit}>
      <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" required />
      <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Message" required />
      <button type="submit">Envoyer</button>
    </form>
  );
}`,

  4: `// Select contrôlé
import { useState } from 'react';

function SelectLanguage() {
  const [langue, setLangue] = useState('fr');

  const langues = [
    { code: 'fr', label: '🇫🇷 Français' },
    { code: 'en', label: '🇬🇧 Anglais' },
    { code: 'es', label: '🇪🇸 Espagnol' },
    { code: 'de', label: '🇩🇪 Allemand' },
  ];

  return (
    <div>
      <select value={langue} onChange={e => setLangue(e.target.value)}>
        {langues.map(l => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
      <p>Langue sélectionnée : {langue}</p>
    </div>
  );
}`,

  5: `// Checkbox contrôlée
import { useState } from 'react';

function CheckboxList() {
  const [newsletter, setNewsletter] = useState(false);
  const [cgu, setCgu] = useState(false);
  const [notifs, setNotifs] = useState(false);

  const peutSouscrire = cgu;

  return (
    <div>
      <label>
        <input type="checkbox" checked={newsletter} onChange={e => setNewsletter(e.target.checked)} />
        &nbsp;Recevoir la newsletter
      </label>
      <label>
        <input type="checkbox" checked={notifs} onChange={e => setNotifs(e.target.checked)} />
        &nbsp;Notifications push
      </label>
      <label>
        <input type="checkbox" checked={cgu} onChange={e => setCgu(e.target.checked)} />
        &nbsp;J'accepte les CGU (obligatoire)
      </label>
      <button disabled={!peutSouscrire}>S'inscrire</button>
    </div>
  );
}`,

  6: `// onFocus et onBlur
import { useState } from 'react';

function ChampAvecFocus() {
  const [actif, setActif] = useState(false);
  const [valeur, setValeur] = useState('');
  const [visite, setVisite] = useState(false);

  return (
    <div>
      <label style={{ color: actif ? '#61dafb' : '#8b949e' }}>
        Nom d'utilisateur
      </label>
      <input
        value={valeur}
        onChange={e => setValeur(e.target.value)}
        onFocus={() => setActif(true)}
        onBlur={() => { setActif(false); setVisite(true); }}
        style={{
          border: '2px solid ' + (actif ? '#61dafb' : visite && !valeur ? '#f85149' : '#30363d'),
          outline: 'none', padding: '0.5rem', borderRadius: '8px',
          background: '#161b22', color: '#e6edf3', width: '100%'
        }}
        placeholder="Votre nom..."
      />
      {visite && !valeur && <span style={{ color: '#f85149', fontSize: '0.8rem' }}>Champ requis</span>}
    </div>
  );
}`,

  7: `// Validation avec affichage d'erreurs
import { useState } from 'react';

function FormValidation() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const errEmail = email && !email.includes('@') ? 'Email invalide' : '';
  const errPassword = password && password.length < 8 ? 'Min 8 caractères' : '';
  const formulaireValide = email.includes('@') && password.length >= 8;

  return (
    <form onSubmit={e => { e.preventDefault(); alert('✅ Valide !'); }}>
      <div>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        {errEmail && <span style={{ color: '#f85149', fontSize: '0.8rem' }}>{errEmail}</span>}
      </div>
      <div>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe (8 min)" />
        {errPassword && <span style={{ color: '#f85149', fontSize: '0.8rem' }}>{errPassword}</span>}
      </div>
      <button type="submit" disabled={!formulaireValide}>Se connecter</button>
    </form>
  );
}`,

  8: `// Handler générique avec e.target.name
import { useState } from 'react';

function FormInscription() {
  const [form, setForm] = useState({ prenom: '', nom: '', email: '', role: 'dev' });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  return (
    <form onSubmit={e => { e.preventDefault(); console.log(form); }}>
      <input name="prenom" value={form.prenom} onChange={handleChange} placeholder="Prénom" />
      <input name="nom" value={form.nom} onChange={handleChange} placeholder="Nom" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="dev">Développeur</option>
        <option value="designer">Designer</option>
        <option value="pm">Product Manager</option>
      </select>
      <pre>{JSON.stringify(form, null, 2)}</pre>
      <button type="submit">S'inscrire</button>
    </form>
  );
}`,

  9: `// Bouton désactivé selon validation
import { useState } from 'react';

function FormCompteCreate() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const errUsername = username.length < 3 ? 'Min 3 caractères' : '';
  const errEmail = !email.includes('@') ? 'Email invalide' : '';
  const errPassword = password.length < 8 ? 'Min 8 caractères' : '';
  const errConfirm = confirm !== password ? 'Les mots de passe ne correspondent pas' : '';
  const formulaireValide = !errUsername && !errEmail && !errPassword && !errConfirm && username && email && password && confirm;

  return (
    <form onSubmit={e => { e.preventDefault(); alert('Compte créé !'); }}>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Nom d'utilisateur" />
      {username && errUsername && <small style={{ color: '#f85149' }}>{errUsername}</small>}
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" />
      <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirmer" />
      {confirm && errConfirm && <small style={{ color: '#f85149' }}>{errConfirm}</small>}
      <button type="submit" disabled={!formulaireValide}>Créer le compte</button>
    </form>
  );
}`,

  10: `// Formulaire complet avec validation et reset
import { useState } from 'react';

const INITIAL = { prenom: '', nom: '', email: '', message: '', role: 'etudiant', newsletter: false };

function FormContact() {
  const [form, setForm] = useState(INITIAL);
  const [erreurs, setErreurs] = useState({});
  const [soumis, setSoumis] = useState(false);

  function valider(f) {
    const e = {};
    if (!f.prenom.trim()) e.prenom = 'Requis';
    if (!f.email.includes('@')) e.email = 'Email invalide';
    if (f.message.length < 10) e.message = 'Min 10 caractères';
    return e;
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm(prev => ({ ...prev, [name]: val }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = valider(form);
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;
    console.log('Envoyé :', form);
    setSoumis(true);
    setForm(INITIAL);
  }

  if (soumis) return (
    <div>
      <p>✅ Message envoyé !</p>
      <button onClick={() => setSoumis(false)}>Nouveau message</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit}>
      <input name="prenom" value={form.prenom} onChange={handleChange} placeholder="Prénom *" />
      {erreurs.prenom && <small style={{ color: '#f85149' }}>{erreurs.prenom}</small>}
      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email *" />
      {erreurs.email && <small style={{ color: '#f85149' }}>{erreurs.email}</small>}
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message (10 min) *" rows={4} />
      {erreurs.message && <small style={{ color: '#f85149' }}>{erreurs.message}</small>}
      <label><input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} /> Newsletter</label>
      <button type="submit">Envoyer</button>
      <button type="button" onClick={() => setForm(INITIAL)}>Reset</button>
    </form>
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
  a.download = 'r05-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
