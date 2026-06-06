// H01 Exercices — HTML Fondamentaux

function show(id, msg, ok) {
  var el = document.getElementById('out' + id);
  if (!el) { console.error('out' + id + ' introuvable'); return; }
  el.textContent = msg;
  el.className = 'output-area show' + (ok ? '' : ' error');
}

var SOL = {
  1: '<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Ma premiere page HTML">\n  <title>Ma premiere page | Formation Web</title>\n</head>\n<body>\n  <h1>Bienvenue sur ma page</h1>\n  <p>Ceci est mon premier paragraphe en HTML !</p>\n</body>\n</html>',
  2: '<h1>HTML — Le langage du Web</h1>\n<h2>Definition</h2>\n<p>Le sigle <abbr title="HyperText Markup Language">HTML</abbr> signifie HyperText Markup Language.\nC\'est le langage <em>fondamental</em> du web, <strong>indispensable</strong> a tout developpeur.</p>\n<blockquote>\n  "La toile n\'est qu\'un ensemble de documents lies" — Tim Berners-Lee\n</blockquote>',
  3: '<h1>Menu du restaurant Le Code</h1>\n<ol>\n  <li>Entrees\n    <ul>\n      <li>Soupe de la mer</li>\n      <li>Salade nicoise</li>\n      <li>Carpaccio de boeuf</li>\n    </ul>\n  </li>\n  <li>Plats\n    <ul>\n      <li>Magret de canard</li>\n      <li>Risotto aux champignons</li>\n      <li>Filet de bar</li>\n    </ul>\n  </li>\n  <li>Desserts\n    <ul>\n      <li>Tarte tatin</li>\n      <li>Fondant au chocolat</li>\n    </ul>\n  </li>\n</ol>',
  4: '<nav>\n  <ul>\n    <li><a href="#accueil">Accueil</a></li>\n    <li><a href="#contact">Contact</a></li>\n    <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>\n  </ul>\n  <p>\n    <a href="mailto:contact@example.com">contact@example.com</a> |\n    <a href="tel:+33612345678">06 12 34 56 78</a>\n  </p>\n</nav>',
  5: '<img src="photo.jpg" alt="Equipe de developpeurs autour d\'un tableau blanc" width="800" height="450">\n\n<img src="separateur.png" alt="" role="presentation">\n\n<figure>\n  <img src="devtools.png" alt="Capture des DevTools Chrome" width="1200" height="700">\n  <figcaption>Fig. 1 — Les DevTools permettent d\'inspecter le DOM</figcaption>\n</figure>',
  6: '<table>\n  <caption>Notes — Formation Web 2024</caption>\n  <thead>\n    <tr>\n      <th scope="col">Etudiant</th>\n      <th scope="col">HTML</th>\n      <th scope="col">CSS</th>\n      <th scope="col">JavaScript</th>\n      <th scope="col">Moyenne</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr><td>Alice</td><td>17</td><td>16</td><td>18</td><td>17.0</td></tr>\n    <tr><td>Bob</td><td>14</td><td>15</td><td>12</td><td>13.7</td></tr>\n    <tr><td>Clara</td><td>19</td><td>18</td><td>20</td><td>19.0</td></tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="4"><strong>Moyenne de promotion</strong></td>\n      <td><strong>16.6</strong></td>\n    </tr>\n  </tfoot>\n</table>',
  7: '<form action="/contact" method="POST">\n  <div>\n    <label for="nom">Nom *</label>\n    <input type="text" id="nom" name="nom" required placeholder="Votre nom">\n  </div>\n  <div>\n    <label for="email">Email *</label>\n    <input type="email" id="email" name="email" required placeholder="votre@email.com">\n  </div>\n  <div>\n    <label for="tel">Telephone</label>\n    <input type="tel" id="tel" name="tel">\n  </div>\n  <div>\n    <label for="sujet">Sujet</label>\n    <select id="sujet" name="sujet">\n      <option value="">-- Choisir --</option>\n      <option value="info">Information</option>\n      <option value="devis">Devis</option>\n      <option value="bug">Probleme</option>\n      <option value="autre">Autre</option>\n    </select>\n  </div>\n  <div>\n    <label for="msg">Message *</label>\n    <textarea id="msg" name="msg" rows="5" required maxlength="500"></textarea>\n  </div>\n  <button type="submit">Envoyer</button>\n  <button type="reset">Effacer</button>\n</form>',
  8: '<form action="/inscription" method="POST">\n  <fieldset>\n    <legend>Genre</legend>\n    <label><input type="radio" name="genre" value="h" required> Homme</label>\n    <label><input type="radio" name="genre" value="f"> Femme</label>\n    <label><input type="radio" name="genre" value="nr"> Non renseigne</label>\n  </fieldset>\n  <fieldset>\n    <legend>Langages</legend>\n    <label><input type="checkbox" name="lang" value="html"> HTML</label>\n    <label><input type="checkbox" name="lang" value="css"> CSS</label>\n    <label><input type="checkbox" name="lang" value="js"> JavaScript</label>\n  </fieldset>\n  <div>\n    <label for="naissance">Date de naissance</label>\n    <input type="date" id="naissance" name="naissance" min="1940-01-01" max="2010-12-31">\n  </div>\n  <div>\n    <label for="avatar">Photo</label>\n    <input type="file" id="avatar" name="avatar" accept="image/*">\n  </div>\n  <div>\n    <label><input type="checkbox" name="cgu" required> J\'accepte les CGU *</label>\n  </div>\n  <button type="submit">S\'inscrire</button>\n</form>',
  9: '<header>\n  <nav>\n    <ul>\n      <li><a href="/">Accueil</a></li>\n      <li><a href="/blog">Blog</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <article>\n    <header>\n      <h1>Titre de l\'article</h1>\n      <time datetime="2024-01-15">15 janvier 2024</time>\n    </header>\n    <section>\n      <h2>Introduction</h2>\n      <p>Corps de l\'article...</p>\n    </section>\n  </article>\n  <aside>\n    <h2>A lire aussi</h2>\n    <ul><li><a href="#">Article lie</a></li></ul>\n  </aside>\n</main>\n<footer>\n  <p>&copy; 2024 Mon Site</p>\n</footer>',
  10: '<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Article HTML5">\n  <title>Mon Blog</title>\n</head>\n<body>\n  <a href="#contenu" style="position:absolute;top:-9999px">Aller au contenu</a>\n  <header>\n    <h1>Mon Blog</h1>\n    <nav><ul><li><a href="/">Accueil</a></li></ul></nav>\n  </header>\n  <main id="contenu">\n    <article>\n      <header>\n        <h2>Introduction HTML5</h2>\n        <time datetime="2024-01-20">20 janvier 2024</time>\n      </header>\n      <figure>\n        <img src="html5.png" alt="Logo HTML5" width="200" height="200">\n        <figcaption>Logo HTML5</figcaption>\n      </figure>\n      <section><h3>Definition</h3><p>HTML5 est la version moderne.</p></section>\n    </article>\n    <aside>\n      <form role="search" action="/recherche" method="GET">\n        <label for="q">Recherche</label>\n        <input type="search" id="q" name="q">\n        <button type="submit">OK</button>\n      </form>\n    </aside>\n  </main>\n  <footer>\n    <address><a href="mailto:contact@monblog.fr">contact@monblog.fr</a></address>\n    <p>&copy; 2024 Mon Blog</p>\n  </footer>\n</body>\n</html>'
};

