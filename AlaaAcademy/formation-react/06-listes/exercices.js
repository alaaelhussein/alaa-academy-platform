// R06 — Listes & Keys — Exercices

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
    if (!code.includes('map(')) return '❌ Utiliser .map() pour rendre la liste';
    if (!code.includes('key=') && !code.includes('key={')) return '❌ Ajouter key= sur chaque élément';
    return '✅ Liste avec .map() et key correcte !';
  },
  2(code) {
    if (!code.includes('key=') && !code.includes('key={')) return '❌ Ajouter key= sur chaque élément';
    if (code.match(/key=\{i\}|key=\{index\}/)) return '⚠️ Éviter l\'index comme key — utiliser un ID unique stable';
    return '✅ key stable (pas l\'index) correct !';
  },
  3(code) {
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour filtrer la liste';
    if (!code.includes('useState')) return '❌ Stocker le critère de filtre dans le state';
    return '✅ Filtrage de liste correct !';
  },
  4(code) {
    if (!code.includes('sort(')) return '❌ Utiliser .sort() pour trier la liste';
    if (!code.includes('...') && !code.match(/\[\.\.\./) ) return '⚠️ Copier le tableau avant de trier avec [...arr].sort()';
    return '✅ Tri de liste correct !';
  },
  5(code) {
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour supprimer un élément';
    if (!code.includes('useState')) return '❌ Stocker la liste dans le state';
    return '✅ Suppression d\'élément de liste correct !';
  },
  6(code) {
    if (!code.includes('map(')) return '❌ Utiliser .map() pour modifier un élément';
    if (!code.includes('...')) return '❌ Utiliser le spread pour créer un nouvel objet modifié';
    return '✅ Modification d\'élément de liste correct !';
  },
  7(code) {
    if (!code.includes('map(')) return '❌ Utiliser .map() pour rendre la liste';
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour un autre besoin';
    if (!code.includes('key=') && !code.includes('key={')) return '❌ Ajouter key= sur chaque élément';
    return '✅ Liste avec map() et filter() combinés correcte !';
  },
  8(code) {
    if (!code.includes('flatMap(') && !code.includes('flat(') && !code.includes('reduce(')) {
      if (!(code.includes('map(') && code.includes('map('))) return '❌ Utiliser .map() imbriqué ou .flatMap() pour les listes imbriquées';
    }
    return '✅ Liste imbriquée correcte !';
  },
  9(code) {
    if (!code.includes('sort(')) return '❌ Utiliser .sort() pour le tri';
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour le filtrage';
    if (!code.includes('useState')) return '❌ Gérer les critères dans le state';
    return '✅ Filtrage + tri combinés corrects !';
  },
  10(code) {
    if (!code.includes('map(')) return '❌ Utiliser .map() pour la liste';
    if (!code.includes('filter(')) return '❌ Utiliser .filter() pour le filtrage';
    if (!code.includes('key=') && !code.includes('key={')) return '❌ Ajouter key= sur chaque élément';
    if (!code.includes('useState')) return '❌ Utiliser le state pour les données et les filtres';
    return '✅ Catalogue complet avec liste, filtres, état correct !';
  },
};

