// ═══════════════════════════════════════════════════════════════════════════
//  middleware/validate.js — Validation des inputs avec Zod
//  Utilisation : router.post('/route', validate(monSchema), controller)
// ═══════════════════════════════════════════════════════════════════════════

import { z } from 'zod';

// ─── Factory de middleware de validation ──────────────────────────────────────
// Retourne un middleware Express qui valide req.body avec le schéma Zod fourni
export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // Formater les erreurs Zod de façon lisible
      const errors = result.error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      }));

      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors,
      });
    }

    // Remplacer req.body par les données validées et nettoyées
    req.body = result.data;
    next();
  };
}

// ═══════════════════════════════════════════════════════════════════════════
//  Schémas de validation — Modifier ici les règles métier
// ═══════════════════════════════════════════════════════════════════════════

// ─── Inscription ─────────────────────────────────────────────────────────────
export const registerSchema = z.object({
  name: z
    .string({ required_error: 'Le nom est obligatoire' })
    .min(2, 'Le nom doit faire au moins 2 caractères')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères')
    .trim(),

  email: z
    .string({ required_error: "L'email est obligatoire" })
    .email("Format d'email invalide")
    .toLowerCase()
    .trim(),

  password: z
    .string({ required_error: 'Le mot de passe est obligatoire' })
    .min(8, 'Le mot de passe doit faire au moins 8 caractères')
    .max(128, 'Le mot de passe ne peut pas dépasser 128 caractères')
    // TODO: ajuster la regex si tu veux des règles différentes
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre'
    ),
});

// ─── Connexion ───────────────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z.string().email("Format d'email invalide").toLowerCase().trim(),
  password: z.string().min(1, 'Mot de passe requis'),
});

// ─── Mot de passe oublié ──────────────────────────────────────────────────────
export const forgotPasswordSchema = z.object({
  email: z.string().email("Format d'email invalide").toLowerCase().trim(),
});

// ─── Reset mot de passe ───────────────────────────────────────────────────────
export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token requis'),
  password: z
    .string()
    .min(8, 'Le mot de passe doit faire au moins 8 caractères')
    .max(128)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre'
    ),
});

// ─── Sauvegarde d'un résultat de QCM ─────────────────────────────────────────
export const quizResultSchema = z.object({
  score: z.number().int().min(0).max(100),
  answers: z.array(
    z.object({
      questionId: z.string(),
      chosen: z.number().int(),
      correct: z.boolean(),
    })
  ),
});

// ─── Mise à jour du profil ────────────────────────────────────────────────────
export const updateProfileSchema = z.object({
  name: z.string().min(2).max(50).trim().optional(),
});
