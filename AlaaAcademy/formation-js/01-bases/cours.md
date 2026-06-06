# Module 01 — Les Bases de JavaScript

## 1. Variables : `var`, `let`, `const`

```js
var ancien = "évite var, c'est l'ancien système"  // fonction-scoped, éviter
let compteur = 0          // peut changer
const PI = 3.14159        // ne peut PAS changer
```

> **Règle simple :** utilise `const` par défaut, `let` quand tu dois modifier.

❌ **Erreur fréquente :**
```js
const age = 20;
age = 21; // TypeError: Assignment to constant variable
```

---

## 2. Types de données

```js
let texte   = "bonjour"        // string
let nombre  = 42               // number
let decimal = 3.14             // number (pas de distinction en JS)
let vrai    = true             // boolean
let faux    = false            // boolean
let rien    = null             // null (absence intentionnelle)
let inconnu = undefined        // undefined (pas encore défini)
```

Pour connaître le type :
```js
typeof "bonjour"   // "string"
typeof 42          // "number"
typeof true        // "boolean"
typeof undefined   // "undefined"
typeof null        // "object" ← piège connu de JS !
```

💡 **Astuce :** `console.log(typeof maVariable)` pour débugger rapidement.

---

## 3. Opérateurs

```js
// Arithmétiques
10 + 3   // 13
10 - 3   // 7
10 * 3   // 30
10 / 3   // 3.333...
10 % 3   // 1  (modulo = reste de la division)
2 ** 3   // 8  (puissance)

// Comparaison (toujours utiliser ===, jamais ==)
5 === 5   // true  — égalité stricte (valeur ET type)
5 == "5"  // true  — égalité laxiste (évite !)
5 !== 3   // true  — différent strict
5 > 3     // true
5 >= 5    // true

// Logiques
true && false  // false (ET)
true || false  // true  (OU)
!true          // false (NON)
```

❌ **Erreur fréquente :**
```js
0 == false   // true  (avec ==)
0 === false  // false (avec ===) ← correct
```

---

## 4. Conditions

```js
let score = 75;

if (score >= 90) {
  console.log("Excellent");
} else if (score >= 70) {
  console.log("Bien");        // ← s'affiche
} else {
  console.log("À améliorer");
}
```

**Switch** (pour plusieurs cas précis) :
```js
let jour = "lundi";

switch (jour) {
  case "lundi":
    console.log("Début de semaine");
    break;
  case "vendredi":
    console.log("Fin de semaine");
    break;
  default:
    console.log("Milieu de semaine");
}
```

❌ **Erreur fréquente :** oublier le `break` dans un switch → les cases "tombent" les uns dans les autres.

💡 **Astuce — Opérateur ternaire :**
```js
let message = score >= 70 ? "Reçu" : "Recalé";
// équivalent à if/else mais en une ligne
```

---

## 5. Boucles

**for** (quand on connaît le nombre d'itérations) :
```js
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}
```

**while** (quand on ne sait pas combien de tours) :
```js
let n = 1;
while (n <= 5) {
  console.log(n);
  n++; // sans ça : boucle infinie !
}
```

**for...of** (pour parcourir un tableau) :
```js
const fruits = ["pomme", "banane", "cerise"];
for (const fruit of fruits) {
  console.log(fruit);
}
```

❌ **Erreur fréquente :**
```js
while (true) {
  // sans condition de sortie → crash navigateur
}
```

💡 **Astuce :** préfère `for...of` sur les tableaux, c'est plus lisible que `for (let i=0; i<arr.length; i++)`.

---

## Résumé rapide

| Concept | À retenir |
|---------|-----------|
| `const` | valeur fixe (défaut) |
| `let` | valeur variable |
| `===` | comparaison toujours stricte |
| `%` | modulo (pair/impair : `n % 2 === 0`) |
| `for...of` | boucle sur tableau |
