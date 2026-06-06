// H05 — Exercices Tailwind CSS
function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function show(id,msg,ok){const el=document.getElementById('out'+id);if(!el)return;el.textContent=msg;el.className='output-area show'+(ok?'':' error');}

const validations={
  1(c){const ok=[/bg-/.test(c),/text-/.test(c),/p-|px-|py-/.test(c),/rounded/.test(c)];const n=ok.filter(Boolean).length;return n>=3?'✅ Classes Tailwind correctes !':'❌ Manquants: '+['bg-color','text-color','padding','rounded'].filter((_,i)=>!ok[i]).join(', ');},
  2(c){return /hover:/.test(c)&&/transition/.test(c)?'✅ Hover + transition Tailwind !':'❌ hover: ou transition manquant';},
  3(c){return /flex/.test(c)&&/items-center/.test(c)&&/justify/.test(c)?'✅ Navbar Tailwind Flex !':'❌ flex, items-center ou justify manquant';},
  4(c){return /grid/.test(c)&&/grid-cols/.test(c)&&/gap-/.test(c)?'✅ Grid Tailwind responsive !':'❌ grid, grid-cols ou gap manquant';},
  5(c){return /dark:/.test(c)?'✅ Classes dark mode Tailwind !':'❌ préfixe dark: manquant';},
  6(c){return /sm:|md:|lg:/.test(c)?'✅ Classes responsive Tailwind !':'❌ préfixe responsive sm:/md:/lg: manquant';},
  7(c){return /group/.test(c)&&/group-hover:/.test(c)?'✅ Group hover Tailwind !':'❌ group ou group-hover: manquant';},
  8(c){return /focus:ring|focus:outline/.test(c)&&/disabled:/.test(c)?'✅ États focus et disabled !':'❌ focus:ring ou disabled: manquant';},
  9(c){return /space-y|divide-y|gap-/.test(c)&&/prose|text-sm|leading/.test(c)?'✅ Espacement et typographie Tailwind !':'❌ space-y/gap ou classes typo manquantes';},
  10(c){const ok=[/hover:/.test(c),/dark:/.test(c),/md:|lg:/.test(c),/grid|flex/.test(c)];const n=ok.filter(Boolean).length;return n===4?'✅ Page Tailwind complète !':'❌ Manquants: '+['hover:','dark:','responsive','grid/flex'].filter((_,i)=>!ok[i]).join(', ');},
};
function valider(n){const c=document.getElementById('ed'+n).value;const m=validations[n](c);show(n,m,m.startsWith('✅'));}

