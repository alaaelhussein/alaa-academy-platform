// ============================================================
// actif.js — Classe Actif (MODULE 06 : classes)
// MODULE 08 : generator pour itérer les données sparkline
// ============================================================
import { formatPrix, formatMarketCap, formatVariation, classeVariation, determinerCategorie } from './utils.js';

export class Actif {
  constructor(data) {
    this.id        = data.id;
    this.nom       = data.name;
    this.symbole   = data.symbol?.toUpperCase();
    this.logo      = data.image;
    this.prix      = data.current_price;
    this.variation = data.price_change_percentage_24h;
    this.marketCap = data.market_cap;
    this.volume    = data.total_volume;
    this.high24h   = data.high_24h;
    this.low24h    = data.low_24h;
    this.sparkline = data.sparkline_in_7d?.price || [];
    this.categorie = determinerCategorie(this.id);
  }

  // MODULE 06 : getters
  get variationClass()  { return classeVariation(this.variation); }
  get variationTexte()  { return formatVariation(this.variation); }
  get prixFormate()     { return formatPrix(this.prix); }
  get marketCapFormate(){ return formatMarketCap(this.marketCap); }

  // MODULE 08 : generator — itère les points sparkline par fenêtres de N
  *fenetresSparkline(taille = 10) {
    for (let i = 0; i <= this.sparkline.length - taille; i++) {
      yield this.sparkline.slice(i, i + taille);
    }
  }

  // Retourne les derniers N points de sparkline
  derniersPrix(n = 20) {
    return this.sparkline.slice(-n);
  }

  // MODULE 06 : sérialisation pour localStorage
  toJSON() {
    return {
      id: this.id, nom: this.nom, symbole: this.symbole,
      logo: this.logo, prix: this.prix, variation: this.variation,
      marketCap: this.marketCap, volume: this.volume,
      high24h: this.high24h, low24h: this.low24h,
      sparkline: this.sparkline, categorie: this.categorie,
    };
  }
}
