-- ══════════════════════════════════════════════════════════
--  Mini-Projet 01 : Schéma Bibliothèque
--  Solution complète
--  Exécuter : mysql -u root -p < solution.sql
-- ══════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS bibliotheque
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bibliotheque;

-- ── Tables ────────────────────────────────────────────────
DROP TABLE IF EXISTS emprunts;
DROP TABLE IF EXISTS livres;
DROP TABLE IF EXISTS adherents;
DROP TABLE IF EXISTS auteurs;
DROP TABLE IF EXISTS genres;

CREATE TABLE genres (
  id   INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom  VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE auteurs (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom       VARCHAR(120) NOT NULL,
  prenom    VARCHAR(80),
  nationalite VARCHAR(80),
  naissance YEAR
) ENGINE=InnoDB;

CREATE TABLE livres (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  titre       VARCHAR(300) NOT NULL,
  auteur_id   INT UNSIGNED NOT NULL,
  genre_id    INT UNSIGNED NULL,
  isbn        VARCHAR(20)  UNIQUE,
  annee       YEAR,
  nb_pages    SMALLINT UNSIGNED,
  disponible  BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (auteur_id) REFERENCES auteurs(id) ON DELETE RESTRICT,
  FOREIGN KEY (genre_id)  REFERENCES genres(id)  ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE adherents (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom        VARCHAR(120) NOT NULL,
  email      VARCHAR(200) NOT NULL UNIQUE,
  telephone  VARCHAR(20),
  date_inscription DATE NOT NULL DEFAULT (CURDATE()),
  actif      BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE emprunts (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  livre_id     INT UNSIGNED NOT NULL,
  adherent_id  INT UNSIGNED NOT NULL,
  date_emprunt DATE NOT NULL DEFAULT (CURDATE()),
  date_retour_prevue DATE NOT NULL,
  date_retour_effective DATE NULL,
  FOREIGN KEY (livre_id)    REFERENCES livres(id)    ON DELETE RESTRICT,
  FOREIGN KEY (adherent_id) REFERENCES adherents(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ── Données de test ───────────────────────────────────────
INSERT INTO genres (nom) VALUES
  ('Roman'),('Science-fiction'),('Policier'),
  ('Biographie'),('Informatique'),('Histoire');

INSERT INTO auteurs (nom, prenom, nationalite, naissance) VALUES
  ('Hugo',     'Victor',     'Française',   1802),
  ('Orwell',   'George',     'Britannique', 1903),
  ('Christie', 'Agatha',     'Britannique', 1890),
  ('Martin',   'Robert R.',  'Américaine',  1948),
  ('Fowler',   'Martin',     'Britannique', 1963);

INSERT INTO livres (titre, auteur_id, genre_id, isbn, annee, nb_pages, disponible) VALUES
  ('Les Misérables',            1, 1, '978-2-07-040850-4', 1862, 1900, TRUE),
  ('Notre-Dame de Paris',       1, 1, '978-2-07-036024-5', 1831, 940,  TRUE),
  ('1984',                      2, 2, '978-0-452-28423-4', 1949, 328,  FALSE),
  ('La Ferme des animaux',      2, 2, '978-2-07-036025-2', 1945, 144,  TRUE),
  ('Meurtre à l''Orient Express', 3, 3, '978-2-7024-1456-9', 1934, 256, TRUE),
  ('Game of Thrones',           4, 1, '978-0-553-10354-0', 1996, 694,  TRUE),
  ('Refactoring',               5, 5, '978-0-13-468599-1', 2018, 448,  TRUE);

INSERT INTO adherents (nom, email, telephone, date_inscription) VALUES
  ('Alice Dupont',   'alice@bib.fr',   '0601020304', '2023-01-15'),
  ('Bob Martin',     'bob@bib.fr',     '0602030405', '2023-03-20'),
  ('Claire Lebrun',  'claire@bib.fr',  '0603040506', '2023-06-10'),
  ('David Petit',    'david@bib.fr',   '0604050607', '2024-01-05');

INSERT INTO emprunts (livre_id, adherent_id, date_emprunt, date_retour_prevue, date_retour_effective) VALUES
  (3, 1, '2024-01-10', '2024-01-24', '2024-01-22'),
  (1, 2, '2024-02-01', '2024-02-15', NULL),
  (5, 3, '2024-02-05', '2024-02-19', '2024-02-18'),
  (6, 1, '2024-02-10', '2024-02-24', NULL);

-- ── Requêtes de vérification ──────────────────────────────
SELECT 'Livres disponibles' AS info;
SELECT l.titre, a.nom AS auteur, g.nom AS genre, l.disponible
FROM livres l
JOIN auteurs a ON l.auteur_id = a.id
LEFT JOIN genres g ON l.genre_id = g.id
ORDER BY g.nom, l.titre;

SELECT 'Emprunts en cours' AS info;
SELECT ad.nom AS adherent, l.titre, e.date_emprunt, e.date_retour_prevue
FROM emprunts e
JOIN adherents ad ON e.adherent_id = ad.id
JOIN livres l     ON e.livre_id    = l.id
WHERE e.date_retour_effective IS NULL;
