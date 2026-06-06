// H04 — Exercices Bootstrap 5
function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function show(id,msg,ok){const el=document.getElementById('out'+id);if(!el)return;el.textContent=msg;el.className='output-area show'+(ok?'':' error');}

const validations={
  1(c){const checks=[[/container/,'container manquant'],[/row/,'row manquant'],[/col-/,'col-* manquant']];const e=checks.filter(([r])=>!r.test(c)).map(([,m])=>m);return e.length?`❌ ${e[0]}`:'✅ Grille Bootstrap correcte !';},
  2(c){return /btn/.test(c)&&/btn-/.test(c)?'✅ Boutons Bootstrap corrects !':'❌ Classes btn ou btn-* manquantes';},
  3(c){return /navbar/.test(c)&&/navbar-expand/.test(c)&&/collapse/.test(c)?'✅ Navbar responsive correcte !':'❌ navbar, navbar-expand ou collapse manquant';},
  4(c){return /card/.test(c)&&/card-body/.test(c)?'✅ Card Bootstrap correcte !':'❌ card ou card-body manquant';},
  5(c){return /modal/.test(c)&&/data-bs-toggle=["']modal["']/.test(c)?'✅ Modal Bootstrap correct !':'❌ modal ou data-bs-toggle manquant';},
  6(c){return /form-control/.test(c)&&/form-label/.test(c)?'✅ Formulaire Bootstrap correct !':'❌ form-control ou form-label manquant';},
  7(c){return /alert/.test(c)&&/alert-/.test(c)?'✅ Alertes Bootstrap correctes !':'❌ alert ou alert-* manquant';},
  8(c){return /d-flex/.test(c)&&/justify-content/.test(c)?'✅ Utilitaires Flex Bootstrap corrects !':'❌ d-flex ou justify-content manquant';},
  9(c){return /table/.test(c)&&/table-striped|table-hover/.test(c)&&/scope=["']col["']/.test(c)?'✅ Tableau Bootstrap accessible !':'❌ table-striped, table-hover ou scope="col" manquant';},
  10(c){const ok=[/navbar/.test(c),/modal/.test(c),/card/.test(c),/form-control/.test(c),/row.*col/.test(c)];const n=ok.filter(Boolean).length;return n>=4?'✅ Dashboard Bootstrap complet !':'❌ Éléments manquants : '+['navbar','modal','card','formulaire','grille'].filter((_,i)=>!ok[i]).join(', ');},
};
function valider(n){const c=document.getElementById('ed'+n).value;const m=validations[n](c);show(n,m,m.startsWith('✅'));}

const solutions={
  1:`<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="p-3 bg-primary text-white rounded">Colonne 1</div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="p-3 bg-success text-white rounded">Colonne 2</div>
    </div>
    <div class="col-12 col-md-12 col-lg-4">
      <div class="p-3 bg-danger text-white rounded">Colonne 3</div>
    </div>
  </div>
</div>`,
  2:`<div class="d-flex flex-wrap gap-2">
  <button class="btn btn-primary">Primary</button>
  <button class="btn btn-outline-secondary">Outline</button>
  <button class="btn btn-success btn-sm">Small</button>
  <button class="btn btn-danger btn-lg">Large</button>
  <button class="btn btn-warning disabled">Désactivé</button>
</div>`,
  3:`<nav class="navbar navbar-expand-lg bg-dark navbar-dark">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">MonSite</a>
    <button class="navbar-toggler" type="button"
            data-bs-toggle="collapse" data-bs-target="#nav"
            aria-controls="nav" aria-expanded="false" aria-label="Menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav me-auto">
        <li class="nav-item"><a class="nav-link active" href="#">Accueil</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Blog</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Contact</a></li>
      </ul>
      <button class="btn btn-primary btn-sm">Connexion</button>
    </div>
  </div>
</nav>`,
  4:`<div class="row g-4">
  <div class="col-md-4">
    <div class="card h-100 shadow-sm">
      <div class="card-body">
        <h5 class="card-title">Titre de la carte</h5>
        <p class="card-text text-muted">Description courte du projet ou service.</p>
      </div>
      <div class="card-footer d-flex justify-content-between align-items-center">
        <small class="text-muted">Jan 2024</small>
        <a href="#" class="btn btn-sm btn-primary">Voir</a>
      </div>
    </div>
  </div>
</div>`,
  5:`<!-- Bouton déclencheur -->
<button type="button" class="btn btn-primary"
        data-bs-toggle="modal" data-bs-target="#confirmModal">
  Supprimer
</button>
<!-- Modal de confirmation -->
<div class="modal fade" id="confirmModal" tabindex="-1"
     aria-labelledby="confirmModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="confirmModalLabel">Confirmer la suppression</h5>
        <button class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
      </div>
      <div class="modal-body">Êtes-vous sûr de vouloir supprimer cet élément ?</div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
        <button class="btn btn-danger">Supprimer</button>
      </div>
    </div>
  </div>
</div>`,
  6:`<form novalidate class="needs-validation">
  <div class="mb-3 form-floating">
    <input type="text" class="form-control" id="nom" placeholder="Nom" required>
    <label for="nom">Votre nom</label>
    <div class="invalid-feedback">Le nom est requis.</div>
  </div>
  <div class="mb-3">
    <label for="email" class="form-label">Email *</label>
    <input type="email" class="form-control" id="email" required>
    <div class="invalid-feedback">Email invalide.</div>
  </div>
  <div class="mb-3">
    <label for="msg" class="form-label">Message</label>
    <textarea class="form-control" id="msg" rows="3"></textarea>
  </div>
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="cgu" required>
    <label class="form-check-label" for="cgu">J'accepte les CGU *</label>
  </div>
  <button type="submit" class="btn btn-primary">Envoyer</button>
</form>`,
  7:`<div class="alert alert-success alert-dismissible fade show" role="alert">
  <i class="bi bi-check-circle me-2"></i>
  <strong>Succès !</strong> Votre formulaire a été envoyé.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fermer"></button>
</div>
<div class="alert alert-warning" role="alert">
  <strong>Attention !</strong> Votre session expire dans 5 minutes.
</div>
<div class="alert alert-danger" role="alert">
  <strong>Erreur !</strong> Connexion impossible.
</div>`,
  8:`<div class="d-flex justify-content-between align-items-center flex-wrap gap-2 p-3 bg-dark text-white rounded">
  <span class="fw-bold">Tableau de bord</span>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-light btn-sm">Filtrer</button>
    <button class="btn btn-primary btn-sm">+ Nouveau</button>
  </div>
</div>
<div class="d-flex flex-column flex-md-row gap-3 mt-3">
  <div class="flex-fill p-3 bg-primary text-white rounded text-center">
    <h2 class="mb-0">142</h2><small>Utilisateurs</small>
  </div>
  <div class="flex-fill p-3 bg-success text-white rounded text-center">
    <h2 class="mb-0">87</h2><small>Commandes</small>
  </div>
  <div class="flex-fill p-3 bg-warning text-white rounded text-center">
    <h2 class="mb-0">12</h2><small>En attente</small>
  </div>
</div>`,
  9:`<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <caption class="visually-hidden">Liste des produits</caption>
    <thead class="table-dark">
      <tr>
        <th scope="col">#</th>
        <th scope="col">Produit</th>
        <th scope="col">Prix</th>
        <th scope="col">Stock</th>
        <th scope="col">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">1</th>
        <td>Laptop Pro</td>
        <td>1 299 €</td>
        <td><span class="badge bg-success">En stock</span></td>
        <td>
          <button class="btn btn-sm btn-outline-primary">Modifier</button>
          <button class="btn btn-sm btn-outline-danger">Supprimer</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>`,
  10:`<!-- Dashboard Admin Bootstrap 5 -->
<nav class="navbar navbar-expand-lg bg-dark navbar-dark sticky-top">
  <div class="container-fluid px-3">
    <a class="navbar-brand fw-bold" href="#">Admin</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto gap-2">
        <li class="nav-item"><a class="nav-link active" href="#">Dashboard</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Utilisateurs</a></li>
      </ul>
      <button class="btn btn-outline-light btn-sm ms-3">Déconnexion</button>
    </div>
  </div>
</nav>
<div class="container-fluid py-4">
  <div class="row g-3 mb-4">
    <div class="col-6 col-lg-3"><div class="card text-center py-3"><h3 class="text-primary mb-0">142</h3><small class="text-muted">Utilisateurs</small></div></div>
    <div class="col-6 col-lg-3"><div class="card text-center py-3"><h3 class="text-success mb-0">87</h3><small class="text-muted">Ventes</small></div></div>
    <div class="col-6 col-lg-3"><div class="card text-center py-3"><h3 class="text-warning mb-0">12</h3><small class="text-muted">En attente</small></div></div>
    <div class="col-6 col-lg-3"><div class="card text-center py-3"><h3 class="text-danger mb-0">3</h3><small class="text-muted">Erreurs</small></div></div>
  </div>
  <div class="card mb-4"><div class="card-header fw-bold">Utilisateurs récents</div><div class="card-body p-0"><div class="table-responsive"><table class="table table-hover mb-0"><thead class="table-light"><tr><th scope="col">Nom</th><th scope="col">Email</th><th scope="col">Statut</th></tr></thead><tbody><tr><td>Alice</td><td>alice@ex.com</td><td><span class="badge bg-success">Actif</span></td></tr></tbody></table></div></div></div>
</div>
<!-- Modal -->
<div class="modal fade" id="addModal" tabindex="-1" aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">Ajouter</h5><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body"><div class="mb-3"><label class="form-label">Nom</label><input type="text" class="form-control" required></div></div><div class="modal-footer"><button class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button><button class="btn btn-primary">Sauvegarder</button></div></div></div></div>`
};
function solution(n){const e=document.getElementById('ed'+n);e.value=solutions[n];show(n,'💡 Solution !',true);}
