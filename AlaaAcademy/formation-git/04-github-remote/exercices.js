// O04 — GitHub & Remote — Exercices
// Validation JS côté client — vanilla pur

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
  // 1. git remote add origin <url>
  1(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('remote'))          return '❌ Utilisez "git remote".';
    if (!c.includes('add'))             return '❌ L\'action "add" est requise.';
    if (!c.includes('origin'))          return '❌ Le remote conventionnel s\'appelle "origin".';
    if (!c.includes('github.com') && !c.includes('.git')) {
      return '⚠ Précisez l\'URL complète du dépôt (https://github.com/user/repo.git).';
    }
    return '✅ Parfait ! "git remote add origin <url>" lie votre dépôt local à GitHub.';
  },

  // 2. git push -u origin main
  2(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('push'))            return '❌ Utilisez "git push".';
    if (!c.includes('-u') && !c.includes('--set-upstream')) return '❌ Le flag "-u" (--set-upstream) est requis pour lier les branches.';
    if (!c.includes('origin'))          return '❌ Précisez le remote "origin".';
    if (!c.includes('main'))            return '❌ Précisez la branche "main".';
    return '✅ Excellent ! "-u" lie définitivement la branche locale à origin/main — les prochains push pourront omettre le remote.';
  },

  // 3. git push origin feature/<nom>
  3(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('push'))            return '❌ Utilisez "git push".';
    if (!c.includes('origin'))          return '❌ Précisez "origin" comme remote.';
    if (!c.includes('feature/'))        return '❌ La branche doit commencer par "feature/" (ex: feature/login).';
    return '✅ Correct ! "git push origin feature/nom-branche" pousse la branche sur GitHub.';
  },

  // 4. git pull origin main
  4(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('pull'))            return '❌ Utilisez "git pull".';
    if (!c.includes('origin'))          return '❌ Précisez le remote "origin".';
    if (!c.includes('main'))            return '❌ Précisez la branche cible "main".';
    return '✅ Correct ! "git pull origin main" récupère ET fusionne les modifications distantes.';
  },

  // 5. git fetch origin (sans merge)
  5(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('fetch'))           return '❌ Utilisez "git fetch" — il télécharge sans merger automatiquement.';
    if (c.includes('pull'))             return '❌ "pull" merge automatiquement. "fetch" télécharge seulement.';
    if (!c.includes('origin'))          return '❌ Précisez "origin".';
    return '✅ Parfait ! "git fetch origin" télécharge les nouveaux commits sans modifier votre branche locale — vous inspectez avant de merger.';
  },

  // 6. git remote rename origin upstream + git remote add origin <new>
  6(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('remote'))          return '❌ Utilisez "git remote".';
    if (!c.includes('rename') && !c.includes('set-url')) {
      return '❌ Pour changer le remote d\'origine, utilisez "git remote rename" ou "git remote set-url".';
    }
    if (!c.includes('upstream') && !c.includes('origin')) {
      return '❌ Nommez l\'ancien remote "upstream" et ajoutez le nouveau "origin".';
    }
    return '✅ Correct ! Renommer origin → upstream puis ajouter le nouveau origin est le workflow standard pour travailler avec un fork.';
  },

  // 7. git push --force-with-lease
  7(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('push'))            return '❌ Utilisez "git push".';
    if (c.includes('--force') && !c.includes('--force-with-lease')) {
      return '⚠ "--force" est dangereux. Utilisez "--force-with-lease" qui vérifie qu\'aucun collègue n\'a pushé entre-temps.';
    }
    if (!c.includes('--force-with-lease')) return '❌ Utilisez "--force-with-lease" pour un force-push sécurisé.';
    return '✅ Excellent ! "--force-with-lease" fait un force-push mais échoue si quelqu\'un a pushé depuis votre dernier fetch — bien plus sûr que "--force".';
  },

  // 8. git clone --depth=1 <url>
  8(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('clone'))           return '❌ Utilisez "git clone".';
    if (!c.includes('--depth') && !c.includes('depth=')) {
      return '❌ Pour un clone léger, ajoutez "--depth=1" (seulement le dernier commit).';
    }
    return '✅ Correct ! "--depth=1" crée un clone "shallow" — beaucoup plus rapide sur les grands dépôts.';
  },

  // 9. git remote add upstream + git fetch upstream
  9(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('remote') && !c.includes('fetch')) {
      return '❌ Le workflow fork nécessite "git remote add upstream" puis "git fetch upstream".';
    }
    if (!c.includes('upstream')) {
      return '❌ Dans le workflow fork, le dépôt original s\'appelle "upstream". Ajoutez-le : "git remote add upstream <url>".';
    }
    return '✅ Parfait ! "git remote add upstream <url>" + "git fetch upstream" + "git rebase upstream/main" — c\'est le workflow standard du contributeur open source.';
  },

  // 10. git push origin --delete <branche>
  10(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('push'))                          return '❌ Utilisez "git push".';
    if (!c.includes('--delete') && !c.includes('-d')) return '❌ Pour supprimer une branche distante : "git push origin --delete nom-branche".';
    if (!c.includes('origin'))                        return '❌ Précisez le remote "origin".';
    return '✅ Correct ! "git push origin --delete feature/ancienne-branche" supprime la branche sur GitHub (sans affecter la branche locale).';
  }
};

const solutions = {
  1:  `git remote add origin https://github.com/votre-user/votre-repo.git`,
  2:  `git push -u origin main`,
  3:  `git push origin feature/login`,
  4:  `git pull origin main`,
  5:  `git fetch origin\n# Inspecter les changements :\ngit log HEAD..origin/main --oneline\n# Puis merger ou rebaser manuellement :\ngit merge origin/main`,
  6:  `git remote rename origin upstream\ngit remote add origin https://github.com/VOUS/projet.git`,
  7:  `git push --force-with-lease origin feature/ma-branche`,
  8:  `git clone --depth=1 https://github.com/user/repo.git`,
  9:  `git remote add upstream https://github.com/AUTEUR/projet.git\ngit fetch upstream\ngit switch main\ngit rebase upstream/main\ngit push origin main`,
  10: `git push origin --delete feature/ancienne-branche`
};

window.valider = function(num) {
  const cmd = document.getElementById('ed' + num)?.value ?? '';
  if (!cmd.trim()) {
    show(num, '❌ Éditeur vide — écrivez une commande Git !', false);
    return;
  }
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
  a.download = 'o04-exercice-' + num + '-solution.sh';
  a.click();
  URL.revokeObjectURL(a.href);
};
