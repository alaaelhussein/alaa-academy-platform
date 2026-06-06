// O02 — Branches & Merge — Exercices
// Validation des commandes de branches Git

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
  // EX01 — git branch feature/login
  1(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('branch')) return '❌ Utilisez "git branch <nom>" pour créer une branche';
    if (!/git\s+branch\s+\S+/.test(c)) return '❌ Syntaxe : git branch <nom-de-branche>';
    const nameMatch = c.match(/git\s+branch\s+(\S+)/);
    const branchName = nameMatch ? nameMatch[1] : '';
    if (branchName.startsWith('-')) return '❌ Le nom de branche ne doit pas commencer par un tiret (évitez les flags ici)';
    if (!branchName.includes('/') && !branchName.includes('feature')) {
      return '⚠️ Bonne pratique : préfixez avec "feature/" → ex: feature/login';
    }
    if (/git\s+branch\s+feature\/\w+/.test(c)) {
      return '✅ Parfait ! "git branch feature/login" crée la branche sans y basculer.';
    }
    return '✅ Branche créée ! Pensez à utiliser le préfixe feature/ en équipe.';
  },

  // EX02 — git switch -c feature/dashboard
  2(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('switch') && !c.includes('checkout')) {
      return '❌ Utilisez "git switch -c <nom>" pour créer ET basculer sur une branche';
    }
    if (c.includes('checkout') && c.includes('-b')) {
      const nameMatch = c.match(/checkout\s+-b\s+(\S+)/);
      const n = nameMatch ? nameMatch[1] : '';
      return `✅ Correct ! "git checkout -b ${n}" crée et bascule sur la branche. Préférez "git switch -c" (Git 2.23+).`;
    }
    if (c.includes('switch') && c.includes('-c')) {
      const nameMatch = c.match(/switch\s+-c\s+(\S+)/);
      const n = nameMatch ? nameMatch[1] : '';
      if (!n) return '❌ Spécifiez un nom : git switch -c feature/dashboard';
      return `✅ Excellent ! "git switch -c ${n}" — syntaxe moderne, branche créée et active.`;
    }
    if (c.includes('switch') && !c.includes('-c')) {
      return '⚠️ Sans -c, git switch bascule sur une branche existante. Ajoutez -c pour créer : git switch -c feature/dashboard';
    }
    return '❌ Syntaxe correcte : git switch -c feature/dashboard';
  },

  // EX03 — git merge feature/login
  3(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('merge')) return '❌ Utilisez "git merge <branche>" pour fusionner';
    if (!/git\s+merge\s+\S+/.test(c)) return '❌ Syntaxe : git merge <nom-branche>';
    const nameMatch = c.match(/git\s+merge\s+(--\S+\s+)?(\S+)/);
    const branchName = nameMatch ? nameMatch[2] : '';
    if (!branchName) return '❌ Précisez la branche à merger : git merge feature/login';
    if (branchName === 'main' || branchName === 'master') {
      return '⚠️ En général on merge une feature dans main, pas main dans main ! Ex: git merge feature/login';
    }
    return `✅ Parfait ! "git merge ${branchName}" intègre la branche dans la branche courante.`;
  },

  // EX04 — git merge --no-ff
  4(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('merge')) return '❌ Utilisez "git merge --no-ff <branche>"';
    if (!c.includes('--no-ff')) {
      return '⚠️ Ajoutez --no-ff pour forcer un merge commit : git merge --no-ff feature/navbar';
    }
    if (!/git\s+merge\s+--no-ff\s+\S+/.test(c) && !/git\s+merge\s+\S+\s+--no-ff/.test(c)) {
      return '❌ Syntaxe : git merge --no-ff feature/navbar';
    }
    const nameMatch = c.match(/git\s+merge\s+(?:--no-ff\s+)?(\S+)(?:\s+--no-ff)?/);
    const branchName = nameMatch ? nameMatch[1].replace('--no-ff', '').trim() : '';
    if (!branchName || branchName === '--no-ff') {
      return '❌ Précisez la branche : git merge --no-ff feature/navbar';
    }
    return `✅ Parfait ! --no-ff force un commit de merge, gardant l'historique des features dans le graphe.`;
  },

  // EX05 — Résolution de conflit (git add + git commit après résolution)
  5(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    // Vérifier l'absence de marqueurs de conflit
    if (c.includes('<<<<<<<') || c.includes('>>>>>>>') || c.includes('=======')) {
      return '❌ Des marqueurs de conflit sont encore présents ! Éditez d\'abord le fichier pour supprimer <<<, === et >>>';
    }
    if (!c.includes('add') && !c.includes('commit')) {
      return '❌ Après résolution du conflit, vous devez : 1) git add <fichier> 2) git commit';
    }
    const hasAdd = /git\s+add\s+\S+/.test(c);
    const hasCommit = /git\s+commit/.test(c);
    if (!hasAdd) return '⚠️ N\'oubliez pas "git add <fichier>" pour marquer le conflit comme résolu';
    if (!hasCommit) return '⚠️ Terminez avec "git commit" pour finaliser le merge';
    return '✅ Parfait ! Workflow de résolution : éditer le fichier → git add → git commit.';
  },

  // EX06 — git branch -d feature/old
  6(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('branch')) return '❌ Utilisez "git branch -d <branche>" pour supprimer une branche mergée';
    if (!c.includes('-d') && !c.includes('-D')) return '❌ Ajoutez -d : git branch -d feature/old';
    if (c.includes('-D')) {
      return '⚠️ -D force la suppression même si non mergé (dangereux). Utilisez -d pour les branches mergées.';
    }
    const nameMatch = c.match(/git\s+branch\s+-d\s+(\S+)/);
    const branchName = nameMatch ? nameMatch[1] : '';
    if (!branchName) return '❌ Précisez la branche : git branch -d feature/old';
    return `✅ Parfait ! "git branch -d ${branchName}" supprime la branche mergée en toute sécurité.`;
  },

  // EX07 — git branch -D feature/abandon
  7(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('branch')) return '❌ Utilisez "git branch -D <branche>" pour forcer la suppression';
    if (c.includes('-d') && !c.includes('-D')) {
      return '⚠️ -d (minuscule) échoue si la branche n\'est pas mergée. Utilisez -D (majuscule) pour forcer.';
    }
    if (!c.includes('-D')) return '❌ Utilisez -D (majuscule) pour forcer la suppression : git branch -D feature/abandon';
    const nameMatch = c.match(/git\s+branch\s+-D\s+(\S+)/);
    const branchName = nameMatch ? nameMatch[1] : '';
    if (!branchName) return '❌ Précisez la branche : git branch -D feature/abandon';
    return `✅ "git branch -D ${branchName}" — suppression forcée. Les commits restent dans git reflog 30 jours.`;
  },

  // EX08 — git fetch origin ou git pull origin main
  8(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('fetch') && !c.includes('pull')) {
      return '❌ Utilisez "git fetch origin" (sûr) ou "git pull origin main" (fetch + merge)';
    }
    if (c.includes('fetch')) {
      const hasOrigin = c.includes('origin');
      if (!hasOrigin) return '⚠️ Précisez le remote : git fetch origin';
      return '✅ Excellent ! "git fetch origin" récupère les changements distants SANS modifier votre Working Directory.';
    }
    if (c.includes('pull')) {
      if (/git\s+pull\s+origin\s+\w+/.test(c)) {
        return '✅ Correct ! "git pull origin main" fait fetch + merge. Préférez "git fetch" + vérification avant merge.';
      }
      if (/git\s+pull\s+--rebase/.test(c)) {
        return '✅ Bien ! --rebase crée un historique linéaire au lieu d\'un commit de merge.';
      }
      return '⚠️ Précisez la branche : git pull origin main';
    }
    return '❌ Utilisez git fetch origin ou git pull origin main';
  },

  // EX09 — git branch -m ancien-nom nouveau-nom
  9(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    if (!c.includes('branch')) return '❌ Utilisez "git branch -m ancien nouveau" pour renommer';
    if (!c.includes('-m')) return '❌ Le flag -m est requis pour renommer : git branch -m ancien-nom nouveau-nom';
    const parts = c.match(/git\s+branch\s+-m\s+(\S+)(?:\s+(\S+))?/);
    if (!parts) return '❌ Syntaxe : git branch -m ancien-nom nouveau-nom';
    const oldName = parts[1];
    const newName = parts[2];
    if (!newName) {
      return `✅ "git branch -m ${oldName}" renomme la branche COURANTE en "${oldName}".`;
    }
    return `✅ Parfait ! "git branch -m ${oldName} ${newName}" renomme la branche.`;
  },

  // EX10 — Workflow : switch + merge + branch -d
  10(cmd) {
    const c = cmd.trim();
    if (!c.startsWith('git')) return '❌ La commande doit commencer par "git"';
    const hasSwitch = /git\s+(switch|checkout)\s+/.test(c);
    const hasMerge  = /git\s+merge\s+/.test(c);
    const hasDelete = /git\s+branch\s+-[dD]\s+/.test(c);

    if (!hasSwitch) return '❌ Commencez par basculer sur main : git switch main';
    if (!hasMerge)  return '❌ Ajoutez la commande de merge : git merge feature/xxx';
    if (!hasDelete) return '⚠️ Nettoyez après le merge : git branch -d feature/xxx';

    const onMain = /git\s+(switch|checkout)\s+main/.test(c);
    if (!onMain) return '⚠️ Assurez-vous de basculer sur "main" avant le merge';

    const mergeNoFF = c.includes('--no-ff');
    if (mergeNoFF) {
      return '✅ Workflow professionnel complet ! switch main → merge --no-ff → branch -d. Excellent !';
    }
    return '✅ Workflow complet maîtrisé ! git switch main → git merge → git branch -d. Parfait.';
  },
};

const solutions = {
  1: `git branch feature/login`,
  2: `git switch -c feature/dashboard\n# ou ancienne syntaxe :\ngit checkout -b feature/dashboard`,
  3: `git switch main\ngit merge feature/login`,
  4: `git switch main\ngit merge --no-ff feature/navbar`,
  5: `# Après avoir édité le fichier et supprimé les marqueurs <<<, ===, >>> :\ngit add navbar.js\ngit commit -m "merge: résoudre conflit dans navbar.js"`,
  6: `git branch -d feature/old`,
  7: `git branch -D feature/abandon`,
  8: `git fetch origin\n# ou avec merge automatique :\ngit pull origin main`,
  9: `git branch -m ancien-nom nouveau-nom\n# Pour renommer la branche courante :\ngit branch -m nouveau-nom`,
  10: `git switch main\ngit merge --no-ff feature/login\ngit branch -d feature/login`,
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
  show(num, '💡 Solution affichée — analysez chaque commande !', true);
};

window.telecharger = function (num) {
  const blob = new Blob([solutions[num]], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'o02-exercice-' + num + '-solution.sh';
  a.click();
  URL.revokeObjectURL(a.href);
};
