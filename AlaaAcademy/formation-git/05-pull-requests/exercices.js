// O05 — Pull Requests & Code Review — Exercices
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(cmd) {
    const types = ['feat','fix','docs','style','refactor','test','chore','perf','ci','build'];
    const hasType = types.some(t => cmd.startsWith(t + ':') || cmd.startsWith(t + '('));
    if (!hasType) return '❌ Utilisez le format Conventional Commits : feat: / fix: / docs: / etc.';
    if (cmd.length < 10) return '❌ Le titre de PR doit être plus descriptif (min 10 caractères)';
    return '✅ Titre de PR au format Conventional Commits — parfait !';
  },
  2(cmd) {
    const hasWhat = cmd.toLowerCase().includes('what') || cmd.includes('## Ce que');
    const hasWhy = cmd.toLowerCase().includes('why') || cmd.includes('## Pourquoi');
    if (!hasWhat && !hasWhy) return '❌ La description doit contenir au moins ## What et ## Why (ou équivalents français)';
    if (!cmd.includes('##')) return '❌ Utilisez des sections Markdown avec ## pour structurer la description';
    return '✅ Description PR structurée avec sections — excellent !';
  },
  3(cmd) {
    if (!cmd.includes('gh pr create')) return '❌ Utilisez la commande gh pr create';
    if (!cmd.includes('--title') && !cmd.includes('-t ')) return '❌ Ajoutez --title "titre de la PR"';
    if (!cmd.includes('--body') && !cmd.includes('-b ')) return '❌ Ajoutez --body "description" ou --body-file';
    return '✅ gh pr create avec titre et description — bien joué !';
  },
  4(cmd) {
    const ghCmds = ['gh pr list', 'gh pr view', 'gh pr merge', 'gh pr checkout', 'gh pr diff'];
    if (!ghCmds.some(c => cmd.includes(c))) return '❌ Utilisez une des commandes gh pr : list / view / merge / checkout / diff';
    return '✅ CLI GitHub (gh) maîtrisée — parfait !';
  },
  5(cmd) {
    const keywords = ['required_status_checks', 'protection', 'branch protection', 'require_pull_request', 'required_approving_review'];
    if (!keywords.some(k => cmd.toLowerCase().includes(k.toLowerCase()))) {
      return '❌ Mentionnez les éléments de protection : required_status_checks, required_approving_review_count, etc.';
    }
    return '✅ Règle de protection de branche — très bien !';
  },
  6(cmd) {
    if (!cmd.includes('##')) return '❌ Structurez le template avec des sections ## (Markdown)';
    const sections = ['Description', 'Summary', 'Test', 'Screenshot', 'Checklist', 'Related', 'Changes'];
    if (!sections.some(s => cmd.includes(s))) return '❌ Ajoutez des sections standard comme ## Description, ## Test plan, etc.';
    return '✅ Template PR bien structuré avec sections Markdown — excellent !';
  },
  7(cmd) {
    if (!cmd.includes('gh pr checkout')) return '❌ Utilisez gh pr checkout <numéro> pour cloner une PR localement';
    if (!/\d/.test(cmd)) return '❌ Spécifiez le numéro de la PR : gh pr checkout 42';
    return '✅ Checkout d\'une PR pour review locale — parfait !';
  },
  8(cmd) {
    if (!cmd.includes('git push') && !cmd.includes('push')) return '❌ Utilisez git push pour mettre à jour la PR';
    if (!cmd.includes('--force-with-lease') && !cmd.includes('-f ') && !cmd.includes('--force')) {
      return '❌ Après un amendement, utilisez --force-with-lease (plus sûr que --force)';
    }
    if (cmd.includes('--force') && !cmd.includes('--force-with-lease')) {
      return '⚠️ --force fonctionne mais préférez --force-with-lease (protection contre l\'écrasement)';
    }
    return '✅ Force push sécurisé avec --force-with-lease — bien joué !';
  },
  9(cmd) {
    if (!cmd.includes('* @') && !cmd.includes('/ @') && !cmd.includes('.js @') && !cmd.includes('.ts @')) {
      return '❌ Un fichier CODEOWNERS utilise le format : pattern @owner — ex: * @equipe ou *.js @frontend';
    }
    return '✅ Fichier CODEOWNERS bien formaté — parfait !';
  },
  10(cmd) {
    if (!cmd.includes('git switch') && !cmd.includes('git checkout -b')) return '❌ Commencez par créer une branche feature';
    if (!cmd.includes('git push')) return '❌ Poussez la branche avec git push origin feature/...';
    if (!cmd.includes('gh pr create') && !cmd.includes('pull request')) return '❌ Créez la PR avec gh pr create ou l\'interface GitHub';
    return '✅ Workflow complet branche → push → PR → merge — maîtrise totale !';
  }
};

