<?php
declare(strict_types=1);

/**
 * Formation Laravel — Module 01 : PHP 8.x Moderne
 * Solutions commentées
 *
 * Exécuter : php solutions.php
 */

echo "=== Solutions PHP 8.x Moderne ===\n\n";

/* ─── SOLUTION 1 : readonly + constructor promotion ─── */
echo "--- Solution 1 : Produit ---\n";

final class Produit {
    public function __construct(
        public readonly int    $id,
        public readonly string $nom,
        public readonly float  $prix,
        public readonly int    $stock = 0,
    ) {}

    public function estDisponible(): bool {
        return $this->stock > 0;
    }

    public function appliquerRemise(float $pct): static {
        $nouveauPrix = round($this->prix * (1 - $pct / 100), 2);
        return new static($this->id, $this->nom, $nouveauPrix, $this->stock);
    }

    public function __toString(): string {
        return "{$this->nom} ({$this->prix}€) — stock: {$this->stock}";
    }
}

$p = new Produit(1, 'Clavier', 49.99, 10);
echo $p->nom . "\n";                                        // Clavier
echo ($p->estDisponible() ? 'Dispo' : 'Rupture') . "\n";  // Dispo
$soldes = $p->appliquerRemise(20);
echo "Soldes: {$soldes->prix}€\n";                         // Soldes: 39.99€
try { $p->prix = 50; } catch (\Error $e) { echo "readonly: OK\n"; }


/* ─── SOLUTION 2 : Enum Statut ─── */
echo "\n--- Solution 2 : Enum Statut ---\n";

enum Statut: string {
    case Todo       = 'todo';
    case InProgress = 'in_progress';
    case Done       = 'done';

    public function label(): string {
        return match($this) {
            Statut::Todo       => 'À faire',
            Statut::InProgress => 'En cours',
            Statut::Done       => 'Terminé',
        };
    }

    public function isComplete(): bool {
        return $this === Statut::Done;
    }

    public function nextStatus(): ?static {
        return match($this) {
            Statut::Todo       => Statut::InProgress,
            Statut::InProgress => Statut::Done,
            Statut::Done       => null,
        };
    }

    public function color(): string {
        return match($this) {
            Statut::Todo       => 'gray',
            Statut::InProgress => 'blue',
            Statut::Done       => 'green',
        };
    }
}

$s = Statut::Todo;
echo $s->label() . "\n";           // À faire
echo $s->value . "\n";             // todo
$next = $s->nextStatus();
echo $next->label() . "\n";        // En cours
echo ($next->isComplete() ? 'Complet' : 'En cours') . "\n"; // En cours
echo (Statut::Done->nextStatus() === null ? 'Done=null OK' : 'ERR') . "\n";


/* ─── SOLUTION 3 : match() TVA ─── */
echo "\n--- Solution 3 : TVA ---\n";

function calculerTVA(string $categorie, float $prix): float {
    $taux = match($categorie) {
        'alimentaire', 'medicament' => 5.5,
        'livre', 'presse'           => 2.1,
        'restauration'              => 10.0,
        default                     => 20.0,
    };
    return round($prix * $taux / 100, 2);
}

echo calculerTVA('alimentaire', 100) . "\n"; // 5.5
echo calculerTVA('livre', 100) . "\n";       // 2.1
echo calculerTVA('standard', 100) . "\n";    // 20.0
echo calculerTVA('inconnu', 100) . "\n";     // 20.0


/* ─── SOLUTION 4 : Trait Timestampable ─── */
echo "\n--- Solution 4 : Trait Timestampable ---\n";

trait Timestampable {
    private ?DateTimeImmutable $createdAt = null;
    private ?DateTimeImmutable $updatedAt = null;

    public function initTimestamps(): void {
        if ($this->createdAt === null) {
            $this->createdAt = new DateTimeImmutable();
            $this->updatedAt = $this->createdAt;
        }
    }

    public function touch(): void {
        $this->updatedAt = new DateTimeImmutable();
    }

    public function getCreatedAt(): ?DateTimeImmutable {
        return $this->createdAt;
    }

    public function getUpdatedAt(): ?DateTimeImmutable {
        return $this->updatedAt;
    }

    public function getAge(): string {
        if ($this->createdAt === null) return 'jamais créé';
        $diff = $this->createdAt->diff(new DateTimeImmutable());
        if ($diff->days > 0) return "créé il y a {$diff->days} jour(s)";
        if ($diff->h > 0)    return "créé il y a {$diff->h} heure(s)";
        return "créé il y a {$diff->i} minute(s)";
    }
}

class Article {
    use Timestampable;

    public function __construct(public readonly string $titre) {
        $this->initTimestamps();
    }
}

$a = new Article('Mon article');
echo $a->getCreatedAt()->format('Y-m-d') . "\n"; // date aujourd'hui
echo $a->getAge() . "\n";                         // créé il y a 0 minutes
$a->touch();
echo "Touch OK\n";


/* ─── SOLUTION 5 : Interface + JSON ─── */
echo "\n--- Solution 5 : JsonSerializable ---\n";

interface JsonSerializableInterface {
    public function toJson(): string;
    public static function fromJson(string $json): static;
}

final class Config implements JsonSerializableInterface {
    private array $data;

    public function __construct(array $initial = []) {
        $this->data = $initial;
    }

    public function set(string $key, mixed $value): void {
        $this->data[$key] = $value;
    }

    public function get(string $key, mixed $default = null): mixed {
        return $this->data[$key] ?? $default;
    }

    public function all(): array {
        return $this->data;
    }

    public function toJson(): string {
        $encoded = json_encode($this->data, JSON_UNESCAPED_UNICODE);
        if ($encoded === false) {
            throw new \RuntimeException('JSON encode failed');
        }
        return $encoded;
    }

    public static function fromJson(string $json): static {
        $data = json_decode($json, true);
        if ($data === null && json_last_error() !== JSON_ERROR_NONE) {
            throw new \InvalidArgumentException('JSON invalide: ' . json_last_error_msg());
        }
        return new static($data ?? []);
    }
}

$c = new Config(['debug' => true, 'env' => 'production', 'version' => '1.0']);
$json = $c->toJson();
echo $json . "\n"; // {"debug":true,"env":"production","version":"1.0"}
$c2 = Config::fromJson($json);
echo $c2->get('env') . "\n";   // production
echo ($c2->get('debug') ? 'debug=true' : '') . "\n"; // debug=true


/* ─── SOLUTION 6 : Fiber Nombres Premiers ─── */
echo "\n--- Solution 6 : Fiber Premiers ---\n";

function isPrime(int $n): bool {
    if ($n < 2) return false;
    if ($n === 2) return true;
    if ($n % 2 === 0) return false;
    for ($i = 3; $i <= (int) sqrt($n); $i += 2) {
        if ($n % $i === 0) return false;
    }
    return true;
}

function makePrimeGenerator(): Fiber {
    return new Fiber(function(): void {
        $n = 2;
        $continue = Fiber::suspend(); // attente du premier resume
        while ($continue !== false) {
            while (!isPrime($n)) $n++;
            $continue = Fiber::suspend($n);
            $n++;
        }
    });
}

$gen = makePrimeGenerator();
$gen->start(); // initialise la fiber
$primes = [];
for ($i = 0; $i < 10; $i++) {
    $primes[] = $gen->resume(true);
}
$gen->resume(false); // arrêt propre
echo implode(' ', $primes) . "\n"; // 2 3 5 7 11 13 17 19 23 29

echo "\n=== Toutes les solutions passent ! ===\n";
