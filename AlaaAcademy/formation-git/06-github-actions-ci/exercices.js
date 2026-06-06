// O06 — GitHub Actions CI — Exercices
// Validation YAML pour 10 exercices

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function show(id, msg, ok) {
  const el = document.getElementById('out' + id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

const validations = {
  1(code) {
    if (!code.includes('on:') && !code.includes('on :')) return '❌ Ajoutez le déclencheur "on:" dans votre workflow';
    if (!code.includes('push') && !code.includes('pull_request')) return '❌ Définissez au moins un trigger (push ou pull_request)';
    if (!code.includes('push')) return '❌ Ajoutez le trigger "push"';
    if (!code.includes('pull_request')) return '❌ Ajoutez le trigger "pull_request"';
    return '✅ Triggers push et pull_request configurés correctement !';
  },
  2(code) {
    if (!code.includes('jobs:')) return '❌ Ajoutez la section "jobs:"';
    if (!code.includes('test:') && !code.includes('test :')) return '❌ Nommez votre job "test"';
    if (!code.includes('runs-on:') && !code.includes('runs-on :')) return '❌ Ajoutez "runs-on: ubuntu-latest"';
    if (!code.includes('ubuntu-latest')) return '❌ Utilisez "ubuntu-latest" comme runner';
    if (!code.includes('actions/checkout@v4')) return '❌ Ajoutez l\'étape "uses: actions/checkout@v4"';
    if (!code.includes('actions/setup-node@v4')) return '❌ Ajoutez l\'étape "uses: actions/setup-node@v4"';
    return '✅ Job "test" avec runner ubuntu-latest, checkout et setup-node correctement configurés !';
  },
  3(code) {
    if (!code.includes('npm ci') && !code.includes('run: npm ci')) return '❌ Ajoutez l\'étape "run: npm ci"';
    if (!code.includes('npm test') && !code.includes('run: npm test')) return '❌ Ajoutez l\'étape "run: npm test"';
    if (!code.includes('npm run lint') && !code.includes('run: npm run lint')) return '❌ Ajoutez l\'étape "run: npm run lint"';
    return '✅ Les trois étapes npm ci, npm test et npm run lint sont présentes !';
  },
  4(code) {
    if (!code.includes('secrets.')) return '❌ Référencez un secret avec ${{ secrets.VARIABLE }}';
    if (!code.includes('secrets.API_KEY') && !code.includes('secrets.API_KEY')) return '❌ Utilisez le secret "secrets.API_KEY"';
    if (!code.includes('${{') || !code.includes('}}')) return '❌ Utilisez la syntaxe d\'expression ${{ secrets.API_KEY }}';
    return '✅ Secret API_KEY correctement référencé avec la syntaxe ${{ secrets.API_KEY }} !';
  },
  5(code) {
    if (!code.includes('if:') && !code.includes('if :')) return '❌ Ajoutez une condition "if:" sur l\'étape ou le job';
    if (!code.includes('github.ref')) return '❌ Utilisez "github.ref" dans votre condition';
    if (!code.includes("refs/heads/main") && !code.includes('main')) return '❌ Vérifiez que la condition cible bien la branche main';
    return '✅ Condition "if: github.ref == \'refs/heads/main\'" correctement configurée !';
  },
  6(code) {
    const hasSetupNodeCache = code.includes("cache: 'npm'") || code.includes('cache: npm') || code.includes('actions/cache@v4');
    if (!hasSetupNodeCache) return '❌ Activez le cache npm via setup-node (cache: \'npm\') ou actions/cache@v4';
    return '✅ Cache npm activé — les installations seront plus rapides !';
  },
  7(code) {
    if (!code.includes('actions/upload-artifact@v4')) return '❌ Utilisez "uses: actions/upload-artifact@v4"';
    if (!code.includes('name:') && !code.includes('name :')) return '❌ Donnez un nom à l\'artifact (champ "name:")';
    if (!code.includes('path:') && !code.includes('path :')) return '❌ Spécifiez le chemin de l\'artifact (champ "path:")';
    return '✅ Upload artifact configuré avec actions/upload-artifact@v4, nom et chemin !';
  },
  8(code) {
    if (!code.includes('needs:') && !code.includes('needs :')) return '❌ Utilisez "needs:" pour créer une dépendance entre jobs';
    const jobCount = (code.match(/^\s{2}\w[\w-]*:/gm) || []).filter(j => !j.includes('runs-on') && !j.includes('steps') && !j.includes('needs') && !j.includes('name') && !j.includes('uses') && !j.includes('with') && !j.includes('env') && !j.includes('if')).length;
    if (jobCount < 2) return '❌ Définissez au moins 2 jobs (ex: test et build)';
    return '✅ Deux jobs avec dépendance "needs" correctement configurés !';
  },
  9(code) {
    if (!code.includes('workflow_dispatch:') && !code.includes('workflow_dispatch :')) return '❌ Ajoutez le trigger "workflow_dispatch:"';
    if (!code.includes('inputs:') && !code.includes('inputs :')) return '❌ Ajoutez des inputs au workflow_dispatch';
    if (!code.includes('environment') && !code.includes('input')) return '❌ Définissez un input (ex: "environment")';
    return '✅ workflow_dispatch avec input "environment" correctement configuré !';
  },
  10(code) {
    if (!code.includes('npm run lint') && !code.includes('run: npm run lint')) return '❌ Ajoutez l\'étape npm run lint';
    if (!code.includes('npm test') && !code.includes('run: npm test')) return '❌ Ajoutez l\'étape npm test';
    if (!code.includes('npm run build') && !code.includes('run: npm run build')) return '❌ Ajoutez l\'étape npm run build';
    if (!code.includes('upload-artifact')) return '❌ Ajoutez une étape upload-artifact pour sauvegarder le build';
    return '✅ Workflow complet : lint + test + build + artifact uploadé !';
  },
};

const solutions = {
  1: `on:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]`,

  2: `on:\n  push:\n    branches: [main]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'`,

  3: `jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n      - run: npm ci\n      - run: npm test\n      - run: npm run lint`,

  4: `jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Call API\n        env:\n          API_KEY: \${{ secrets.API_KEY }}\n        run: curl -H "Authorization: Bearer $API_KEY" https://api.example.com`,

  5: `jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Deploy to production\n        if: github.ref == 'refs/heads/main'\n        run: ./deploy.sh`,

  6: `jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm test`,

  7: `jobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm run build\n      - uses: actions/upload-artifact@v4\n        with:\n          name: build-output\n          path: dist/\n          retention-days: 7`,

  8: `jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test\n\n  build:\n    needs: test\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm run build`,

  9: `on:\n  workflow_dispatch:\n    inputs:\n      environment:\n        description: 'Target environment'\n        required: true\n        default: 'staging'\n        type: choice\n        options:\n          - staging\n          - production\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: echo "Deploying to \${{ github.event.inputs.environment }}"`,

  10: `name: CI Complete\n\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n\njobs:\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm run lint\n\n  test:\n    needs: lint\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm test\n\n  build:\n    needs: test\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm run build\n      - uses: actions/upload-artifact@v4\n        with:\n          name: build-\${{ github.run_number }}\n          path: dist/`,
};

window.valider = function(num) {
  const code = document.getElementById('ed' + num)?.value ?? '';
  if (!code.trim()) { show(num, '❌ Éditeur vide — écrivez du YAML !', false); return; }
  const msg = validations[num]?.(code) ?? '❌ Validation introuvable';
  show(num, msg, msg.startsWith('✅'));
};

window.solution = function(num) {
  const el = document.getElementById('ed' + num);
  if (el) el.value = solutions[num];
  show(num, '💡 Solution affichée !', true);
};

window.telecharger = function(num) {
  const blob = new Blob([solutions[num]], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'o06-exercice-' + num + '-solution.yml';
  a.click();
  URL.revokeObjectURL(a.href);
};
