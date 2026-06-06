// H03 — Exercices CSS Avancé
function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function show(id,msg,ok){const el=document.getElementById('out'+id);if(!el)return;el.textContent=msg;el.className='output-area show'+(ok?'':' error');}

const validations={
  1(c){return /@keyframes/.test(c)&&/animation/.test(c)?'✅ Animation @keyframes correcte !':'❌ @keyframes ou animation manquant';},
  2(c){return /transition/.test(c)&&/transform/.test(c)&&/:hover/.test(c)?'✅ Transition + transform au hover !':'❌ transition, transform ou :hover manquant';},
  3(c){return /transform-style\s*:\s*preserve-3d/.test(c)&&/backface-visibility\s*:\s*hidden/.test(c)?'✅ Flip card 3D correct !':'❌ transform-style: preserve-3d ou backface-visibility: hidden manquant';},
  4(c){return /backdrop-filter/.test(c)&&/rgba/.test(c)?'✅ Glassmorphism correct !':'❌ backdrop-filter ou rgba manquant';},
  5(c){return /clip-path/.test(c)?'✅ clip-path présent !':'❌ clip-path manquant';},
  6(c){return /filter/.test(c)&&/:hover/.test(c)?'✅ Filtre avec hover !':'❌ filter ou :hover manquant';},
  7(c){return /container-type/.test(c)&&/@container/.test(c)?'✅ Container Query correct !':'❌ container-type ou @container manquant';},
  8(c){return /:has\(/.test(c)?'✅ :has() utilisé !':'❌ :has() manquant';},
  9(c){return /::before|::after/.test(c)&&/content\s*:/.test(c)?'✅ Pseudo-élément avec content !':'❌ ::before/::after avec content manquant';},
  10(c){const ok=[/@keyframes/.test(c),/backdrop-filter/.test(c),/@container|container-type/.test(c),/transition/.test(c)];const n=ok.filter(Boolean).length;return n===4?'✅ Animation Studio complet !':'❌ Éléments manquants : '+['@keyframes','backdrop-filter','container-type','transition'].filter((_,i)=>!ok[i]).join(', ');},
};
function valider(n){const c=document.getElementById('ed'+n).value;const m=validations[n](c);show(n,m,m.startsWith('✅'));}

const solutions={
  1:`@keyframes bounceIn {
  0%   { opacity: 0; transform: scale(0.3); }
  50%  { opacity: 1; transform: scale(1.1); }
  80%  { transform: scale(0.9); }
  100% { transform: scale(1); }
}
.card { animation: bounceIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
@media (prefers-reduced-motion: reduce) {
  .card { animation: none; opacity: 1; }
}`,
  2:`.btn {
  background: #3b82f6; color: white;
  padding: 0.7rem 1.5rem; border: none; border-radius: 8px; cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease, background 0.2s;
}
.btn:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 8px 24px rgba(59,130,246,0.4);
  background: #1d4ed8;
}
.btn:active { transform: scale(0.97); }`,
  3:`.flip-container { perspective: 1000px; width: 280px; height: 180px; }
.flipper { transform-style: preserve-3d; transition: transform 0.6s ease; position: relative; width:100%; height:100%; }
.flip-container:hover .flipper { transform: rotateY(180deg); }
.front, .back { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: 700; }
.front { background: #3b82f6; color: white; }
.back  { background: #8b5cf6; color: white; transform: rotateY(180deg); }`,
  4:`.hero { background: linear-gradient(135deg, #667eea, #764ba2); min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.glass-card {
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3);
}`,
  5:`.shape-circle  { clip-path: circle(50%); }
.shape-tri     { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }
.shape-hex     { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }
.hero-diagonal { clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); }
.reveal-text { clip-path: inset(0 100% 0 0); transition: clip-path 0.7s cubic-bezier(0.76,0,0.24,1); }
.reveal-text.in { clip-path: inset(0 0% 0 0); }`,
  6:`.photo { filter: grayscale(80%) contrast(110%); transition: filter 0.5s ease; }
.photo:hover { filter: none; }
.card-img { filter: brightness(0.9) saturate(1.2); transition: filter 0.3s; }
.card:hover .card-img { filter: brightness(1.1) saturate(1.5); }
.logo { filter: drop-shadow(0 4px 8px rgba(59,130,246,0.5)); }`,
  7:`.widget-wrapper { container-type: inline-size; container-name: widget; }
@container widget (min-width: 400px) {
  .widget { display: flex; gap: 1rem; align-items: center; }
  .widget-icon { font-size: 3rem; }
}
@container widget (max-width: 300px) {
  .widget-title { font-size: 0.85rem; }
  .widget-subtitle { display: none; }
}`,
  8:`.card:has(img) { padding: 0; overflow: hidden; }
.card:has(img) .card-body { padding: 1.2rem; }
label:has(input:checked) { color: #3b82f6; font-weight: 700; }
form:has(input:invalid:not(:placeholder-shown)) .error-msg { display: block; }
.section:has(> h2) { border-left: 3px solid #3b82f6; padding-left: 1rem; }`,
  9:`.nav-link { position: relative; text-decoration: none; color: #64748b; }
.nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: #3b82f6; transition: width 0.3s ease; }
.nav-link:hover::after { width: 100%; }
.nav-link:hover { color: #1e293b; }
.badge { position: relative; display: inline-block; }
.badge::before { content: attr(data-count); position: absolute; top: -8px; right: -8px; background: #ef4444; color: white; font-size: 0.65rem; font-weight: 700; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }`,
  10:`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
@keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(59,130,246,0.3)} 50%{box-shadow:0 0 40px rgba(59,130,246,0.7)} }
body { background: linear-gradient(135deg,#0f172a,#1e1b4b); min-height:100vh; }
.glass-card { background:rgba(255,255,255,0.07); backdrop-filter:blur(16px); border:1px solid rgba(255,255,255,0.12); border-radius:20px; animation:float 4s ease-in-out infinite, glow 3s ease-in-out infinite; }
.container-wrap { container-type:inline-size; }
@container (min-width:500px) { .grid { display:grid; grid-template-columns:1fr 1fr; } }
.btn { transition:transform 0.2s,box-shadow 0.2s; }
.btn:hover { transform:translateY(-3px); box-shadow:0 8px 24px rgba(59,130,246,0.4); }`
};
function solution(n){const e=document.getElementById('ed'+n);e.value=solutions[n];show(n,'💡 Solution !',true);}