const solutions={
  1:`<!-- Bouton, badge et carte Tailwind de base -->
<button class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
  Bouton Primary
</button>
<span class="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
  Actif
</span>
<div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6 max-w-sm">
  <h3 class="text-lg font-bold text-gray-900 mb-2">Titre de la carte</h3>
  <p class="text-gray-500 text-sm">Description de la carte.</p>
</div>`,

  2:`<button class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold
  hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg
  active:scale-95 transition-all duration-200 ease-in-out">
  Bouton animé
</button>
<a href="#" class="text-blue-600 relative after:absolute after:bottom-0 after:left-0
  after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full
  after:transition-all after:duration-300">
  Lien soulignement animé
</a>`,

  3:`<nav class="flex items-center justify-between px-6 py-4 bg-gray-900 sticky top-0 z-10">
  <a href="#" class="text-white font-bold text-xl">MonSite</a>
  <div class="hidden md:flex items-center gap-8">
    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Accueil</a>
    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Blog</a>
    <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
  </div>
  <div class="flex items-center gap-3">
    <button class="text-gray-400 hover:text-white text-sm hidden md:block">Connexion</button>
    <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
      Inscription
    </button>
  </div>
</nav>`,

  4:`<!-- Grid responsive auto-fill -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
  <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
    <div class="text-3xl mb-3">🎨</div>
    <h3 class="font-bold text-gray-900 mb-1">Projet Alpha</h3>
    <p class="text-gray-500 text-sm">Description du projet</p>
  </div>
  <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
    <div class="text-3xl mb-3">⚡</div>
    <h3 class="font-bold text-gray-900 mb-1">Projet Beta</h3>
    <p class="text-gray-500 text-sm">Description du projet</p>
  </div>
</div>`,

  5:`<!-- Dark mode avec la classe dark sur html -->
<div class="min-h-screen bg-white dark:bg-gray-900 transition-colors">
  <header class="bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
    <h1 class="text-gray-900 dark:text-white font-bold text-xl">Mon App</h1>
  </header>
  <main class="p-6">
    <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
      <h2 class="text-gray-800 dark:text-white font-semibold mb-2">Titre</h2>
      <p class="text-gray-600 dark:text-gray-400 text-sm">Texte secondaire</p>
    </div>
  </main>
  <button onclick="document.documentElement.classList.toggle('dark')"
    class="fixed bottom-6 right-6 bg-gray-800 dark:bg-white text-white dark:text-gray-900 p-3 rounded-full shadow-lg">
    🌙
  </button>
</div>`,

  6:`<!-- Mobile first avec breakpoints Tailwind -->
<div class="flex flex-col md:flex-row gap-6 p-4 md:p-8 lg:p-12">
  <aside class="w-full md:w-64 shrink-0">
    <div class="bg-gray-50 rounded-xl p-4">
      <h2 class="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">Navigation</h2>
      <nav class="flex flex-row md:flex-col gap-2">
        <a href="#" class="text-sm text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50">Dashboard</a>
        <a href="#" class="text-sm text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50">Projets</a>
      </nav>
    </div>
  </aside>
  <main class="flex-1">
    <h1 class="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Contenu principal</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="bg-white border rounded-xl p-4">Card 1</div>
      <div class="bg-white border rounded-xl p-4">Card 2</div>
      <div class="bg-white border rounded-xl p-4 hidden sm:block">Card 3</div>
    </div>
  </main>
</div>`,

  7:`<!-- Group hover : hover sur parent → effets sur enfants -->
<div class="group relative overflow-hidden rounded-xl cursor-pointer">
  <div class="aspect-video bg-gradient-to-br from-blue-500 to-purple-600
    group-hover:scale-105 transition-transform duration-500"></div>
  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300"></div>
  <div class="absolute bottom-0 left-0 right-0 p-4
    translate-y-full group-hover:translate-y-0 transition-transform duration-300">
    <h3 class="text-white font-bold">Projet</h3>
    <p class="text-white/80 text-sm">Voir le détail →</p>
  </div>
</div>`,

  8:`<button class="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium
  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
  hover:bg-blue-700 active:scale-95
  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600
  transition-all duration-200">
  Bouton accessible
</button>
<input type="text" placeholder="Email"
  class="w-full px-4 py-2 border border-gray-300 rounded-lg
  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
  placeholder-gray-400 transition-shadow">`,

  9:`<!-- Espacement et typographie Tailwind -->
<article class="max-w-prose mx-auto px-4 py-8">
  <h1 class="text-3xl font-bold tracking-tight text-gray-900 mb-2">Titre de l'article</h1>
  <p class="text-sm text-gray-500 mb-8">Publié le 20 janvier 2024</p>
  <div class="space-y-6 leading-relaxed text-gray-700">
    <p>Premier paragraphe de l'article avec du texte explicatif...</p>
    <p>Deuxième paragraphe avec plus de détails...</p>
  </div>
  <ul class="mt-6 space-y-2 divide-y divide-gray-100">
    <li class="py-2 text-sm">Élément de liste 1</li>
    <li class="py-2 text-sm">Élément de liste 2</li>
  </ul>
</article>`,

  10:`<!-- Page produit Tailwind complète -->
<div class="min-h-screen bg-white dark:bg-gray-900">
  <nav class="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-10">
    <span class="font-bold text-gray-900 dark:text-white text-xl">Shop</span>
    <button onclick="document.documentElement.classList.toggle('dark')" class="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">🌙</button>
  </nav>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 max-w-5xl mx-auto px-6 py-12">
    <div class="bg-gray-100 dark:bg-gray-800 rounded-2xl aspect-square flex items-center justify-center text-8xl group hover:scale-105 transition-transform duration-300">💻</div>
    <div>
      <span class="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">Nouveau</span>
      <h1 class="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-4 mb-3">Laptop Pro 16"</h1>
      <p class="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">Le laptop ultime pour les développeurs. Performances exceptionnelles, autonomie record.</p>
      <div class="text-4xl font-bold text-gray-900 dark:text-white mb-8">1 299 <span class="text-2xl text-gray-400">€</span></div>
      <div class="flex flex-col sm:flex-row gap-3">
        <button class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors hover:-translate-y-0.5 transform duration-150">Ajouter au panier</button>
        <button class="px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">♡</button>
      </div>
    </div>
  </div>
</div>`
};
function solution(n){const e=document.getElementById('ed'+n);e.value=solutions[n];show(n,'💡 Solution !',true);}
