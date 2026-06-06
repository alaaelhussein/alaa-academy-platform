// ============================================================
// api.js — Couche d'accès à l'API CoinGecko
// MODULE 05 : fetch, async/await, try/catch
// MODULE 08 : async generator pour la pagination
// ============================================================
import { Actif } from './actif.js';

const BASE_URL = 'https://api.coingecko.com/api/v3';

const IDS_DEFAUT = [
  'bitcoin', 'ethereum', 'ripple', 'litecoin', 'cardano',
  'solana', 'dogecoin', 'chainlink', 'polkadot', 'avalanche-2',
].join(',');

/**
 * Fetche les actifs principaux
 */
export async function fetchActifs(ids = IDS_DEFAUT) {
  const params = new URLSearchParams({
    vs_currency: 'usd',
    ids,
    order: 'market_cap_desc',
    per_page: '20',
    page: '1',
    sparkline: 'true',
    price_change_percentage: '24h',
  });

  const response = await fetch(`${BASE_URL}/coins/markets?${params}`);
  if (!response.ok) throw new Error(`Erreur API CoinGecko : ${response.status}`);
  const data = await response.json();
  return data.map((d) => new Actif(d));
}

/**
 * MODULE 08 : async generator — pagine les actifs CoinGecko
 * Utilisation :
 *   for await (const page of fetchActifsPages()) { ... }
 */
export async function* fetchActifsPages(parPage = 10, maxPages = 3) {
  for (let page = 1; page <= maxPages; page++) {
    const params = new URLSearchParams({
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: String(parPage),
      page: String(page),
      sparkline: 'true',
    });

    const response = await fetch(`${BASE_URL}/coins/markets?${params}`);
    if (!response.ok) return; // stoppe le generator si erreur

    const data = await response.json();
    if (data.length === 0) return; // plus de données → fin

    yield data.map((d) => new Actif(d));
  }
}

/**
 * Fetche les données détaillées d'un actif
 */
export async function fetchActifDetail(id) {
  const response = await fetch(
    `${BASE_URL}/coins/${id}?localization=false&tickers=false&community_data=false`
  );
  if (!response.ok) throw new Error(`Actif "${id}" non trouvé`);
  return response.json();
}
