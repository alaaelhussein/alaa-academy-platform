# Module 05 — Asynchrone

## Pourquoi l'asynchrone ?

JavaScript est **mono-thread** : il ne peut faire qu'une chose à la fois.
Sans async, un `fetch` qui prend 2 secondes bloquerait toute la page.
L'asynchrone permet de dire : "Lance ça, et quand c'est prêt, exécute ça."

---

## 1. setTimeout & setInterval

```js
// Exécuter UNE FOIS après un délai (ms)
setTimeout(() => {
  console.log("1 seconde plus tard !");
}, 1000);

// Répéter à interval régulier
const timer = setInterval(() => {
  console.log("Toutes les 2 secondes");
}, 2000);

// Arrêter le timer
clearInterval(timer);
```

❌ **Erreur fréquente :**
```js
setTimeout(maFonction(), 1000); // appelle maFonction IMMÉDIATEMENT
setTimeout(maFonction,   1000); // ✅ passe la référence de la fonction
```

---

## 2. Promises

Une Promise représente une valeur qui n'est pas encore disponible.

**États :** pending → resolved (fulfilled) ou rejected

```js
// Créer une Promise
const maPromise = new Promise((resolve, reject) => {
  const succes = Math.random() > 0.5;
  if (succes) {
    resolve("Ça a marché !");
  } else {
    reject("Erreur !");
  }
});

// Consommer une Promise
maPromise
  .then(valeur => console.log("Succès :", valeur))
  .catch(erreur => console.log("Échec :", erreur))
  .finally(() => console.log("Toujours exécuté"));
```

---

## 3. async / await — la syntaxe moderne

`async/await` est du "sucre syntaxique" par-dessus les Promises.
Plus lisible, plus proche du code synchrone.

```js
// Une fonction async retourne toujours une Promise
async function chargerDonnees() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json(); // .json() est aussi async
    return data;
  } catch (erreur) {
    console.error("Erreur :", erreur);
  }
}

// Appeler une fonction async
chargerDonnees().then(data => console.log(data));
// ou dans un contexte async :
const data = await chargerDonnees();
```

💡 **Astuce :** `await` ne peut s'utiliser QUE dans une fonction `async`.

❌ **Erreur fréquente :**
```js
// await en dehors d'une fonction async → SyntaxError
const data = await fetch(url); // ❌ au niveau module sans "type=module"

async function ok() {
  const data = await fetch(url); // ✅
}
```

---

## 4. fetch() — appeler une API

```js
async function getUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  // Toujours vérifier le statut HTTP
  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const users = await response.json();
  return users;
}
```

**Avec des paramètres (POST, headers) :**
```js
const response = await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nom: "Alice" }),
});
```

---

## 5. Promises en parallèle

```js
// Attendre TOUTES les promises (en parallèle, plus rapide)
const [users, posts] = await Promise.all([
  fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
  fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
]);
// users ET posts sont disponibles en même temps
```

---

## 6. try / catch / finally

```js
async function exemple() {
  try {
    const data = await fetch('/api/donnees').then(r => r.json());
    afficher(data);
  } catch (err) {
    // Réseau coupé, JSON invalide, erreur serveur...
    console.error("Quelque chose a raté :", err.message);
    afficherErreur();
  } finally {
    // Toujours exécuté — pour cacher un spinner par ex.
    cacherChargement();
  }
}
```

---

## Résumé rapide

| Concept | Usage |
|---------|-------|
| `setTimeout` | délai unique |
| `setInterval` | répétition |
| `Promise` | valeur future |
| `async/await` | syntaxe lisible pour les promises |
| `fetch()` | appel HTTP |
| `Promise.all()` | plusieurs calls en parallèle |
| `try/catch` | gérer les erreurs async |
