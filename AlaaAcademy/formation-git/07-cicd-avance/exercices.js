// O07 — CI/CD Avancé — Exercices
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
    if (!code.includes('matrix:') && !code.includes('matrix :')) return '❌ Ajoutez la section "matrix:" dans votre stratégie';
    if (!code.includes('node-version') && !code.includes('node_version')) return '❌ Définissez "node-version" dans la matrix';
    const versions = ['18', '20', '22'];
    const found = versions.filter(v => code.includes(v));
    if (found.length < 3) return `❌ Incluez les 3 versions Node.js : 18, 20, 22 (trouvées : ${found.join(', ')})`;
    return '✅ Matrix avec 3 versions Node.js (18, 20, 22) correctement configurée !';
  },
  2(code) {
    if (!code.includes('matrix:') && !code.includes('matrix :')) return '❌ Ajoutez la section "matrix:"';
    if (!code.includes('os:') && !code.includes('os :')) return '❌ Définissez la dimension "os:" dans la matrix';
    if (!code.includes('ubuntu') && !code.includes('windows') && !code.includes('macos')) return '❌ Incluez plusieurs OS (ubuntu-latest, windows-latest, macos-latest)';
    if (!code.includes('node') && !code.includes('node-version')) return '❌ Ajoutez aussi une dimension "node" ou "node-version"';
    return '✅ Matrix multi-OS avec dimension node correctement configurée !';
  },
  3(code) {
    if (!code.includes('needs:') && !code.includes('needs :')) return '❌ Utilisez "needs:" pour définir les dépendances';
    if (!code.includes('test') || !code.includes('lint')) return '❌ Référencez les jobs "test" et "lint" dans needs';
    const needsMultiple = code.includes('needs: [') || (code.includes('needs:') && code.includes('- test') && code.includes('- lint'));
    if (!needsMultiple && !code.includes('[test, lint]') && !code.includes('[lint, test]')) return '❌ Le job doit attendre à la fois "test" ET "lint" (ex: needs: [test, lint])';
    return '✅ Dépendances needs: [test, lint] correctement définies !';
  },
  4(code) {
    if (!code.includes('environment:') && !code.includes('environment :')) return '❌ Ajoutez la clé "environment:" dans le job';
    if (!code.includes('production')) return '❌ L\'environment doit s\'appeler "production"';
    if (!code.includes('url:') && !code.includes('url :')) return '❌ Ajoutez le champ "url:" pour afficher l\'URL de déploiement';
    return '✅ Environment "production" avec URL correctement configuré !';
  },
  5(code) {
    if (!code.includes('secrets.DEPLOY_TOKEN') && !code.includes('secrets.DEPLOY_TOKEN')) return '❌ Référencez ${{ secrets.DEPLOY_TOKEN }} dans un step';
    if (!code.includes('${{') || !code.includes('}}')) return '❌ Utilisez la syntaxe d\'expression ${{ secrets.DEPLOY_TOKEN }}';
    return '✅ Secret DEPLOY_TOKEN correctement référencé !';
  },
  6(code) {
    if (!code.includes('actions/cache@v4')) return '❌ Utilisez "uses: actions/cache@v4"';
    if (!code.includes('path:') && !code.includes('path :')) return '❌ Spécifiez le chemin à cacher (path:)';
    if (!code.includes('key:') && !code.includes('key :')) return '❌ Définissez une clé de cache (key:)';
    return '✅ Cache node_modules avec actions/cache@v4 correctement configuré !';
  },
  7(code) {
    if (!code.includes('upload-artifact') && !code.includes('upload-artifact@v4')) return '❌ Ajoutez "uses: actions/upload-artifact@v4"';
    if (!code.includes('download-artifact') && !code.includes('download-artifact@v4')) return '❌ Ajoutez "uses: actions/download-artifact@v4" dans le second job';
    if (!code.includes('needs:')) return '❌ Le second job doit avoir "needs:" pour attendre le premier';
    return '✅ Upload et download d\'artifact entre 2 jobs correctement configurés !';
  },
  8(code) {
    if (!code.includes('workflow_call:') && !code.includes('workflow_call :')) return '❌ Ajoutez le trigger "workflow_call:" pour rendre le workflow réutilisable';
    if (!code.includes('inputs:') && !code.includes('inputs :')) return '❌ Définissez des "inputs:" pour le workflow réutilisable';
    return '✅ Workflow réutilisable avec workflow_call et inputs correctement configuré !';
  },
  9(code) {
    if (!code.includes('if:') && !code.includes('if :')) return '❌ Ajoutez une condition "if:" de déploiement';
    if (!code.includes('github.ref')) return '❌ Vérifiez la branche via "github.ref"';
    if (!code.includes('main')) return '❌ La condition doit cibler la branche main';
    return '✅ Déploiement conditionnel sur la branche main correctement configuré !';
  },
  10(code) {
    if (!code.includes('matrix:')) return '❌ Ajoutez une matrix pour le job de tests';
    if (!code.includes('needs:')) return '❌ Le job build doit attendre la matrix via "needs:"';
    if (!code.includes('environment:')) return '❌ Le job deploy doit cibler un "environment:"';
    if (!code.includes('deploy-pages') && !code.includes('upload-pages') && !code.includes('pages')) return '❌ Incluez un job de déploiement GitHub Pages';
    return '✅ Pipeline complet : matrix test → build → deploy pages, excellent !';
  },
};

