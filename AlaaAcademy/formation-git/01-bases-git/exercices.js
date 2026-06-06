// O01 — Bases Git — Exercices
// Validation des commandes Git de base

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  // EX01 — git init
  1(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ Toutes les commandes Git commencent par "git"';
    if (!c.includes('init')) return '❌ Utilisez "git init" pour initialiser un dépôt';
    if (/git\s+init/.test(c)) return '✅ Parfait ! "git init" crée le répertoire .git et initialise le dépôt.';
    return '❌ Syntaxe incorrecte pour git init';
  },

  // EX02 — git config user.name + user.email
  2(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('config')) return '❌ Utilisez "git config" pour configurer Git';
    if (!c.includes('user.name') && !c.includes('user.email')) {
      return '❌ Configurez user.name ou user.email (ex: git config --global user.name "Prénom Nom")';
    }
    if (c.includes('user.name') && !/"[^"]+"/.test(c) && !/'[^']+'/.test(c)) {
      return '❌ Le nom doit être entre guillemets : git config --global user.name "Prénom Nom"';
    }
    if (c.includes('user.email') && !/@/.test(c)) {
      return '❌ L\'email doit contenir "@" : git config --global user.email "prenom@exemple.com"';
    }
    if (!c.includes('--global') && !c.includes('--local') && !c.includes('--system')) {
      return '⚠️ Conseil : ajoutez --global pour appliquer à tous vos dépôts';
    }
    return '✅ Excellent ! Configuration de votre identité Git réussie.';
  },

  // EX03 — git add
  3(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('add')) return '❌ Utilisez "git add" pour indexer des fichiers';
    if (/git\s+add\s+(-A|\.|\S+)/.test(c)) {
      if (c.includes('git add .') || c.includes('git add -A')) {
        return '✅ Super ! "git add ." ou "git add -A" indexe tous les fichiers modifiés.';
      }
      return '✅ Parfait ! "git add <fichier>" indexe le fichier pour le prochain commit.';
    }
    return '❌ Syntaxe : git add <fichier> ou git add .';
  },

  // EX04 — git commit avec Conventional Commits
  4(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('commit')) return '❌ Utilisez "git commit -m ..." pour créer un commit';
    if (!c.includes('-m')) return '❌ Ajoutez le flag -m avec un message : git commit -m "feat: ..."';
    const msgMatch = c.match(/-m\s+["']([^"']+)["']/);
    if (!msgMatch) return '❌ Le message doit être entre guillemets : git commit -m "feat: description"';
    const msg = msgMatch[1];
    const conventionalTypes = /^(feat|fix|docs|style|refactor|test|chore|perf|ci|build|revert)(\(.+\))?:/;
    if (!conventionalTypes.test(msg)) {
      return '⚠️ Utilisez le format Conventional Commits : git commit -m "feat: description" ou "fix: description". Types : feat, fix, docs, style, refactor, test, chore';
    }
    if (msg.length < 10) return '❌ Le message est trop court — décrivez ce que fait ce commit';
    return '✅ Excellent ! Commit avec message Conventional Commits bien formaté.';
  },

  // EX05 — git log --oneline --graph --all
  5(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('log')) return '❌ Utilisez "git log" pour voir l\'historique';
    if (!c.includes('--oneline') && !c.includes('--graph') && !c.includes('--all')) {
      return '⚠️ Ajoutez les flags --oneline --graph --all pour un affichage complet';
    }
    if (c.includes('--oneline') && c.includes('--graph') && c.includes('--all')) {
      return '✅ Parfait ! git log --oneline --graph --all affiche l\'arbre complet des commits.';
    }
    if (c.includes('--oneline')) return '✅ Bien ! Ajoutez --graph --all pour voir les branches aussi.';
    return '✅ Correct ! "git log" affiche l\'historique des commits.';
  },

  // EX06 — git diff HEAD~1
  6(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('diff')) return '❌ Utilisez "git diff" pour voir les modifications';
    if (!c.includes('HEAD') && !c.includes('~')) {
      return '⚠️ Utilisez une référence relative : git diff HEAD~1 ou git diff HEAD~1 HEAD';
    }
    if (/git\s+diff\s+HEAD~\d/.test(c)) {
      return '✅ Parfait ! git diff HEAD~1 compare le commit courant avec le précédent.';
    }
    if (/git\s+diff/.test(c)) return '✅ Correct ! "git diff" montre les différences. Pour comparer 2 commits : git diff HEAD~1 HEAD';
    return '❌ Syntaxe : git diff HEAD~1 HEAD';
  },

  // EX07 — git stash + git stash pop
  7(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('stash')) return '❌ Utilisez "git stash" pour sauvegarder temporairement vos modifications';
    if (c.includes('git stash pop') || c.includes('git stash apply')) {
      return '✅ Parfait ! "git stash pop" réapplique le dernier stash sauvegardé.';
    }
    if (/git\s+stash(\s+push)?(\s+-m\s+["'][^"']*["'])?$/.test(c)) {
      return '✅ Bien ! "git stash" sauvegarde vos modifications. Utilisez "git stash pop" pour les réappliquer.';
    }
    if (c.includes('stash list')) return '✅ "git stash list" affiche tous vos stashs sauvegardés.';
    return '⚠️ Essayez : git stash (pour sauvegarder) ou git stash pop (pour réappliquer)';
  },

  // EX08 — git restore --staged
  8(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('restore') && !c.includes('reset')) {
      return '❌ Utilisez "git restore --staged <fichier>" pour désindexer';
    }
    if (c.includes('restore') && c.includes('--staged')) {
      return '✅ Excellent ! "git restore --staged <fichier>" retire le fichier de la staging area sans perdre les modifications.';
    }
    if (c.includes('reset') && c.includes('HEAD')) {
      return '✅ Correct ! "git reset HEAD <fichier>" est l\'ancienne syntaxe pour désindexer.';
    }
    if (c.includes('restore') && !c.includes('--staged')) {
      return '⚠️ Sans --staged, git restore efface les modifications ! Ajoutez --staged pour désindexer seulement.';
    }
    return '❌ Syntaxe : git restore --staged <fichier>';
  },

  // EX09 — git revert HEAD
  9(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('revert')) return '❌ Utilisez "git revert HEAD" pour annuler le dernier commit proprement';
    if (/git\s+revert\s+(HEAD|[0-9a-f]{7,40})/.test(c)) {
      if (c.includes('HEAD')) {
        return '✅ Parfait ! "git revert HEAD" crée un nouveau commit qui annule le dernier. Sûr pour les branches partagées.';
      }
      return '✅ Correct ! "git revert <hash>" annule un commit spécifique sans réécrire l\'historique.';
    }
    return '❌ Syntaxe : git revert HEAD (ou git revert <hash-du-commit>)';
  },

  // EX10 — Enchaînement init + add + commit
  10(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    const hasInit = /git\s+init/.test(c);
    const hasAdd = /git\s+add/.test(c);
    const hasCommit = /git\s+commit/.test(c);
    if (!hasInit) return '❌ Commencez par "git init" pour initialiser le dépôt';
    if (!hasAdd) return '❌ Ajoutez "git add ." pour indexer les fichiers';
    if (!hasCommit) return '❌ Terminez avec "git commit -m \'feat: init\'" pour créer le premier commit';
    const hasMessage = /git\s+commit\s+-m\s+["'][^"']+["']/.test(c);
    if (!hasMessage) return '⚠️ Le commit doit avoir un message : git commit -m "feat: initialiser le projet"';
    return '✅ Workflow complet maîtrisé ! git init → git add → git commit. C\'est le flux de base de Git.';
  },
};

