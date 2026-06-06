// ============================================================
// utils.js — Fonctions pures et testables
// MODULE 10 : ces fonctions ont des tests dans utils.test.js
// ============================================================

/**
 * Formate un prix selon son ordre de grandeur
 */
export function formatPrix(prix) {
  if (typeof prix !== 'number' || isNaN(prix)) return '—';
  if (prix >= 1000) return prix.toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' $';
  if (prix >= 1) return prix.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' $';
  return prix.toLocaleString('fr-FR', { maximumFractionDigits: 6 }) + ' $';
}

/**
 * Formate une capitalisation boursière (T, B, M)
 */
export function formatMarketCap(valeur) {
  if (typeof valeur !== 'number' || isNaN(valeur)) return '—';
  if (valeur >= 1e12) return (valeur / 1e12).toFixed(2) + ' T$';
  if (valeur >= 1e9) return (valeur / 1e9).toFixed(2) + ' B$';
  if (valeur >= 1e6) return (valeur / 1e6).toFixed(2) + ' M$';
  return valeur.toLocaleString() + ' $';
}

/**
 * Calcule la variation en texte avec signe
 */
export function formatVariation(pct) {
  if (typeof pct !== 'number' || isNaN(pct)) return '—';
  const signe = pct >= 0 ? '+' : '';
  return `${signe}${pct.toFixed(2)}%`;
}

/**
 * Retourne la classe CSS selon la variation
 */
export function classeVariation(pct) {
  if (typeof pct !== 'number' || isNaN(pct)) return 'neutre';
  if (pct > 0) return 'positif';
  if (pct < 0) return 'negatif';
  return 'neutre';
}

/**
 * Détermine la catégorie d'un actif depuis son id CoinGecko
 */
export function determinerCategorie(id) {
  const cryptos = ['bitcoin', 'ethereum', 'ripple', 'litecoin', 'cardano', 'solana', 'dogecoin'];
  return cryptos.includes(id) ? 'crypto' : 'autre';
}

/**
 * Trie un tableau d'actifs selon un critère
 */
export function trierActifs(actifs, critere = 'marketCap', ordre = 'desc') {
  return [...actifs].sort((a, b) => {
    const vA = a[critere] ?? 0;
    const vB = b[critere] ?? 0;
    return ordre === 'desc' ? vB - vA : vA - vB;
  });
}

/**
 * Filtre les actifs selon une recherche textuelle
 */
export function filtrerActifs(actifs, terme = '') {
  const t = terme.toLowerCase().trim();
  if (!t) return actifs;
  return actifs.filter(
    (a) => a.nom.toLowerCase().includes(t) || a.symbole.toLowerCase().includes(t)
  );
}