const solutions = {
  1: `jobs:\n  test:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        node-version: [18, 20, 22]\n      fail-fast: false\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: \${{ matrix.node-version }}\n          cache: 'npm'\n      - run: npm ci\n      - run: npm test`,

  2: `jobs:\n  test:\n    strategy:\n      matrix:\n        os: [ubuntu-latest, windows-latest, macos-latest]\n        node: [18, 20]\n      fail-fast: false\n    runs-on: \${{ matrix.os }}\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: \${{ matrix.node }}\n          cache: 'npm'\n      - run: npm ci\n      - run: npm test`,

  3: `jobs:\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run lint\n\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm test\n\n  build:\n    needs: [test, lint]\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run build`,

  4: `jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment:\n      name: production\n      url: \${{ steps.deploy.outputs.url }}\n    steps:\n      - uses: actions/checkout@v4\n      - name: Deploy\n        id: deploy\n        run: echo "url=https://app.example.com" >> $GITHUB_OUTPUT`,

  5: `jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - name: Deploy with token\n        env:\n          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}\n        run: ./deploy.sh`,

  6: `jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Cache node_modules\n        uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: \${{ runner.os }}-node-\${{ hashFiles('**/package-lock.json') }}\n          restore-keys: |\n            \${{ runner.os }}-node-\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n      - run: npm ci\n      - run: npm test`,

  7: `jobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run build\n      - uses: actions/upload-artifact@v4\n        with:\n          name: dist-files\n          path: dist/\n\n  deploy:\n    needs: build\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/download-artifact@v4\n        with:\n          name: dist-files\n          path: ./dist\n      - run: ./deploy.sh ./dist`,

  8: `on:\n  workflow_call:\n    inputs:\n      node-version:\n        required: true\n        type: string\n        default: '20'\n    secrets:\n      DEPLOY_TOKEN:\n        required: false\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: \${{ inputs.node-version }}\n          cache: 'npm'\n      - run: npm ci && npm test`,

  9: `jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Deploy to production\n        if: github.ref == 'refs/heads/main' && github.event_name == 'push'\n        env:\n          TOKEN: \${{ secrets.DEPLOY_TOKEN }}\n        run: ./deploy.sh --prod`,

  10: `name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18, 20, 22]
      fail-fast: false
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      - run: npm ci && npm test

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci && npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.dep.outputs.page_url }}
    permissions:
      pages: write
      id-token: write
    steps:
      - id: dep
        uses: actions/deploy-pages@v4`,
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
  a.download = 'o07-exercice-' + num + '-solution.yml';
  a.click();
  URL.revokeObjectURL(a.href);
};