const solutions = {
  1: `git init`,
  2: `git config --global user.name "Prénom Nom"\ngit config --global user.email "prenom.nom@exemple.com"`,
  3: `git add .\n# ou pour un fichier précis :\ngit add fichier.js`,
  4: `git add .\ngit commit -m "feat: ajouter la page d'accueil"`,
  5: `git log --oneline --graph --all`,
  6: `git diff HEAD~1 HEAD`,
  7: `git stash\n# (modifier de branche, faire ce qu'on veut...)\ngit stash pop`,
  8: `git restore --staged fichier.js`,
  9: `git revert HEAD`,
  10: `git init\ngit add .\ngit commit -m "feat: initialiser le projet"`,
};

window.valider = function (num) {
  const cmd = document.getElementById('ed' + num)?.value ?? '';
  if (!cmd.trim()) {
    show(num, '❌ Éditeur vide — écrivez une commande Git !', false);
    return;
  }
  const msg = validations[num]?.(cmd) ?? '❌ Validation introuvable';
  show(num, msg, msg.startsWith('✅'));
};

window.solution = function (num) {
  const el = document.getElementById('ed' + num);
  if (el) el.value = solutions[num];
  show(num, '💡 Solution affichée — mémorisez bien la syntaxe !', true);
};

window.telecharger = function (num) {
  const blob = new Blob([solutions[num]], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'o01-exercice-' + num + '-solution.sh';
  a.click();
  URL.revokeObjectURL(a.href);
};
