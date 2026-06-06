// O03 — Rebase & Historique propre — Exercices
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

// ── Validations ──────────────────────────────────────────────────────────────
const validations = {
  // 1. git rebase main
  1(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('rebase')) return '❌ La commande doit utiliser "git rebase".';
    if (!c.includes('main'))   return '❌ Précisez la branche cible : "main".';
    return '✅ Correct ! "git rebase main" rejoue vos commits sur la pointe de main.';
  },

  // 2. git rebase -i HEAD~3
  2(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('rebase'))         return '❌ Utilisez "git rebase".';
    if (!c.includes('-i'))             return '❌ Le flag "-i" (interactif) est requis.';
    if (!/head~[0-9]+/.test(c))        return '❌ Précisez le nombre de commits : "HEAD~N" (ex: HEAD~3).';
    return '✅ Parfait ! "git rebase -i HEAD~3" ouvre l\'éditeur interactif pour les 3 derniers commits.';
  },

  // 3. rebase interactif pour reword
  3(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('rebase')) return '❌ Utilisez "git rebase".';
    if (!c.includes('-i'))     return '❌ Le mode interactif "-i" est nécessaire pour reword.';
    return '✅ Correct ! Avec "rebase -i", vous pouvez remplacer "pick" par "r" (reword) pour modifier un message.';
  },

  // 4. git cherry-pick + hash
  4(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('cherry-pick')) return '❌ Utilisez "git cherry-pick".';
    // Doit avoir un argument après cherry-pick (hash ou ref)
    const parts = cmd.trim().split(/\s+/);
    if (parts.length < 3)           return '❌ Précisez le hash du commit : "git cherry-pick <hash>".';
    return '✅ Excellent ! "git cherry-pick <hash>" applique ce seul commit sur la branche courante.';
  },

  // 5. git reset --soft HEAD~1
  5(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('reset'))   return '❌ Utilisez "git reset".';
    if (!c.includes('--soft'))  return '❌ Le mode "--soft" conserve les fichiers en staging. Utilisez "--soft".';
    if (!c.includes('head~1') && !c.includes('head~')) return '❌ Précisez la cible : "HEAD~1".';
    return '✅ Parfait ! "--soft" défait le commit mais conserve les changements en zone de staging.';
  },

  // 6. git reset --mixed HEAD~1 (ou sans flag = mixed par défaut)
  6(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('reset'))   return '❌ Utilisez "git reset".';
    if (c.includes('--hard'))   return '❌ "--hard" est destructif. Utilisez "--mixed" (ou rien, c\'est le défaut).';
    if (c.includes('--soft'))   return '❌ "--soft" garde les fichiers stagés. "--mixed" les unstage.';
    if (!c.includes('head~'))   return '❌ Précisez la cible : "HEAD~1".';
    return '✅ Correct ! "--mixed" (défaut) unstage les fichiers mais les conserve dans le répertoire de travail.';
  },

  // 7. git reset --hard HEAD~1
  7(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('reset'))   return '❌ Utilisez "git reset".';
    if (!c.includes('--hard'))  return '❌ Pour tout effacer, utilisez "--hard". ⚠ Destructif !';
    if (!c.includes('head~'))   return '❌ Précisez la cible : "HEAD~1".';
    return '✅ Correct ⚠ — "--hard" efface le commit ET les modifications du répertoire de travail. Utilisez "git reflog" pour récupérer en cas d\'erreur !';
  },

  // 8. git reflog
  8(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('reflog')) return '❌ Utilisez "git reflog" — le filet de sécurité de Git.';
    return '✅ Parfait ! "git reflog" affiche tous les déplacements de HEAD, même après un reset --hard.';
  },

  // 9. git commit --amend
  9(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('commit'))   return '❌ Utilisez "git commit".';
    if (!c.includes('--amend'))  return '❌ Le flag "--amend" est requis pour modifier le dernier commit.';
    if (!c.includes('-m') && !c.includes('--no-edit')) {
      return '⚠ Pensez à ajouter "-m \\"nouveau message\\"" ou "--no-edit" pour garder le message actuel.';
    }
    return '✅ Correct ! "--amend" modifie le dernier commit (message et/ou contenu). Ne jamais amender un commit déjà pushé partagé !';
  },

  // 10. Scénario complet : rebase + squash
  10(cmd) {
    const c = cmd.trim().toLowerCase();
    if (!c.includes('rebase'))         return '❌ Le scénario nécessite "git rebase".';
    if (!c.includes('squash') && !c.includes(' s ') && !c.includes('\ns ')) {
      return '❌ Mentionnez "squash" (ou "s") dans votre réponse — c\'est l\'action de fusion de commits.';
    }
    return '✅ Excellent ! Workflow complet : "git rebase -i HEAD~N" puis remplacer "pick" par "squash" pour fusionner les commits, enfin "git push --force-with-lease" si déjà pushé.';
  }
};

// ── Solutions ────────────────────────────────────────────────────────────────
const solutions = {
  1:  `git rebase main`,
  2:  `git rebase -i HEAD~3`,
  3:  `git rebase -i HEAD~2\n# Dans l'éditeur :\n# pick a1b2c3 feat: ancien message\n# r    d4e5f6 fix: je veux changer ce message`,
  4:  `git cherry-pick abc1234`,
  5:  `git reset --soft HEAD~1`,
  6:  `git reset --mixed HEAD~1\n# ou simplement :\ngit reset HEAD~1`,
  7:  `git reset --hard HEAD~1\n# ⚠ Récupération possible via :\ngit reflog`,
  8:  `git reflog`,
  9:  `git commit --amend -m "feat: nouveau message corrigé"\n# ou sans changer le message :\ngit commit --amend --no-edit`,
  10: `# Workflow squash complet :\ngit rebase -i HEAD~3\n# Dans l'éditeur, mettre :\n# pick a1b2c3 feat: fonctionnalité principale\n# squash d4e5f6 fix: correction mineure\n# squash g7h8i9 style: formatage\n# Ensuite si déjà pushé :\ngit push --force-with-lease origin feature/ma-branche`
};

// ── API publique ─────────────────────────────────────────────────────────────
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
  a.download = 'o03-exercice-' + num + '-solution.sh';
  a.click();
  URL.revokeObjectURL(a.href);
};
