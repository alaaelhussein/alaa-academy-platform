# AlaaAcademy — Guide technique

Ce document sert aux développeurs et à l’exploitation locale. La documentation utilisateur principale est dans [README.md](README.md).

## Vue d’ensemble

Le projet est composé de deux parties :

- `AlaaAcademy/` : frontend statique
- `alaa-academy-api/` : backend Node.js + Express + Prisma

## Arborescence utile

```text
AlaaAcademy-v3/
├── AlaaAcademy/
├── alaa-academy-api/
├── README.md
└── SETUP.md
```

## Démarrage local

Dans `alaa-academy-api/` :

```powershell
docker-compose up -d
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

Le backend écoute sur `http://localhost:4000`.

Le frontend peut être servi séparément via Live Server ou un serveur statique local.

## Configuration locale

Le fichier `.env` doit rester privé. Un fichier `.env.example` public peut être ajouté si besoin.

Variables attendues côté backend :

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/alaa_academy_dev"
JWT_SECRET="change-me"
JWT_REFRESH_SECRET="change-me"
FRONTEND_URL="http://localhost:5500"
PORT=4000
NODE_ENV="development"
```

## Base de données et administration

Prisma Studio permet de gérer les utilisateurs localement :

```powershell
npx prisma studio
```

Champs utiles :

- `email_verified = true` : autorise la connexion
- `role = ADMIN` : accès administrateur
- `subscription_status = active` : statut premium
- `subscription_end` : date de fin du premium

## À publier sur GitHub

- le code source frontend et backend
- `prisma/schema.prisma`
- `prisma/migrations/`
- `docker-compose.yml`
- `README.md`
- `SETUP.md`
- `.gitignore`

## À ne pas publier

- `.env`
- `node_modules/`
- fichiers de logs
- fichiers de cache ou de build
- secrets JWT, SMTP, Stripe, base de données
- fichiers d’état local comme `course-config.json`

## Règle de sécurité

Le dépôt public doit rester reproductible sans exposer les secrets ni les données de production.