const solutions = {
  1: `feat(auth): ajouter l'authentification OAuth2 avec GitHub`,
  2: `## What
Ajout du système d'authentification OAuth2 via GitHub.
- Bouton "Se connecter avec GitHub" sur la page login
- Callback route /auth/github/callback
- Sauvegarde du token en session sécurisée

## Why
Les utilisateurs demandaient une connexion simplifiée.
Évite la gestion des mots de passe côté serveur.

## Test plan
- [ ] Cliquer "Se connecter avec GitHub" redirige vers OAuth
- [ ] Callback reçoit le token et crée la session
- [ ] Déconnexion supprime bien la session`,
  3: `gh pr create \\
  --title "feat(auth): ajouter OAuth2 GitHub" \\
  --body "## What
Ajout de l'authentification OAuth2.

## Why
Simplification de la connexion utilisateur.

## Test plan
- [ ] Tester le flow OAuth complet
- [ ] Vérifier la déconnexion" \\
  --base main \\
  --head feature/oauth2`,
  4: `# Lister les PRs ouvertes
gh pr list

# Voir les détails d'une PR
gh pr view 42

# Merger une PR en squash
gh pr merge 42 --squash --delete-branch

# Voir le diff d'une PR
gh pr diff 42`,
  5: `# .github/branch-protection.json (configuration conceptuelle)
{
  "required_status_checks": {
    "strict": true,
    "checks": [{ "context": "ci/test" }, { "context": "ci/lint" }]
  },
  "required_pull_request_reviews": {
    "required_approving_review_count": 2,
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": true
  },
  "enforce_admins": true,
  "restrictions": null
}`,
  6: `## Description
<!-- Décrivez les changements apportés -->

## Changements
- [ ] Nouvelle fonctionnalité
- [ ] Correction de bug
- [ ] Refactoring
- [ ] Documentation

## Test plan
- [ ] Tests unitaires passent
- [ ] Tests d'intégration passent
- [ ] Testé manuellement en local

## Screenshots
<!-- Si applicable, ajoutez des captures d'écran -->

## Issues liées
Fixes # (numéro de l'issue)`,
  7: `# Checkout d'une PR pour la review locale
gh pr checkout 42

# Lire les fichiers modifiés
git diff main...HEAD

# Tester les changements
npm test

# Approuver depuis la CLI
gh pr review 42 --approve --body "LGTM ✅"`,
  8: `# Après avoir modifié les fichiers suite à la review
git add src/auth/oauth.js

# Amender le commit (ou créer un nouveau commit)
git commit --amend --no-edit

# Pousser avec force-with-lease (plus sûr que --force)
git push --force-with-lease origin feature/oauth2`,
  9: `# .github/CODEOWNERS
# Chaque ligne : pattern chemin @owner

# Propriétaires par défaut pour tout le repo
* @equipe-dev

# Frontend : équipe UI
*.css @equipe-frontend
*.tsx @equipe-frontend
src/components/ @equipe-frontend

# Backend : équipe API
src/api/ @equipe-backend
src/models/ @equipe-backend

# CI/CD : DevOps
.github/ @equipe-devops
*.yml @equipe-devops`,
  10: `# Workflow complet PR

# 1. Créer la branche feature depuis main
git switch -c feature/nouvelle-fonctionnalite

# 2. Développer + commits
git add .
git commit -m "feat(ui): ajouter le composant Dashboard"
git commit -m "test(ui): ajouter tests unitaires Dashboard"

# 3. Pousser la branche
git push -u origin feature/nouvelle-fonctionnalite

# 4. Créer la PR avec la CLI GitHub
gh pr create --title "feat(ui): ajouter le composant Dashboard" --base main

# 5. Après review et approbation, merger en squash
gh pr merge --squash --delete-branch`
};

window.valider = function(num) {
  const cmd = document.getElementById('ed' + num)?.value ?? '';
  if (!cmd.trim()) { show(num, '❌ Éditeur vide — rédigez votre réponse !', false); return; }
  const msg = validations[num]?.(cmd) ?? '❌ Validation introuvable';
  show(num, msg, msg.startsWith('✅'));
};
window.solution = function(num) {
  const el = document.getElementById('ed' + num);
  if (el) el.value = solutions[num];
  show(num, '💡 Solution affichée — mémorisez la commande !', true);
};
window.telecharger = function(num) {
  const blob = new Blob([solutions[num]], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'o05-exercice-' + num + '-solution.sh';
  a.click();
  URL.revokeObjectURL(a.href);
};
