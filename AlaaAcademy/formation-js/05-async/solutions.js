// ============================================================
// MODULE 05 — SOLUTIONS
// ============================================================

// SOLUTION 1
function simulerChargement(ms) {
  console.log("Chargement...");
  return new Promise(resolve => setTimeout(resolve, ms));
}

simulerChargement(2000).then(() => console.log("Terminé !"));


// SOLUTION 2
function lancerDe() {
  return new Promise((resolve, reject) => {
    const resultat = Math.floor(Math.random() * 6) + 1;
    if (resultat > 3) {
      resolve(`Tu gagnes : ${resultat}`);
    } else {
      reject(`Tu perds : ${resultat}`);
    }
  });
}

lancerDe()
  .then(msg => console.log(msg))
  .catch(msg => console.log(msg));


// SOLUTION 3
async function getUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const users = await response.json();
    users.forEach((u, i) => {
      console.log(`${i + 1}. ${u.name} — ${u.email}`);
    });
  } catch (err) {
    console.error("Erreur :", err.message);
  }
}

getUsers();


// SOLUTION 4
async function chargerPosts() {
  const zone = document.querySelector('#zone-posts');
  if (!zone) return;

  zone.innerHTML = '<p>Chargement...</p>';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const posts = await response.json();
    zone.innerHTML = posts
      .map(p => `<div style="margin-bottom:1rem;padding:0.8rem;background:#21262d;border-radius:8px;">
        <strong>${p.title}</strong>
        <p style="margin-top:0.4rem;color:#8b949e;font-size:0.85rem;">${p.body}</p>
      </div>`)
      .join('');
  } catch (err) {
    zone.textContent = "Erreur de chargement.";
  }
}

document.querySelector('#btn-charger')?.addEventListener('click', chargerPosts);


// SOLUTION 5
async function getUserWithPosts(userId) {
  try {
    const [user, posts] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(r => r.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`).then(r => r.json()),
    ]);
    console.log(`${user.name} a ${posts.length} posts`);
  } catch (err) {
    console.error(err);
  }
}

getUserWithPosts(1); // Leanne Graham a 10 posts
