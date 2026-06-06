<?php
/**
 * Formation PHP — Module 06 : Solutions POO
 */
echo "<!DOCTYPE html><html lang='fr'><head><meta charset='UTF-8'><title>Solutions — Module 06</title>";
echo "<style>body{font-family:monospace;background:#0d1117;color:#e6edf3;padding:2rem;line-height:1.8}h1{color:#8892be}h2{color:#f0c419;margin:1.5rem 0 .5rem}.sol{background:#1a1a2e;border-left:3px solid #3fb950;padding:1rem;margin:.6rem 0;border-radius:6px}.expl{background:#161b22;border-left:3px solid #8892be;padding:.7rem 1rem;margin:.4rem 0;border-radius:4px;font-size:.9rem;color:#b0b9e8}</style></head><body>";
echo "<h1>✅ Solutions — Module 06 : POO</h1>";

// ── Solution 1 — Classe Livre ──────────────────────────────
echo "<h2>Solution 1 🟢 — Classe Livre</h2>";

class Livre {
    // Promotion de propriétés PHP 8 : le constructeur déclare ET initialise les propriétés
    public function __construct(
        public string $titre,
        public string $auteur,
        public float  $prix,
        public int    $annee
    ) {}

    public function estRecent(): bool {
        return $this->annee > 2020;
    }

    // __toString : évite d'écrire une méthode getLabel() ou d'accéder aux props une par une
    public function __toString(): string {
        return sprintf('"%s" par %s (%d) — %.2f €', $this->titre, $this->auteur, $this->annee, $this->prix);
    }

    // : static au lieu de : self pour permettre la surcharge dans les sous-classes
    public function appliquerRemise(float $pct): static {
        $this->prix *= (1 - $pct / 100);
        return $this; // retourne $this pour le chaînage (fluent interface)
    }
}

$livres = [
    new Livre('Clean Code', 'Robert Martin', 35.90, 2008),
    new Livre('PHP 8 Pro', 'Pierre Dupont', 42.00, 2022),
    new Livre('Design Patterns', 'Gang of Four', 55.00, 1994),
];

echo "<div class='sol'>";
foreach ($livres as $l) {
    echo htmlspecialchars((string)$l) . ($l->estRecent() ? ' 🆕' : '') . "<br>";
}
$livres[0]->appliquerRemise(15)->appliquerRemise(10);
echo "Après -15% -10% : " . htmlspecialchars((string)$livres[0]) . "</div>";
echo "<div class='expl'>🔍 La promotion de propriétés (public string \$titre dans le constructeur) est du sucre syntaxique PHP 8 — équivalent à déclarer la propriété + \$this->titre = \$titre, mais en une seule ligne.</div>";

// ── Solution 2 — Héritage ──────────────────────────────────
echo "<h2>Solution 2 🟢 — Héritage Vehicule</h2>";

class Vehicule {
    public function __construct(
        protected string $marque,
        protected int    $vitesseMax
    ) {}

    public function démarrer(): string {
        // static::class retourne le nom de la classe réelle (Voiture, Moto...) pas Vehicule
        return static::class . " {$this->marque} démarre. Vmax: {$this->vitesseMax} km/h";
    }

    public function arreter(): string {
        return static::class . " {$this->marque} s'arrête.";
    }
}

class Voiture extends Vehicule {
    public function __construct(string $marque, int $vmax, private int $nbPortes) {
        parent::__construct($marque, $vmax); // appel obligatoire du parent
    }
    public function klaxonner(): string { return "Tut tut ! ({$this->nbPortes} portes)"; }
}

class Moto extends Vehicule {
    public function __construct(string $marque, int $vmax, private string $carenage) {
        parent::__construct($marque, $vmax);
    }
    public function faire_un_wheelie(): string { return "{$this->marque} fait un wheelie ! ({$this->carenage})"; }
}

$vehicules = [new Voiture('Peugeot', 180, 5), new Moto('Honda', 240, 'intégral')];
echo "<div class='sol'>";
foreach ($vehicules as $v) {
    // Polymorphisme : même méthode, comportement adapté à la classe réelle
    echo htmlspecialchars($v->démarrer()) . "<br>";
}
echo htmlspecialchars($vehicules[0]->klaxonner()) . "<br>";
echo htmlspecialchars($vehicules[1]->faire_un_wheelie()) . "</div>";
echo "<div class='expl'>🔍 static::class (late static binding) retourne la classe réelle lors de l'appel. Si on utilisait self::class, on obtiendrait toujours 'Vehicule' même dans les sous-classes.</div>";

// ── Solution 3 — Interface ─────────────────────────────────
echo "<h2>Solution 3 🟡 — Interface Sérialisable</h2>";

interface Serialisable {
    public function toArray(): array;
    public function toJson(): string;
    public static function fromArray(array $data): static;
}

class Utilisateur implements Serialisable {
    public function __construct(
        public int    $id,
        public string $nom,
        public string $email,
        public string $role = 'user'
    ) {}

    public function toArray(): array {
        // Retourne uniquement les données publiques (pas de mot de passe par ex.)
        return ['id' => $this->id, 'nom' => $this->nom, 'email' => $this->email, 'role' => $this->role];
    }

