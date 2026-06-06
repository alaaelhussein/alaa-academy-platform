// Formation Git — Quiz Data (90 questions, 10 par module O01–O08 + OFINAL)
const QUIZ_DATA = {
  O01: {
    title: 'Bases de Git',
    color: '#f05033',
    questions: [
      {
        q: 'Quelle commande initialise un nouveau dépôt Git ?',
        choices: ['git start', 'git init', 'git create', 'git new'],
        answer: 1,
        expl: 'git init crée un répertoire .git dans le dossier courant, initialisant le dépôt local.'
      },
      {
        q: 'Comment configurer son nom d\'utilisateur globalement ?',
        choices: ['git config name "Prénom"', 'git config --global user.name "Prénom"', 'git set name "Prénom"', 'git user --name "Prénom"'],
        answer: 1,
        expl: '--global applique la config à tous les dépôts de l\'utilisateur. Sans --global, elle s\'applique au dépôt courant seulement.'
      },
      {
        q: 'Quel état décrit un fichier modifié mais non stagé ?',
        choices: ['Staged', 'Committed', 'Modified (Unstaged)', 'Untracked'],
        answer: 2,
        expl: 'Modified (Unstaged) = fichier suivi par Git mais avec des changements non ajoutés à l\'index.'
      },
      {
        q: 'Quelle commande ajoute tous les fichiers modifiés à l\'index ?',
        choices: ['git stage --all', 'git commit -a', 'git add .', 'git track .'],
        answer: 2,
        expl: 'git add . ajoute tous les fichiers du répertoire courant à la staging area (index).'
      },
      {
        q: 'Que signifie "Untracked" pour un fichier Git ?',
        choices: ['Fichier ignoré par .gitignore', 'Fichier jamais ajouté au dépôt Git', 'Fichier supprimé', 'Fichier en conflit'],
        answer: 1,
        expl: 'Untracked = Git ne suit pas ce fichier. Il faut git add pour commencer à le tracker.'
      },
      {
        q: 'Quelle commande affiche l\'historique des commits ?',
        choices: ['git history', 'git show', 'git log', 'git status'],
        answer: 2,
        expl: 'git log affiche la liste des commits avec hash, auteur, date et message.'
      },
      {
        q: 'Comment annuler les modifications d\'un fichier non stagé ?',
        choices: ['git undo fichier', 'git restore fichier', 'git reset fichier', 'git revert fichier'],
        answer: 1,
        expl: 'git restore <fichier> restaure le fichier à son état dans le dernier commit (HEAD).'
      },
      {
        q: 'Quel fichier permet d\'exclure des fichiers du suivi Git ?',
        choices: ['.gitconfig', '.gitexclude', '.gitignore', '.gitskip'],
        answer: 2,
        expl: '.gitignore liste les patterns de fichiers que Git doit ignorer (node_modules/, .env, etc.).'
      },
      {
        q: 'git stash sert à :',
        choices: ['Supprimer les fichiers non trackés', 'Sauvegarder temporairement les modifications en cours', 'Créer un tag', 'Synchroniser avec le remote'],
        answer: 1,
        expl: 'git stash met de côté les changements non commités pour que vous puissiez changer de branche proprement.'
      },
      {
        q: 'Comment créer un commit avec un message ?',
        choices: ['git save -m "message"', 'git commit -m "message"', 'git push -m "message"', 'git add -m "message"'],
        answer: 1,
        expl: 'git commit -m "message" crée un nouveau snapshot avec le message fourni.'
      }
    ]
  },
  O02: {
    title: 'Branches & Merge',
    color: '#3fb950',
    questions: [
      {
        q: 'Quelle commande crée une nouvelle branche et bascule dessus ?',
        choices: ['git branch new-feature', 'git switch new-feature', 'git switch -c new-feature', 'git checkout new-feature'],
        answer: 2,
        expl: 'git switch -c (ou git checkout -b) crée et bascule sur la branche en une seule commande.'
      },
      {
        q: 'Qu\'est-ce qu\'un Fast-Forward merge ?',
        choices: ['Un merge qui crée toujours un commit de merge', 'Un merge qui déplace simplement le pointeur sans créer de commit', 'Un merge qui rebase les commits', 'Un merge automatique sans revue'],
        answer: 1,
        expl: 'Fast-Forward : si main n\'a pas divergé, Git déplace juste le pointeur main vers la branche. Aucun commit de merge.'
      },
      {
        q: 'Quelle option force la création d\'un commit de merge même en Fast-Forward ?',
        choices: ['git merge --squash', 'git merge --no-ff', 'git merge --rebase', 'git merge --force'],
        answer: 1,
        expl: '--no-ff (no fast-forward) crée toujours un commit de merge, préservant l\'historique de la branche.'
      },
      {
        q: 'Qu\'est-ce qu\'un conflit de merge ?',
        choices: ['Une branche qui n\'existe pas', 'Deux branches qui modifient le même endroit d\'un fichier de façon incompatible', 'Un commit corrompu', 'Un push rejeté par le remote'],
        answer: 1,
        expl: 'Un conflit arrive quand deux branches ont modifié la même zone d\'un fichier. Git marque le conflit avec <<<<<<, =======, >>>>>>>.'
      },
      {
        q: 'Quelle commande supprime une branche locale après merge ?',
        choices: ['git branch -D feature', 'git delete branch feature', 'git branch -d feature', 'git remove branch feature'],
        answer: 2,
        expl: 'git branch -d supprime la branche si elle a été mergée. -D force la suppression même non mergée.'
      },
      {
        q: 'HEAD dans Git représente :',
        choices: ['Le premier commit du dépôt', 'Le commit actuellement checké (position actuelle)', 'La branche principale', 'Le dernier tag créé'],
        answer: 1,
        expl: 'HEAD est un pointeur vers le commit courant (généralement la branche active). Il se déplace à chaque commit.'
      },
      {
        q: 'git merge --squash suivi de git commit produit :',
        choices: ['Plusieurs commits depuis la branche', 'Un seul commit qui condense tous les commits de la branche', 'Aucun commit', 'Un rebase interactif'],
        answer: 1,
        expl: '--squash écrase tous les commits de la branche en un seul nouveau commit sur la branche cible.'
      },
      {
        q: 'Comment voir la liste de toutes les branches (locales et distantes) ?',
        choices: ['git branch --all', 'git branch -l', 'git list branches', 'git remote branches'],
        answer: 0,
        expl: 'git branch --all (ou -a) affiche les branches locales et les branches de suivi distantes (remotes).'
      },
      {
        q: 'Lors d\'un conflit, que doit-on faire après avoir résolu manuellement le fichier ?',
        choices: ['git merge --continue', 'git add <fichier> puis git commit', 'git push origin main', 'git revert HEAD'],
        answer: 1,
        expl: 'Après résolution : git add le fichier résolu, puis git commit pour finaliser le merge.'
      },
      {
        q: 'git branch -m ancien nouveau sert à :',
        choices: ['Merger deux branches', 'Renommer une branche', 'Supprimer une branche', 'Créer une branche'],
        answer: 1,
        expl: '-m (move/rename) renomme la branche. git branch -m main master renomme main en master.'
      }
    ]
  },
  O03: {
    title: 'Rebase & Historique',
    color: '#79c0ff',
    questions: [
      {
        q: 'Quelle est la différence principale entre merge et rebase ?',
        choices: ['Rebase crée un commit de merge, merge non', 'Rebase réécrit l\'historique en déplaçant les commits, merge le préserve', 'Ils sont identiques', 'Rebase est plus rapide'],
        answer: 1,
        expl: 'Rebase rejoue les commits sur un nouveau point de base, créant un historique linéaire. Merge préserve l\'historique de divergence.'
      },
      {
        q: 'git rebase -i HEAD~3 permet de :',
        choices: ['Rebaser sur 3 branches distantes', 'Modifier interactivement les 3 derniers commits', 'Supprimer les 3 derniers commits', 'Créer 3 nouveaux commits'],
        answer: 1,
        expl: '-i (interactive) ouvre un éditeur pour modifier les commits : squash, reword, fixup, drop, edit.'
      },
      {
        q: 'Dans un rebase interactif, que fait l\'action "squash" ?',
        choices: ['Supprime le commit', 'Fusionne le commit avec le précédent', 'Renomme le commit', 'Déplace le commit'],
        answer: 1,
        expl: 'squash (ou s) fusionne le commit avec celui d\'avant, permettant de regrouper plusieurs commits en un.'
      },
      {
        q: 'Pourquoi ne faut-il JAMAIS rebaser une branche publique partagée ?',
        choices: ['C\'est interdit par GitHub', 'Ça réécrit l\'historique et crée des divergences pour les autres développeurs', 'Ça annule tous les commits', 'Ça supprime les branches distantes'],
        answer: 1,
        expl: 'Le rebase change les hashes des commits. Les collègues qui ont l\'ancienne version auront un historique divergent difficile à réconcilier.'
      },
      {
        q: 'git reflog sert à :',
        choices: ['Afficher les logs d\'un dépôt distant', 'Retrouver des commits ou branches supprimés accidentellement', 'Réécrire les messages de commit', 'Comparer deux branches'],
        answer: 1,
        expl: 'git reflog garde une trace de tous les mouvements de HEAD, même les commits "perdus" après un reset --hard.'
      },
      {
        q: 'git commit --amend permet de :',
        choices: ['Créer un nouveau commit depuis une branche', 'Modifier le dernier commit (message ou contenu)', 'Annuler le dernier commit publié', 'Ajouter un tag au commit'],
        answer: 1,
        expl: '--amend réécrit le dernier commit. Ne pas utiliser sur des commits déjà poussés (shared history).'
      },
      {
        q: 'Quelle commande annule un commit en créant un nouveau commit inverse (safe pour remote) ?',
        choices: ['git reset --hard HEAD~1', 'git checkout HEAD~1', 'git revert HEAD', 'git drop HEAD'],
        answer: 2,
        expl: 'git revert crée un commit qui annule les changements du commit ciblé. Safe car il n\'altère pas l\'historique.'
      },
      {
        q: 'git reset HEAD~1 --soft fait quoi ?',
        choices: ['Supprime définitivement les fichiers', 'Annule le dernier commit mais garde les modifications dans la staging area', 'Annule le dernier commit et efface les modifications', 'Crée une nouvelle branche depuis HEAD~1'],
        answer: 1,
        expl: '--soft annule le commit mais laisse les fichiers en staging. --mixed (défaut) les met en unstaged. --hard les supprime.'
      },
      {
        q: 'Dans un rebase interactif, "fixup" est différent de "squash" car :',
        choices: ['fixup supprime le commit, squash le garde', 'fixup fusionne sans garder le message du commit, squash permet de l\'éditer', 'fixup crée un nouveau commit, squash non', 'Ils sont identiques'],
        answer: 1,
        expl: 'fixup (f) fusionne silencieusement en jetant le message du commit. squash (s) ouvre l\'éditeur pour éditer le message combiné.'
      },
      {
        q: 'git cherry-pick <hash> sert à :',
        choices: ['Supprimer un commit spécifique', 'Appliquer un commit spécifique sur la branche courante', 'Comparer deux commits', 'Créer un tag depuis un commit'],
        answer: 1,
        expl: 'cherry-pick copie un commit spécifique (par son hash) sur la branche courante, utile pour backporter des correctifs.'
      }
    ]
  },
  O04: {
    title: 'GitHub & Remote',
    color: '#bc8cff',
    questions: [
      {
        q: 'Quelle commande télécharge et intègre les changements du remote en une étape ?',
        choices: ['git fetch + git merge', 'git pull', 'git sync', 'git update'],
        answer: 1,
        expl: 'git pull = git fetch + git merge (ou rebase avec --rebase). Récupère ET intègre les changements.'
      },
      {
        q: 'Différence entre git fetch et git pull ?',
        choices: ['Aucune', 'fetch télécharge sans intégrer, pull télécharge ET intègre', 'pull est plus rapide', 'fetch ne fonctionne qu\'avec GitHub'],
        answer: 1,
        expl: 'git fetch met à jour les branches de suivi (origin/*) sans toucher au working directory. git pull fait ça puis merge.'
      },
      {
        q: 'Comment lier un dépôt local à un remote GitHub ?',
        choices: ['git link origin https://...', 'git remote add origin https://...', 'git connect https://...', 'git push --init origin'],
        answer: 1,
        expl: 'git remote add <nom> <url> ajoute un remote. "origin" est la convention pour le remote principal.'
      },
      {
        q: 'Qu\'est-ce qu\'un fork sur GitHub ?',
        choices: ['Une branche protégée', 'Une copie du dépôt sous votre compte pour contribuer sans accès direct', 'Un alias de remote', 'Un type de PR'],
        answer: 1,
        expl: 'Fork = copie d\'un dépôt sous votre compte GitHub. Vous pouvez y travailler librement et envoyer des PR vers l\'original.'
      },
      {
        q: 'git push -u origin main fait quoi en plus de pousser ?',
        choices: ['Crée la branche main sur GitHub', 'Configure le tracking upstream pour git pull sans arguments futurs', 'Force le push', 'Envoie tous les tags'],
        answer: 1,
        expl: '-u (--set-upstream) configure la relation de suivi entre la branche locale et distante, permettant git pull/push sans arguments.'
      },
      {
        q: 'Quelle est la différence entre HTTPS et SSH pour un remote Git ?',
        choices: ['SSH est plus lent', 'SSH utilise des clés (pas de mot de passe), HTTPS utilise username/password ou token', 'HTTPS est plus sécurisé', 'Aucune différence fonctionnelle'],
        answer: 1,
        expl: 'SSH : authentification par clé publique/privée, pas de mot de passe requis. HTTPS : token ou mot de passe requis à chaque push.'
      },
      {
        q: 'Comment mettre à jour un fork avec les changements de l\'original (upstream) ?',
        choices: ['git pull origin main', 'git remote add upstream <url> + git fetch upstream + git merge upstream/main', 'git sync upstream', 'Impossible sans accès admin'],
        answer: 1,
        expl: 'Ajoutez upstream comme remote, fetchez ses changements, puis mergez ou rebasez votre branche locale.'
      },
      {
        q: 'git clone --depth 1 <url> crée :',
        choices: ['Un clone avec un seul fichier', 'Un clone superficiel avec seulement le dernier commit', 'Un clone en lecture seule', 'Un clone sans historique de branches'],
        answer: 1,
        expl: 'Shallow clone (--depth 1) télécharge seulement N commits d\'historique. Utile pour les grandes repos ou la CI.'
      },
      {
        q: 'Quelle commande affiche les remotes configurés pour le dépôt ?',
        choices: ['git remote show', 'git list remotes', 'git remote -v', 'git remotes --all'],
        answer: 2,
        expl: 'git remote -v affiche les remotes avec leurs URLs (fetch et push).'
      },
      {
        q: 'Qu\'est-ce qu\'une branche de suivi (tracking branch) ?',
        choices: ['Une branche protégée', 'Une branche locale liée à une branche distante pour synchronisation', 'Une branche créée par git log', 'La branche main'],
        answer: 1,
        expl: 'origin/main est une tracking branch : copie locale de la branche main du remote. Elle se met à jour avec git fetch.'
      }
    ]
  },
  O05: {
    title: 'Pull Requests',
    color: '#f0c419',
    questions: [
      {
        q: 'Quel est le but principal d\'une Pull Request ?',
        choices: ['Pusher du code directement sur main', 'Proposer des changements pour revue et discussion avant intégration', 'Créer un fork', 'Synchroniser deux dépôts'],
        answer: 1,
        expl: 'Une PR ouvre un processus de revue collaborative : discussion, suggestions, CI checks, avant d\'intégrer les changements.'
      },
      {
        q: 'Dans le format Conventional Commits, quel type utilise-t-on pour une nouvelle fonctionnalité ?',
        choices: ['new', 'feature', 'feat', 'add'],
        answer: 2,
        expl: '"feat" est le type Conventional Commits pour une nouvelle fonctionnalité. Ex: feat(auth): ajouter OAuth2.'
      },
      {
        q: 'Quelle commande gh CLI crée une PR ?',
        choices: ['gh pr new', 'gh pr create', 'gh create pr', 'gh pull-request create'],
        answer: 1,
        expl: 'gh pr create --title "..." --body "..." crée une PR depuis la branche courante vers la branche base (main).'
      },
      {
        q: 'Une branche protégée (branch protection rule) peut imposer :',
        choices: ['Uniquement des tests CI', 'Des reviewers requis, des status checks, et interdire le push direct', 'Seulement l\'interdiction du push direct', 'Rien, c\'est juste un label'],
        answer: 1,
        expl: 'Branch protection rules : minimum de reviewers, status checks obligatoires (CI), interdiction de force-push, etc.'
      },
      {
        q: 'Pourquoi utiliser --force-with-lease plutôt que --force ?',
        choices: ['C\'est plus rapide', 'Il vérifie que le remote n\'a pas été mis à jour entre-temps, évitant d\'écraser le travail d\'un collègue', 'C\'est la même chose', 'Il ne nécessite pas d\'authentification'],
        answer: 1,
        expl: '--force-with-lease refuse le push si quelqu\'un a pushé depuis votre dernier fetch, protégeant contre l\'écrasement accidentel.'
      },
      {
        q: 'Quelle commande permet de récupérer une PR en local pour la tester ?',
        choices: ['git pull pr 42', 'gh pr checkout 42', 'git fetch pr/42', 'gh pr download 42'],
        answer: 1,
        expl: 'gh pr checkout <numéro> récupère la branche de la PR et bascule dessus pour tester localement.'
      },
      {
        q: 'Un fichier PULL_REQUEST_TEMPLATE.md se place dans :',
        choices: ['.git/', '.github/', 'src/', 'docs/'],
        answer: 1,
        expl: '.github/PULL_REQUEST_TEMPLATE.md est automatiquement utilisé par GitHub pour pré-remplir les descriptions de PR.'
      },
      {
        q: 'gh pr merge --squash fait quoi ?',
        choices: ['Rebase les commits et merge', 'Fusionne tous les commits de la PR en un seul commit dans main', 'Supprime la PR sans merger', 'Crée un tag de release'],
        answer: 1,
        expl: 'Squash merge : condense tous les commits de la PR en un seul dans main. Historique plus propre mais perd le détail des commits.'
      },
      {
        q: 'Un fichier CODEOWNERS dans .github/ sert à :',
        choices: ['Lister les contributeurs', 'Assigner automatiquement des reviewers selon les fichiers modifiés', 'Protéger les branches', 'Configurer les webhooks'],
        answer: 1,
        expl: 'CODEOWNERS définit qui est responsable de chaque partie du code. Ces personnes sont automatiquement ajoutées en reviewer.'
      },
      {
        q: 'Dans une PR description, la section "Test plan" sert à :',
        choices: ['Décrire les tests unitaires du code', 'Indiquer comment vérifier que les changements fonctionnent correctement', 'Lister les reviewers', 'Référencer les issues liées'],
        answer: 1,
        expl: 'Le Test plan guide le reviewer sur comment tester les changements : étapes manuelles, commandes, cas limites à vérifier.'
      }
    ]
  },
  O06: {
    title: 'GitHub Actions CI',
    color: '#f85149',
    questions: [
      {
        q: 'Dans quel répertoire se placent les workflows GitHub Actions ?',
        choices: ['.github/workflows/', '.actions/', 'ci/', '.github/'],
        answer: 0,
        expl: 'Les fichiers .yml de workflow doivent être dans .github/workflows/ pour être détectés par GitHub Actions.'
      },
      {
        q: 'Quel déclencheur lance un workflow à chaque push sur main ?',
        choices: ['on: push: branches: [main]', 'trigger: main', 'run: on-push: main', 'when: commit: main'],
        answer: 0,
        expl: 'La syntaxe YAML correcte est : on: push: branches: [main] (ou branches: ["main"]).'
      },
      {
        q: 'Que représente un "job" dans GitHub Actions ?',
        choices: ['Un fichier de workflow', 'Un ensemble d\'étapes (steps) qui s\'exécutent sur le même runner', 'Un step individuel', 'Un secret'],
        answer: 1,
        expl: 'Un job = groupe de steps sur un runner. Les jobs s\'exécutent en parallèle par défaut (sauf si needs: est spécifié).'
      },
      {
        q: 'actions/checkout@v4 dans un step sert à :',
        choices: ['Déployer l\'application', 'Cloner le dépôt dans le runner pour que les étapes suivantes y aient accès', 'Configurer Node.js', 'Créer une release GitHub'],
        answer: 1,
        expl: 'actions/checkout clone le dépôt Git dans l\'environnement du runner. Obligatoire pour accéder au code.'
      },
      {
        q: 'Comment référencer un secret GitHub dans un workflow ?',
        choices: ['$SECRET_NAME', '{{ secrets.SECRET_NAME }}', '${{ secrets.SECRET_NAME }}', 'env.SECRET_NAME'],
        answer: 2,
        expl: 'Les expressions GitHub Actions utilisent ${{ }} : ${{ secrets.MY_SECRET }}. Les secrets sont définis dans Settings > Secrets.'
      },
      {
        q: 'À quoi sert "needs:" dans un job GitHub Actions ?',
        choices: ['Définir les dépendances npm', 'Forcer un job à attendre qu\'un autre job soit terminé', 'Spécifier les runners', 'Configurer les permissions'],
        answer: 1,
        expl: 'needs: [job-name] crée une dépendance séquentielle entre jobs. Le job ne démarrera que si les jobs listés ont réussi.'
      },
      {
        q: 'Quel runner utilise Ubuntu dans GitHub Actions ?',
        choices: ['runs-on: ubuntu', 'runs-on: ubuntu-latest', 'os: linux', 'runner: ubuntu-latest'],
        answer: 1,
        expl: 'runs-on: ubuntu-latest utilise la dernière version Ubuntu LTS disponible sur GitHub Actions.'
      },
      {
        q: 'Une matrice (matrix strategy) dans GitHub Actions sert à :',
        choices: ['Définir les secrets', 'Exécuter un job avec plusieurs combinaisons de paramètres en parallèle', 'Créer plusieurs branches', 'Configurer les environments'],
        answer: 1,
        expl: 'matrix: { node: [18, 20] } exécute le job deux fois en parallèle : une fois avec Node 18, une fois avec Node 20.'
      },
      {
        q: 'if: github.event_name == \'push\' dans un step ou job sert à :',
        choices: ['Toujours exécuter le step', 'Conditionner l\'exécution selon le type d\'événement déclencheur', 'Récupérer les infos du push', 'Envoyer une notification'],
        answer: 1,
        expl: 'Les conditions if: permettent d\'exécuter un step/job uniquement si la condition est vraie. Utilise les expressions GitHub Context.'
      },
      {
        q: 'Qu\'est-ce qu\'un "artifact" dans GitHub Actions ?',
        choices: ['Un fichier de workflow', 'Un fichier produit par le workflow et stocké temporairement (ex: rapport de tests)', 'Un secret chiffré', 'Un runner personnalisé'],
        answer: 1,
        expl: 'Les artifacts sont des fichiers générés (coverage report, bundle, binaire) uploadés avec actions/upload-artifact et téléchargeables après le workflow.'
      }
    ]
  },
  O07: {
    title: 'CI/CD Avancé',
    color: '#3fb950',
    questions: [
      {
        q: 'Quelle est la différence entre Continuous Integration (CI) et Continuous Deployment (CD) ?',
        choices: ['Aucune', 'CI = tests automatiques à chaque commit; CD = déploiement automatique en production', 'CI déploie, CD teste', 'CD ne nécessite pas de tests'],
        answer: 1,
        expl: 'CI : tests/build automatiques à chaque commit. CD (Delivery = livraison manuelle, Deployment = déploiement automatique).'
      },
      {
        q: 'À quoi sert "environment:" dans un job GitHub Actions ?',
        choices: ['Définir les variables d\'environnement', 'Lier le job à un environnement GitHub (staging/production) avec ses secrets et règles d\'approbation', 'Configurer le runner OS', 'Créer une release'],
        answer: 1,
        expl: 'environments: staging/production permettent des secrets séparés par env et des required reviewers pour les déploiements.'
      },
      {
        q: 'cache: dans une action (ex: actions/setup-node) sert à :',
        choices: ['Stocker les résultats des tests', 'Mettre en cache node_modules entre les runs pour accélérer la CI', 'Sauvegarder le dépôt', 'Conserver les artifacts'],
        answer: 1,
        expl: 'Le cache des dépendances (npm, pip, gradle...) réduit considérablement le temps de CI en évitant de retélécharger à chaque run.'
      },
      {
        q: 'Qu\'est-ce qu\'un "self-hosted runner" ?',
        choices: ['Un runner GitHub hébergé dans le cloud', 'Votre propre machine qui exécute les workflows GitHub Actions', 'Un runner pour les tests de charge', 'Un runner Docker uniquement'],
        answer: 1,
        expl: 'Self-hosted runners : vos propres machines (serveurs, VMs) qui exécutent les workflows. Utile pour du hardware spécifique ou des données sensibles.'
      },
      {
        q: 'Une "reusable workflow" GitHub Actions se déclenche avec :',
        choices: ['on: reusable: true', 'on: workflow_call:', 'uses: ./workflow.yml', 'on: call:'],
        answer: 1,
        expl: 'workflow_call permet à un workflow d\'être appelé par d\'autres workflows avec uses: ./.github/workflows/file.yml.'
      },
      {
        q: 'Dans une stratégie de déploiement "blue-green", que se passe-t-il ?',
        choices: ['On déploie progressivement sur un % des serveurs', 'On maintient deux environnements identiques et on bascule le trafic', 'On déploie feature par feature avec des flags', 'On rollback automatiquement en cas d\'erreur'],
        answer: 1,
        expl: 'Blue-green : environnement Blue (actif) et Green (nouveau déploiement). On teste Green puis bascule le load balancer. Rollback instantané possible.'
      },
      {
        q: 'GITHUB_TOKEN dans un workflow est :',
        choices: ['Un token que vous devez créer manuellement', 'Un token temporaire automatiquement créé par GitHub pour chaque workflow run', 'Le mot de passe du compte GitHub', 'Un token OAuth2'],
        answer: 1,
        expl: 'GITHUB_TOKEN est automatiquement injecté par GitHub Actions avec les permissions nécessaires pour le workflow (push, create release, etc.).'
      },
      {
        q: 'continue-on-error: true dans un step permet :',
        choices: ['D\'ignorer tous les tests', 'De continuer le workflow même si ce step échoue (sans faire échouer le job)', 'De retenter le step automatiquement', 'D\'envoyer une alerte en cas d\'erreur'],
        answer: 1,
        expl: 'Par défaut, un step en erreur arrête le job. continue-on-error: true permet au job de continuer malgré l\'échec du step.'
      },
      {
        q: 'workflow_dispatch dans on: permet de :',
        choices: ['Déclencher le workflow à un horaire', 'Déclencher manuellement le workflow depuis l\'UI GitHub ou l\'API', 'Déclencher sur un événement PR', 'Déclencher sur tag'],
        answer: 1,
        expl: 'workflow_dispatch permet un déclenchement manuel avec des inputs optionnels. Utile pour les déploiements manuels ou les releases.'
      },
      {
        q: 'Que signifie "fail fast: false" dans une stratégie matrix ?',
        choices: ['Annuler tous les jobs matrix si un échoue', 'Continuer les autres jobs matrix même si l\'un d\'eux échoue', 'Ne jamais faire échouer le workflow', 'Exécuter les jobs matrix en séquence'],
        answer: 1,
        expl: 'Par défaut (fail-fast: true), si un job matrix échoue, GitHub annule les autres. false permet de voir tous les résultats.'
      }
    ]
  },
  O08: {
    title: 'Workflow d\'équipe',
    color: '#f05033',
    questions: [
      {
        q: 'Dans le format Conventional Commits, que signifie "BREAKING CHANGE" ?',
        choices: ['Un bug critique', 'Un changement incompatible avec les versions précédentes (incrémente le MAJOR en SemVer)', 'Une feature urgente', 'Un commit forcé'],
        answer: 1,
        expl: 'BREAKING CHANGE dans le footer d\'un commit ou feat! déclenche une version MAJOR en SemVer (v1.x.x → v2.0.0).'
      },
      {
        q: 'En SemVer, v2.3.1 → quel numéro après un bugfix ?',
        choices: ['v3.0.0', 'v2.4.0', 'v2.3.2', 'v2.3.1-patch'],
        answer: 2,
        expl: 'Un fix incrémente le PATCH : v2.3.1 → v2.3.2. MAJOR.MINOR.PATCH — seul le dernier change pour un bugfix.'
      },
      {
        q: 'Un tag Git annoté (git tag -a) diffère d\'un tag léger car :',
        choices: ['Il est plus rapide à créer', 'Il stocke un message, l\'auteur et la date du tag (objet Git complet)', 'Il ne peut pas être poussé', 'Il est automatiquement créé'],
        answer: 1,
        expl: 'Tag annoté (-a) = objet Git avec message, tagger et date. Tag léger = simple pointeur vers un commit, sans métadonnées.'
      },
      {
        q: 'git bisect est utilisé pour :',
        choices: ['Couper une branche en deux', 'Trouver par dichotomie le commit qui a introduit un bug', 'Merger deux branches', 'Comparer deux tags'],
        answer: 1,
        expl: 'git bisect démarre une recherche binaire : on marque un commit "bon" et un "mauvais", Git checkout automatiquement les commits intermédiaires.'
      },
      {
        q: 'Dans GitFlow, quelle branche reçoit les releases finales et les hotfixes ?',
        choices: ['develop', 'release/', 'main (ou master)', 'feature/'],
        answer: 2,
        expl: 'main/master contient le code de production. Les release/ et hotfix/ sont mergées dans main. Chaque merge dans main = nouvelle version.'
      },
      {
        q: 'Un hook git commit-msg s\'exécute :',
        choices: ['Avant git add', 'Juste avant de finaliser le commit, pour valider le message', 'Après git push', 'Lors d\'un merge'],
        answer: 1,
        expl: 'commit-msg est invoqué avec le fichier du message de commit. Si le script sort avec code != 0, le commit est annulé.'
      },
      {
        q: 'Trunk-Based Development recommande des branches de feature de quelle durée ?',
        choices: ['1 semaine', 'Quelques heures à 1 jour maximum', 'Le sprint entier (2 semaines)', 'Illimitée avec feature flags'],
        answer: 1,
        expl: 'TBD : branches de courte durée (< 24h) ou commits directs sur main/trunk. Les features longues utilisent des feature flags.'
      },
      {
        q: 'Quelle est la règle SemVer pour une nouvelle fonctionnalité rétrocompatible ?',
        choices: ['Incrémenter MAJOR', 'Incrémenter MINOR, réinitialiser PATCH à 0', 'Incrémenter PATCH', 'Créer une version pré-release'],
        answer: 1,
        expl: 'feat = MINOR : v1.2.3 → v1.3.0. La MINOR monte, le PATCH revient à 0. MAJOR reste si aucun breaking change.'
      },
      {
        q: 'Dans GitHub Flow, quelle règle est fondamentale ?',
        choices: ['Trois branches permanentes obligatoires', 'main est toujours deployable, toute feature passe par une PR', 'Les releases se font toujours sur une branche séparée', 'Les commits directs sont interdits dans tous les cas'],
        answer: 1,
        expl: 'La règle d\'or de GitHub Flow : main = production, toujours stable. Toute modification passe par une PR avec review.'
      },
      {
        q: 'Commitizen est un outil qui :',
        choices: ['Remplace git commit', 'Guide interactivement la rédaction de messages Conventional Commits', 'Automatise les releases', 'Configure les hooks'],
        answer: 1,
        expl: 'Commitizen (cz) propose un CLI interactif pour choisir le type, scope, description, body et footer selon Conventional Commits.'
      }
    ]
  },
  OFINAL: {
    title: 'Git Avancé — Final',
    color: '#f0c419',
    questions: [
      {
        q: 'Quelle commande récupère et applique les modifications du remote en rebasant (pas en mergeant) ?',
        choices: ['git pull --merge', 'git fetch && git rebase', 'git pull --rebase', 'git sync --rebase'],
        answer: 2,
        expl: 'git pull --rebase = git fetch + git rebase origin/main. Produit un historique linéaire au lieu d\'un commit de merge.'
      },
      {
        q: 'Quelle est la différence entre git diff et git diff --staged ?',
        choices: ['Aucune', 'git diff compare le working tree au staging; --staged compare le staging au dernier commit', 'git diff est plus rapide', '--staged compare deux branches'],
        answer: 1,
        expl: 'git diff = non stagé vs stagé (working tree). git diff --staged (ou --cached) = stagé vs HEAD (ce qui sera commité).'
      },
      {
        q: 'Que produit git log --oneline --graph --all ?',
        choices: ['Un log filtré par auteur', 'Une représentation ASCII de toutes les branches et leur historique', 'Seulement les commits du remote', 'Un log avec les diffs'],
        answer: 1,
        expl: '--oneline = format compact, --graph = arbre ASCII des branches, --all = toutes les branches locales et distantes.'
      },
      {
        q: 'Qu\'est-ce que le "détached HEAD" state ?',
        choices: ['Un dépôt corrompu', 'HEAD pointe vers un commit spécifique (pas une branche) — les commits sont à risque d\'être perdus', 'Une branche sans remote', 'Un merge non finalisé'],
        answer: 1,
        expl: 'Detached HEAD : git checkout <hash> met HEAD sur un commit. Tout commit ici est "orphan" et peut être collecté par GC. Créez une branche pour sauvegarder.'
      },
      {
        q: 'git submodule add <url> sert à :',
        choices: ['Créer un dépôt dans un dépôt existant pour référencer un projet externe', 'Ajouter un remote supplémentaire', 'Installer un plugin Git', 'Créer un monorepo'],
        answer: 0,
        expl: 'Un submodule est un dépôt Git inclus dans un autre dépôt. Utile pour les dépendances partagées. Complexe à maintenir — préférez les packages quand possible.'
      },
      {
        q: 'Conventional Changelog peut générer automatiquement un CHANGELOG.md depuis :',
        choices: ['Les issues GitHub', 'Les messages de commit Conventional Commits', 'Les PR descriptions', 'Les tags uniquement'],
        answer: 1,
        expl: 'Des outils comme semantic-release ou conventional-changelog parsent les messages de commit pour générer automatiquement un CHANGELOG et des tags SemVer.'
      },
      {
        q: 'git worktree add <path> <branch> permet de :',
        choices: ['Créer un alias de branche', 'Avoir plusieurs branches checkoutées simultanément dans des répertoires différents', 'Copier un dépôt', 'Créer un submodule'],
        answer: 1,
        expl: 'git worktree permet d\'avoir plusieurs working trees du même dépôt. Utile pour travailler sur deux branches en même temps sans stash.'
      },
      {
        q: 'Dans GitHub Actions, on: schedule: - cron: "0 8 * * 1" déclenche le workflow :',
        choices: ['Toutes les 8 heures', 'Tous les lundis à 8h UTC', 'Le 8 de chaque mois', 'Toutes les minutes'],
        answer: 1,
        expl: 'Format cron : minute(0) heure(8) jour(*) mois(*) jour-semaine(1=lundi). Donc : tous les lundis à 8h00 UTC.'
      },
      {
        q: 'Semantic Release automatise :',
        choices: ['Les tests unitaires', 'La détermination de la version, le tag, la release GitHub et le CHANGELOG depuis les commits', 'La création de branches', 'Les revues de PR'],
        answer: 1,
        expl: 'semantic-release analyse les commits Conventional Commits, détermine la prochaine version SemVer, crée le tag, la GitHub Release et le CHANGELOG automatiquement.'
      },
      {
        q: 'Quelle bonne pratique recommande d\'écrire un message de commit au mode impératif ?',
        choices: ['git --imperative', 'Conventional Commits (feat:, fix:) + décrire "ce que fait le commit" pas "ce que j\'ai fait"', 'Le format Markdown', 'GitHub Actions'],
        answer: 1,
        expl: 'Convention : "Add login feature" pas "Added" ou "Adding". Le message complète la phrase "This commit will..." — mode impératif, présent.'
      }
    ]
  }
};
