// ═══════════════════════════════════════════════════════════════════════════
//  prisma.js — Client Prisma singleton
//  On crée UNE SEULE instance pour toute l'app (évite les connexions multiples)
// ═══════════════════════════════════════════════════════════════════════════

import { PrismaClient } from '@prisma/client';
import { config } from '../config.js';

const prisma = new PrismaClient({
  // En développement : affiche les requêtes SQL dans la console
  // En production : seulement les erreurs et warnings
  log: config.isDev ? ['query', 'warn', 'error'] : ['warn', 'error'],
});

export default prisma;