function valider(num) {
  console.log('valider(' + num + ') appele');
  var code = document.getElementById('ed' + num).value;
  var msg = '';
  if (num === 1) {
    if (!/<!doctype\s+html/i.test(code)) msg = '❌ <!DOCTYPE html> manquant';
    else if (!/<html[^>]+lang=/i.test(code)) msg = '❌ lang= manquant sur html';
    else if (!/<meta[^>]+charset/i.test(code)) msg = '❌ meta charset manquant';
    else if (!/<meta[^>]+viewport/i.test(code)) msg = '❌ meta viewport manquant';
    else if (!/<title>[^<]+<\/title>/i.test(code)) msg = '❌ title manquant';
    else if (!/<meta[^>]+description/i.test(code)) msg = '❌ meta description manquant';
    else if (!/<h1>[^<]+<\/h1>/i.test(code)) msg = '❌ h1 manquant';
    else if (!/<p>[^<]+<\/p>/i.test(code)) msg = '❌ p manquant';
    else msg = '✅ Parfait ! Structure HTML valide et complete.';
  } else if (num === 2) {
    if (!/<h1>/i.test(code)) msg = '❌ h1 manquant';
    else if (!/<h2>/i.test(code)) msg = '❌ h2 manquant';
    else if (!/<strong>/i.test(code)) msg = '❌ strong manquant';
    else if (!/<em>/i.test(code)) msg = '❌ em manquant';
    else if (!/<abbr/i.test(code)) msg = '❌ abbr manquant';
    else if (!/<blockquote/i.test(code)) msg = '❌ blockquote manquant';
    else msg = '✅ Balisage semantique correct !';
  } else if (num === 3) {
    if (!/<ol>/i.test(code)) msg = '❌ ol manquant (liste ordonnee)';
    else if (!/<ul>/i.test(code)) msg = '❌ ul manquant (liste non ordonnee)';
    else if ((code.match(/<li>/gi)||[]).length < 6) msg = '❌ Ajoutez au moins 2-3 plats par categorie';
    else msg = '✅ Menu avec listes imbriquees correct !';
  } else if (num === 4) {
    if (!/<nav>/i.test(code)) msg = '❌ nav manquant';
    else if (!/target=["']_blank["']/i.test(code)) msg = '❌ target="_blank" manquant';
    else if (!/rel=["'][^"']*noopener/i.test(code)) msg = '❌ rel="noopener" manquant';
    else if (!/href=["']#[^"']+["']/i.test(code)) msg = '❌ ancre interne #... manquante';
    else if (!/href=["']mailto:/i.test(code)) msg = '❌ lien mailto: manquant';
    else if (!/href=["']tel:/i.test(code)) msg = '❌ lien tel: manquant';
    else msg = '✅ Navigation complete et securisee !';
  } else if (num === 5) {
    if (!/<img[^>]+alt=["'][^"']+["']/i.test(code)) msg = '❌ image informative : alt descriptif manquant';
    else if (!/<img[^>]+alt=(["'])\1/i.test(code)) msg = '❌ image decorative : alt="" manquant';
    else if (!/<figure>/i.test(code)) msg = '❌ figure manquant';
    else if (!/<figcaption>/i.test(code)) msg = '❌ figcaption manquant';
    else msg = '✅ Images correctement balisees et accessibles !';
  } else if (num === 6) {
    if (!/<table>/i.test(code)) msg = '❌ table manquant';
    else if (!/<caption>/i.test(code)) msg = '❌ caption manquant';
    else if (!/<thead>/i.test(code)) msg = '❌ thead manquant';
    else if (!/<tbody>/i.test(code)) msg = '❌ tbody manquant';
    else if (!/<tfoot>/i.test(code)) msg = '❌ tfoot manquant';
    else if (!/scope=["']col["']/i.test(code)) msg = '❌ scope="col" manquant';
    else msg = '✅ Tableau accessible et complet !';
  } else if (num === 7) {
    if (!/<form[^>]+action/i.test(code)) msg = '❌ action= manquant';
    else if (!/<form[^>]+method/i.test(code)) msg = '❌ method= manquant';
    else if (!/<label[^>]+for=/i.test(code)) msg = '❌ label for= manquant';
    else if (!/<input[^>]+type=["']email["']/i.test(code)) msg = '❌ input email manquant';
    else if (!/<select/i.test(code)) msg = '❌ select manquant';
    else if (!/<textarea/i.test(code)) msg = '❌ textarea manquant';
    else if (!/required/i.test(code)) msg = '❌ required manquant';
    else if (!/<button[^>]+type=["']submit["']/i.test(code)) msg = '❌ button submit manquant';
    else msg = '✅ Formulaire de contact complet !';
  } else if (num === 8) {
    if (!/<fieldset>/i.test(code)) msg = '❌ fieldset manquant';
    else if (!/<legend>/i.test(code)) msg = '❌ legend manquant';
    else if (!/<input[^>]+type=["']radio["']/i.test(code)) msg = '❌ input radio manquant';
    else if (!/<input[^>]+type=["']checkbox["']/i.test(code)) msg = '❌ input checkbox manquant';
    else if (!/<input[^>]+type=["']date["']/i.test(code)) msg = '❌ input date manquant';
    else if (!/<input[^>]+type=["']file["'][^>]+accept/i.test(code)) msg = '❌ input file accept= manquant';
    else msg = '✅ Formulaire avance complet !';
  } else if (num === 9) {
    if (!/<header>/i.test(code)) msg = '❌ header manquant';
    else if (!/<nav>/i.test(code)) msg = '❌ nav manquant';
    else if (!/<main>/i.test(code)) msg = '❌ main manquant';
    else if (!/<article>/i.test(code)) msg = '❌ article manquant';
    else if (!/<aside>/i.test(code)) msg = '❌ aside manquant';
    else if (!/<footer>/i.test(code)) msg = '❌ footer manquant';
    else msg = '✅ Structure semantique HTML5 correcte !';
  } else if (num === 10) {
    if (!/<!doctype\s+html/i.test(code)) msg = '❌ DOCTYPE manquant';
    else if (!/<header>/i.test(code)) msg = '❌ header manquant';
    else if (!/<nav>/i.test(code)) msg = '❌ nav manquant';
    else if (!/<main>/i.test(code)) msg = '❌ main manquant';
    else if (!/<article>/i.test(code)) msg = '❌ article manquant';
    else if (!/<aside>/i.test(code)) msg = '❌ aside manquant';
    else if (!/<footer>/i.test(code)) msg = '❌ footer manquant';
    else if (!/<time[^>]+datetime/i.test(code)) msg = '❌ time datetime manquant';
    else if (!/<figure>/i.test(code)) msg = '❌ figure manquant';
    else if (!/<input[^>]+type=["']search["']/i.test(code)) msg = '❌ input search manquant';
    else if (!/<address>/i.test(code)) msg = '❌ address manquant';
    else msg = '✅ Page de blog complete et accessible !';
  }
  show(num, msg, msg.charAt(0) === '✅');
}

function solution(num) {
  console.log('solution(' + num + ') appele');
  var ed = document.getElementById('ed' + num);
  if (!ed) { console.error('ed' + num + ' introuvable'); return; }
  ed.value = SOL[num];
  show(num, '💡 Solution affichee !', true);
}
