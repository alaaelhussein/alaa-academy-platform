// O08 — Workflow d'équipe & Bonnes pratiques — Exercices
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
    const lines = cmd.trim().split('\n').filter(l => l.trim());
    if (lines.length < 3) return '❌ Écrivez au moins 3 messages de commit Conventional Commits';
    const valid = lines.filter(l => types.some(t => l.trim().startsWith(t + ':') || l.trim().startsWith(t + '(')));
    if (valid.length < 3) return `❌ ${valid.length}/5 lignes utilisent le bon format — ex: feat(auth): ajouter OAuth2`;
    return `✅ ${valid.length} messages Conventional Commits valides — excellent !`;
  },
  2(cmd) {
    const types = ['feat','fix','docs','style','refactor','test','chore','perf','ci','build'];
    const lower = cmd.toLowerCase().trim();
    if (types.some(t => lower.includes(t))) return '✅ Type de commit identifié correctement — parfait !';
    if (lower.includes('feature') || lower.includes('fonctionnalité')) return '❌ Utilisez "feat" (pas "feature") pour une nouvelle fonctionnalité';
    if (lower.includes('bugfix') || lower.includes('correction')) return '❌ Utilisez "fix" (pas "bugfix") pour une correction de bug';
    return '❌ Identifiez le type Conventional Commits : feat / fix / docs / chore / refactor / test / ci / build';
  },
  3(cmd) {
    if (!cmd.includes('git tag')) return '❌ Utilisez git tag pour créer un tag';
    if (!cmd.includes('-a')) return '❌ Utilisez git tag -a pour créer un tag annoté';
    if (!cmd.includes('-m')) return '❌ Ajoutez un message avec -m "description de la release"';
    if (!/v\d+\.\d+\.\d+/.test(cmd)) return '❌ Utilisez le format SemVer : v1.2.0, v2.0.0, etc.';
    return '✅ Tag annoté SemVer créé — parfait !';
  },
  4(cmd) {
    if (!cmd.includes('git push')) return '❌ Utilisez git push pour envoyer les tags';
    if (!cmd.includes('--tags') && !cmd.includes('origin v')) return '❌ Ajoutez --tags pour pousser tous les tags, ou spécifiez le tag : git push origin v1.0.0';
    return '✅ Tags poussés vers le remote — bien joué !';
  },
  5(cmd) {
    const hasFeature = cmd.includes('feature/') || cmd.includes('feat/');
    const hasRelease = cmd.includes('release/');
    const hasHotfix = cmd.includes('hotfix/');
    if (!hasFeature && !hasRelease && !hasHotfix) {
      return '❌ Utilisez les préfixes GitFlow : feature/, release/, hotfix/ pour les branches';
    }
    return '✅ Nommage GitFlow correct — parfait !';
  },
  6(cmd) {
    const hasHook = cmd.includes('commit-msg') || cmd.includes('.git/hooks');
    const hasCheck = cmd.includes('grep') || cmd.includes('echo') || cmd.includes('exit') || cmd.includes('if');
    if (!hasHook) return '❌ Référencez le fichier .git/hooks/commit-msg pour configurer le hook';
    if (!hasCheck) return '❌ Le hook doit vérifier le format du message (grep pattern ou test condition)';
    return '✅ Hook commit-msg configuré avec vérification — excellent !';
  },
  7(cmd) {
    const lower = cmd.toLowerCase();
    const isMajor = lower.includes('major') || lower.includes('breaking') || lower.includes('1.0.0') || lower.includes('2.0.0');
    const isMinor = lower.includes('minor') || lower.includes('feat') || lower.includes('1.1') || lower.includes('1.2');
    const isPatch = lower.includes('patch') || lower.includes('fix') || lower.includes('1.0.1') || lower.includes('1.0.2');
    if (isMajor || isMinor || isPatch) return '✅ Identification SemVer correcte — parfait !';
    return '❌ Identifiez le type de version : MAJOR (breaking change) / MINOR (feat) / PATCH (fix)';
  },
  8(cmd) {
    if (!cmd.includes('* @') && !cmd.includes('/ @') && !cmd.includes('*.') ) {
      return '❌ Un fichier CODEOWNERS utilise le format : pattern @owner — ex: * @equipe ou src/api/ @backend';
    }
    if (!cmd.includes('@')) return '❌ Ajoutez le propriétaire avec @nom-equipe ou @nom-utilisateur';
    return '✅ Fichier CODEOWNERS bien formaté — parfait !';
  },
  9(cmd) {
    if (!cmd.includes('git bisect start')) return '❌ Commencez par git bisect start pour initialiser la recherche';
    if (!cmd.includes('git bisect bad') && !cmd.includes('bisect bad')) return '❌ Marquez le commit mauvais avec git bisect bad';
    if (!cmd.includes('git bisect good') && !cmd.includes('bisect good')) return '❌ Marquez un commit bon avec git bisect good <hash>';
    return '✅ git bisect configuré pour la recherche dichotomique — expert !';
  },
  10(cmd) {
    const hasFeature = cmd.includes('feature/') || cmd.includes('switch -c');
    const hasDevelop = cmd.includes('develop') || cmd.includes('dev');
    const hasMain = cmd.includes('main') || cmd.includes('master');
    const hasMerge = cmd.includes('git merge') || cmd.includes('merge');
    if (!hasFeature) return '❌ Workflow GitFlow : créez une branche feature/ depuis develop';
    if (!hasDevelop && !hasMain) return '❌ Incluez les branches develop et main du workflow GitFlow';
    if (!hasMerge) return '❌ Mergez la feature dans develop avec git merge --no-ff';
    return '✅ Workflow GitFlow complet (feature → develop → main) — maîtrise totale !';
  }
};

