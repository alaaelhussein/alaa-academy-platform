<?php
/**
 * Formation PHP — Module 06 : POO — Exercices
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Exercices — Module 06</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.7}h1{color:#8892be}h2{color:#f0c419;margin:1.5rem 0 .5rem}.todo{background:#1a1a2e;border-left:3px solid #8892be;padding:.8rem;margin:.5rem 0;border-radius:4px}</style></head><body>";
echo "<h1>📝 Exercices — Module 06 : POO</h1>";

// ── Ex 1 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 1 🟢 — Classe Livre</h2>";
echo "<div class='todo'>TODO : Créez une classe Livre avec :
- Propriétés : titre (string), auteur (string), prix (float), annee (int)
- Constructeur avec promotion de propriétés (PHP 8.0)
- Méthode estRecent() : true si annee > 2020
- Méthode __toString() : 'Titre par Auteur (Année) — Prix €'
- Méthode appliquerRemise(float \$pct): static (fluent)
Créez 3 livres et affichez-les.</div>";

// ── Ex 2 🟢 ───────────────────────────────────────────────
echo "<h2>Exercice 2 🟢 — Héritage Vehicule</h2>";
echo "<div class='todo'>TODO : Créez une hiérarchie :
- Classe Vehicule : marque, vitesseMax, démarrer(), arreter()
- Classe Voiture extends Vehicule : nbPortes, klaxonner()
- Classe Moto extends Vehicule : typeCarénage, faire_un_wheelie()
- Polymorphisme : boucle foreach qui appelle démarrer() sur chaque véhicule
Utilisez parent::__construct() correctement.</div>";

// ── Ex 3 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 3 🟡 — Interface Sérialisable</h2>";
echo "<div class='todo'>TODO : Créez une interface Sérialisable avec :
- toArray(): array
- toJson(): string
- fromArray(array \$data): static (méthode statique)
Implémentez-la dans une classe Utilisateur (id, nom, email, role).
Testez : \$u->toJson() et Utilisateur::fromArray([...]).</div>";

// ── Ex 4 🟡 ───────────────────────────────────────────────
echo "<h2>Exercice 4 🟡 — Trait Loggable</h2>";
echo "<div class='todo'>TODO : Créez un trait Loggable avec :
- \$logs = [] en propriété privée
- log(string \$message): void (ajoute '[Y-m-d H:i:s] message')
- getLogs(): array
- clearLogs(): void
Utilisez ce trait dans une classe Commande (id, montant, statut).
Loggez chaque changement de statut.</div>";

// ── Ex 5 🔴 ───────────────────────────────────────────────
echo "<h2>Exercice 5 🔴 — Singleton Config + Factory</h2>";
echo "<div class='todo'>TODO : Implémentez deux patterns :
1. Singleton Config : stocke les paramètres app (db_host, debug, version)
   - getInstance() retourne toujours la même instance
   - set/get/has/all() comme méthodes
2. Factory FormePHP :
   - créer(string \$type, array \$params): Forme
   - Types : 'cercle', 'rectangle', 'triangle'
   - Lève InvalidArgumentException si type inconnu
Testez : Config::getInstance()->set('version', '1.0')
         FormePHP::créer('cercle', ['rayon' => 5])</div>";

echo "</body></html>";