    public function toJson(): string {
        return json_encode($this->toArray(), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    }

    // static au lieu de self : si une sous-classe appelle fromArray(), elle obtient son propre type
    public static function fromArray(array $data): static {
        return new static(
            $data['id']    ?? 0,
            $data['nom']   ?? '',
            $data['email'] ?? '',
            $data['role']  ?? 'user'
        );
    }
}

$u = new Utilisateur(1, 'Alice', 'alice@example.com', 'admin');
echo "<div class='sol'>";
echo "<pre>" . htmlspecialchars($u->toJson()) . "</pre>";
$u2 = Utilisateur::fromArray(['id' => 2, 'nom' => 'Bob', 'email' => 'bob@example.com']);
echo "Depuis tableau : " . htmlspecialchars((string)$u2->nom) . " — " . htmlspecialchars($u2->role);
echo "</div>";
echo "<div class='expl'>🔍 : static sur fromArray() est crucial pour le polymorphisme de construction. Si AdminUser extends Utilisateur hérite fromArray(), il retournera un AdminUser, pas un Utilisateur de base.</div>";

// ── Solution 4 — Trait ─────────────────────────────────────
echo "<h2>Solution 4 🟡 — Trait Loggable</h2>";

trait Loggable {
    private array $logs = [];

    public function log(string $message): void {
        // Préfixe avec timestamp pour traçabilité
        $this->logs[] = '[' . date('Y-m-d H:i:s') . '] ' . $message;
    }

    public function getLogs(): array  { return $this->logs; }
    public function clearLogs(): void { $this->logs = []; }
}

class Commande {
    use Loggable; // injection du trait — "mixin" PHP

    private string $statut = 'créée';

    public function __construct(
        public readonly int $id,
        public float $montant
    ) {
        $this->log("Commande #{$this->id} créée — {$this->montant} €");
    }

    public function payer(): void {
        $this->statut = 'payée';
        $this->log("Paiement reçu pour la commande #{$this->id}");
    }

    public function expedier(): void {
        if ($this->statut !== 'payée') {
            $this->log("ERREUR : expédition impossible, statut = {$this->statut}");
            return;
        }
        $this->statut = 'expédiée';
        $this->log("Commande #{$this->id} expédiée");
    }
}

$cmd = new Commande(42, 99.90);
$cmd->payer();
$cmd->expedier();

echo "<div class='sol'>";
foreach ($cmd->getLogs() as $entry) {
    echo htmlspecialchars($entry) . "<br>";
}
echo "</div>";
echo "<div class='expl'>🔍 Les traits résolvent le problème du manque d'héritage multiple en PHP. Un trait est un 'copier-coller' intelligent : ses méthodes sont injectées dans la classe, pas héritées. Plusieurs traits peuvent coexister dans une même classe.</div>";

// ── Solution 5 — Singleton + Factory ──────────────────────
echo "<h2>Solution 5 🔴 — Singleton Config + Factory Forme</h2>";

class AppConfig {
    private static ?AppConfig $instance = null;
    private array $data = [];

    // Constructeur privé = empêche new AppConfig() depuis l'extérieur
    private function __construct() {}

    public static function getInstance(): static {
        // Lazy initialization : créé seulement au premier appel
        if (static::$instance === null) {
            static::$instance = new static();
        }
        return static::$instance;
    }

    public function set(string $key, mixed $val): void { $this->data[$key] = $val; }
    public function get(string $key, mixed $default = null): mixed { return $this->data[$key] ?? $default; }
    public function has(string $key): bool { return isset($this->data[$key]); }
    public function all(): array { return $this->data; }
}

abstract class FormeBase {
    abstract public function aire(): float;
    public function describe(): string {
        return static::class . " — aire: " . round($this->aire(), 2);
    }
}

class CercleShape extends FormeBase {
    public function __construct(private float $r) {}
    public function aire(): float { return M_PI * $this->r ** 2; }
}

class RectangleShape extends FormeBase {
    public function __construct(private float $l, private float $h) {}
    public function aire(): float { return $this->l * $this->h; }
}

class FormeFactory {
    public static function créer(string $type, array $params): FormeBase {
        return match($type) {
            // match lève une UnhandledMatchError si type inconnu — on la wrappe
            'cercle'    => new CercleShape($params['rayon'] ?? 1),
            'rectangle' => new RectangleShape($params['l'] ?? 1, $params['h'] ?? 1),
            default     => throw new InvalidArgumentException("Type de forme inconnu : $type"),
        };
    }
}

$cfg = AppConfig::getInstance();
$cfg->set('version', '1.0');
$cfg->set('debug', true);
$cfg2 = AppConfig::getInstance(); // même objet

echo "<div class='sol'>";
echo "Singleton : \$cfg === \$cfg2 ? " . var_export($cfg === $cfg2, true) . "<br>";
echo "Version : " . htmlspecialchars($cfg->get('version')) . "<br>";

$formes = [
    FormeFactory::créer('cercle', ['rayon' => 5]),
    FormeFactory::créer('rectangle', ['l' => 4, 'h' => 6]),
];
foreach ($formes as $f) {
    echo htmlspecialchars($f->describe()) . "<br>";
}

try {
    FormeFactory::créer('triangle', []);
} catch (InvalidArgumentException $e) {
    echo "Exception : " . htmlspecialchars($e->getMessage());
}
echo "</div>";
echo "<div class='expl'>🔍 Le pattern Singleton garantit une unique instance globale — utile pour la config, les connexions DB. Le pattern Factory centralise la création d'objets : le code client ne connaît pas les classes concrètes, seulement l'interface.</div>";

echo "</body></html>";