const solutions = {
  1: `feat(auth): ajouter l'authentification OAuth2 GitHub
fix(api): corriger le timeout sur /users endpoint
docs(readme): mettre à jour les instructions d'installation
refactor(db): extraire la connexion en module séparé
chore(deps): mettre à jour axios de 1.6 à 1.7`,
  2: `# Exemple d'identification de types :
# "Ajouter la recherche full-text" → feat
# "Corriger le crash au démarrage" → fix
# "Mettre à jour le README" → docs
# "Supprimer les console.log" → chore
# "Améliorer les performances de la page" → perf`,
  3: `# Créer un tag annoté SemVer
git tag -a v1.2.0 -m "Release 1.2.0 — Ajout OAuth2 et amélioration des performances"

# Voir les détails du tag
git show v1.2.0

# Lister tous les tags
git tag -l "v*"`,
  4: `# Pousser tous les tags vers origin
git push origin --tags

# Ou pousser un tag spécifique
git push origin v1.2.0

# Vérifier que le tag est bien sur le remote
git ls-remote --tags origin`,
  5: `# Branches GitFlow correctement nommées :
feature/oauth2-login
feature/search-fulltext
release/1.2.0
hotfix/1.1.1-login-crash
hotfix/security-xss-fix

# Commandes pour créer ces branches
git switch -c feature/oauth2-login develop
git switch -c release/1.2.0 develop
git switch -c hotfix/1.1.1-login-crash main`,
  6: `# .git/hooks/commit-msg
#!/bin/bash

# Vérifier le format Conventional Commits
COMMIT_MSG=$(cat "$1")
PATTERN="^(feat|fix|docs|style|refactor|test|chore|perf|ci|build)(\(.+\))?: .{1,72}$"

if ! echo "$COMMIT_MSG" | grep -qE "$PATTERN"; then
  echo "❌ Format de commit invalide !"
  echo "   Attendu : type(scope): description"
  echo "   Ex: feat(auth): ajouter OAuth2"
  exit 1
fi

echo "✅ Format de commit valide"
exit 0`,
  7: `# Règles SemVer depuis git log :
#
# feat: nouvelle fonctionnalité → MINOR (1.1.0 → 1.2.0)
# fix: correction de bug → PATCH (1.2.0 → 1.2.1)
# BREAKING CHANGE: → MAJOR (1.2.1 → 2.0.0)
# docs/chore/style → pas de nouvelle version
#
# git log --oneline depuis v1.0.0 :
# 3a1b2c feat(auth): ajouter OAuth2     → v1.1.0
# 4d5e6f fix(api): corriger timeout      → v1.1.1
# 7g8h9i feat!: supprimer API legacy    → v2.0.0 (BREAKING)`,
  8: `# .github/CODEOWNERS
# Propriétaires par défaut
* @equipe-dev

# Frontend
*.tsx @equipe-frontend
*.css @equipe-frontend
src/components/ @equipe-frontend

# Backend
src/api/ @equipe-backend
src/models/ @equipe-backend

# CI/CD
.github/ @equipe-devops
*.yml @equipe-devops`,
  9: `# Trouver un bug par dichotomie avec git bisect
git bisect start

# Marquer le commit actuel comme mauvais (bug présent)
git bisect bad

# Marquer un commit connu comme bon (avant le bug)
git bisect good v1.0.0

# Git checkout automatiquement des commits intermédiaires
# Tester chaque commit et marquer :
git bisect good   # si ce commit est bon
git bisect bad    # si ce commit est mauvais

# Git trouvera le premier commit qui a introduit le bug !
git bisect reset  # revenir à HEAD`,
  10: `# Workflow GitFlow complet — Feature

# 1. Partir de develop
git switch develop
git pull origin develop

# 2. Créer la branche feature
git switch -c feature/nouvelle-fonctionnalite

# 3. Développer + commits
git commit -m "feat(ui): ajouter le composant Dashboard"
git commit -m "test(ui): ajouter tests unitaires"

# 4. Merger dans develop
git switch develop
git merge --no-ff feature/nouvelle-fonctionnalite -m "Merge feature/nouvelle-fonctionnalite into develop"
git branch -d feature/nouvelle-fonctionnalite

# 5. Release
git switch -c release/1.1.0
git tag -a v1.1.0 -m "Release 1.1.0"
git switch main
git merge --no-ff release/1.1.0
git push origin main --tags`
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
  show(num, '💡 Solution affichée — mémorisez les commandes !', true);
};
window.telecharger = function(num) {
  const blob = new Blob([solutions[num]], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'o08-exercice-' + num + '-solution.sh';
  a.click();
  URL.revokeObjectURL(a.href);
};