const solutions = {
  1:`// Rendre une liste simple avec .map() et key
function ListeFruits() {
  const fruits = ['🍎 Pomme', '🍌 Banane', '🍒 Cerise', '🥝 Kiwi'];
  return (
    <ul>
      {fruits.map(fruit => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}`,
  2:`// Key stable basée sur l'ID
const produits = [
  { id: 'p1', nom: 'React Mastery', prix: 49 },
  { id: 'p2', nom: 'Vue Deep Dive', prix: 39 },
  { id: 'p3', nom: 'Node.js Pro', prix: 45 },
];

function ListeProduits() {
  return (
    <ul>
      {produits.map(p => (
        <li key={p.id}>{p.nom} — {p.prix}€</li>
      ))}
    </ul>
  );
}`,
  3:`// Filtrer une liste avec useState + .filter()
import { useState } from 'react';

function RechercheUtilisateurs() {
  const [query, setQuery] = useState('');
  const users = ['Alice', 'Bob', 'Clara', 'David', 'Emma'];
  const filtres = users.filter(u => u.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher..." />
      <p>{filtres.length} résultat(s)</p>
      <ul>
        {filtres.map(u => <li key={u}>{u}</li>)}
      </ul>
    </div>
  );
}`,
  4:`// Trier avec [...arr].sort()
import { useState } from 'react';

const ITEMS = [
  { id: 1, nom: 'Zara', age: 28 },
  { id: 2, nom: 'Alice', age: 35 },
  { id: 3, nom: 'Marc', age: 22 },
];

function ListeTriee() {
  const [tri, setTri] = useState('nom');
  const tries = [...ITEMS].sort((a, b) =>
    tri === 'nom' ? a.nom.localeCompare(b.nom) : a.age - b.age
  );

  return (
    <div>
      <select value={tri} onChange={e => setTri(e.target.value)}>
        <option value="nom">Nom</option>
        <option value="age">Âge</option>
      </select>
      <ul>
        {tries.map(p => <li key={p.id}>{p.nom} — {p.age} ans</li>)}
      </ul>
    </div>
  );
}`,
  5:`// Supprimer avec .filter()
import { useState } from 'react';

function ListeSupprimer() {
  const [items, setItems] = useState([
    { id: 1, texte: 'React' },
    { id: 2, texte: 'Vue' },
    { id: 3, texte: 'Angular' },
  ]);

  function supprimer(id) {
    setItems(prev => prev.filter(i => i.id !== id));
  }

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.texte}
          <button onClick={() => supprimer(item.id)}>×</button>
        </li>
      ))}
    </ul>
  );
}`,
  6:`// Modifier un élément avec .map() + spread
import { useState } from 'react';

function ListeToggle() {
  const [taches, setTaches] = useState([
    { id: 1, texte: 'Apprendre React', done: false },
    { id: 2, texte: 'Créer un projet', done: false },
    { id: 3, texte: 'Déployer', done: false },
  ]);

  function toggle(id) {
    setTaches(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  }

  return (
    <ul>
      {taches.map(t => (
        <li key={t.id} style={{ textDecoration: t.done ? 'line-through' : 'none' }}>
          <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
          {t.texte}
        </li>
      ))}
    </ul>
  );
}`,
  7:`// map() + filter() combinés
import { useState } from 'react';

const DEVS = [
  { id: 1, nom: 'Alice', tech: 'React', actif: true },
  { id: 2, nom: 'Bob', tech: 'Vue', actif: false },
  { id: 3, nom: 'Clara', tech: 'React', actif: true },
  { id: 4, nom: 'David', tech: 'Angular', actif: true },
];

function ListeDevs() {
  const [techFiltre, setTechFiltre] = useState('Tous');
  const [montrerActifs, setMontrerActifs] = useState(false);

  const filtres = DEVS
    .filter(d => techFiltre === 'Tous' || d.tech === techFiltre)
    .filter(d => !montrerActifs || d.actif);

  return (
    <div>
      <select value={techFiltre} onChange={e => setTechFiltre(e.target.value)}>
        <option value="Tous">Tous</option>
        <option value="React">React</option>
        <option value="Vue">Vue</option>
      </select>
      <label><input type="checkbox" checked={montrerActifs} onChange={e => setMontrerActifs(e.target.checked)} /> Actifs seulement</label>
      <ul>
        {filtres.map(d => (
          <li key={d.id}>{d.nom} — {d.tech} {d.actif ? '🟢' : '⚫'}</li>
        ))}
      </ul>
    </div>
  );
}`,
  8:`// Liste imbriquée
const CATEGORIES = [
  { id: 1, nom: 'Frontend', items: ['React', 'Vue', 'Svelte'] },
  { id: 2, nom: 'Backend', items: ['Node.js', 'Express', 'Fastify'] },
  { id: 3, nom: 'Base de données', items: ['MongoDB', 'PostgreSQL', 'Redis'] },
];

function ListeImbriquee() {
  return (
    <div>
      {CATEGORIES.map(cat => (
        <div key={cat.id}>
          <h3>{cat.nom}</h3>
          <ul>
            {cat.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}`,
  9:`// Filtrage + tri combinés
import { useState } from 'react';

const COURS = [
  { id: 1, titre: 'React Bases', niveau: 'Débutant', duree: 4 },
  { id: 2, titre: 'useState avancé', niveau: 'Intermédiaire', duree: 2 },
  { id: 3, titre: 'Context API', niveau: 'Avancé', duree: 3 },
  { id: 4, titre: 'JSX & Composants', niveau: 'Débutant', duree: 2 },
];

function CatalogueFormations() {
  const [niveau, setNiveau] = useState('Tous');
  const [tri, setTri] = useState('titre');

  const resultats = [...COURS]
    .filter(c => niveau === 'Tous' || c.niveau === niveau)
    .sort((a, b) => tri === 'duree' ? a.duree - b.duree : a.titre.localeCompare(b.titre));

  return (
    <div>
      <select value={niveau} onChange={e => setNiveau(e.target.value)}>
        {['Tous','Débutant','Intermédiaire','Avancé'].map(n => <option key={n}>{n}</option>)}
      </select>
      <select value={tri} onChange={e => setTri(e.target.value)}>
        <option value="titre">Par titre</option>
        <option value="duree">Par durée</option>
      </select>
      <ul>
        {resultats.map(c => (
          <li key={c.id}>{c.titre} — {c.niveau} — {c.duree}h</li>
        ))}
      </ul>
    </div>
  );
}`,
  10:`// Catalogue de produits complet
import { useState } from 'react';

const PRODUITS = [
  { id: 1, nom: 'React Mastery', categorie: 'Formation', prix: 49, dispo: true },
  { id: 2, nom: 'Node.js Pro', categorie: 'Formation', prix: 39, dispo: true },
  { id: 3, nom: 'Clavier mécanique', categorie: 'Matériel', prix: 120, dispo: false },
  { id: 4, nom: 'Écran 4K', categorie: 'Matériel', prix: 350, dispo: true },
  { id: 5, nom: 'Vue Deep Dive', categorie: 'Formation', prix: 29, dispo: true },
];

function Catalogue() {
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState('Tous');
  const [dispoSeulement, setDispoSeulement] = useState(false);
  const [panier, setPanier] = useState([]);

  const resultats = PRODUITS
    .filter(p => p.nom.toLowerCase().includes(recherche.toLowerCase()))
    .filter(p => categorie === 'Tous' || p.categorie === categorie)
    .filter(p => !dispoSeulement || p.dispo);

  function ajouterAuPanier(id) {
    if (!panier.includes(id)) setPanier(prev => [...prev, id]);
  }

  return (
    <div>
      <input value={recherche} onChange={e => setRecherche(e.target.value)} placeholder="Rechercher..." />
      <select value={categorie} onChange={e => setCategorie(e.target.value)}>
        {['Tous','Formation','Matériel'].map(c => <option key={c}>{c}</option>)}
      </select>
      <label><input type="checkbox" checked={dispoSeulement} onChange={e => setDispoSeulement(e.target.checked)} /> Disponibles seulement</label>
      <p>🛒 Panier : {panier.length} article(s)</p>
      <div>
        {resultats.map(p => (
          <div key={p.id}>
            <strong>{p.nom}</strong> — {p.prix}€ — {p.dispo ? '✅' : '❌'}
            {p.dispo && <button onClick={() => ajouterAuPanier(p.id)}>
              {panier.includes(p.id) ? '✓ Dans le panier' : 'Ajouter'}
            </button>}
          </div>
        ))}
      </div>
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
  a.download = 'r06-exercice-' + num + '-solution.jsx';
  a.click();
  URL.revokeObjectURL(a.href);
}
