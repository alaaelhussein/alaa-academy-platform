// ============================================================
// MODULE 06 — SOLUTIONS
// ============================================================

// SOLUTION 1 — Classe Produit
class Produit {
  constructor(nom, prix, stock) {
    this.nom   = nom;
    this.prix  = prix;
    this.stock = stock;
  }

  appliquerRemise(pct) {
    this.prix = parseFloat((this.prix * (1 - pct / 100)).toFixed(2));
  }

  get disponible() {
    return this.stock > 0;
  }

  toString() {
    return `${this.nom} — ${this.prix}€ (${this.disponible ? 'en stock' : 'rupture'})`;
  }
}

const laptop  = new Produit("Laptop", 899, 5);
const rupture = new Produit("Casque", 49, 0);
laptop.appliquerRemise(10);
console.log(laptop.toString());  // "Laptop — 809.1€ (en stock)"
console.log(rupture.toString()); // "Casque — 49€ (rupture)"


// SOLUTION 2 — Classe Panier
class Panier {
  constructor() {
    this.articles = [];
  }

  ajouter(produit, quantite) {
    const existant = this.articles.find(a => a.produit.nom === produit.nom);
    if (existant) {
      existant.quantite += quantite;
    } else {
      this.articles.push({ produit, quantite });
    }
  }

  supprimer(nomProduit) {
    this.articles = this.articles.filter(a => a.produit.nom !== nomProduit);
  }

  get total() {
    return this.articles.reduce((acc, { produit, quantite }) => acc + produit.prix * quantite, 0);
  }

  get nbArticles() {
    return this.articles.reduce((acc, { quantite }) => acc + quantite, 0);
  }

  afficher() {
    console.table(
      this.articles.map(({ produit, quantite }) => ({
        Produit: produit.nom,
        Prix: produit.prix,
        Quantite: quantite,
        Sous_total: produit.prix * quantite,
      }))
    );
  }
}

const panier = new Panier();
panier.ajouter(laptop, 1);
panier.ajouter(rupture, 2);
console.log("Total :", panier.total);        // 907.1
console.log("Articles :", panier.nbArticles); // 3


// SOLUTION 3 — JSON
function sauvegarderPanier(p) {
  localStorage.setItem('panier-mod06', JSON.stringify(p.articles));
}

function chargerPanier() {
  const raw = JSON.parse(localStorage.getItem('panier-mod06') || '[]');
  const p = new Panier();
  raw.forEach(({ produit: d, quantite }) => {
    const prod = new Produit(d.nom, d.prix, d.stock);
    p.ajouter(prod, quantite);
  });
  return p;
}

sauvegarderPanier(panier);
const panierRecharge = chargerPanier();
console.log("Total rechargé :", panierRecharge.total);


// SOLUTION 4 — Erreur custom
class StockInsuffisantError extends Error {
  constructor(produit, demandee, disponible) {
    super(`Stock insuffisant pour "${produit.nom}" : demandé ${demandee}, disponible ${disponible}`);
    this.name = "StockInsuffisantError";
    this.produit = produit;
  }
}

class PanierAvecValidation extends Panier {
  ajouter(produit, quantite) {
    if (quantite > produit.stock) {
      throw new StockInsuffisantError(produit, quantite, produit.stock);
    }
    super.ajouter(produit, quantite);
  }
}

const panierV = new PanierAvecValidation();
try {
  panierV.ajouter(laptop, 100);
} catch (err) {
  if (err instanceof StockInsuffisantError) {
    console.error(`[${err.name}] ${err.message}`);
  } else {
    throw err;
  }
}
