CREATE DATABASE IF NOT EXISTS wt9 CHARACTER SET utf8mb4;
USE wt9;

DROP TABLE IF EXISTS artikli, prijave, stavka;

CREATE TABLE artikli (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kolicina INT UNSIGNED NOT NULL
);
INSERT INTO artikli (naziv, kolicina) VALUES
  ('Olovka', 50), ('Sveska', 20), ('Gumica', 0), ('Lenjir', 5);

CREATE TABLE prijave (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kontakt VARCHAR(100) NOT NULL,
  internaNapomena VARCHAR(255)
);
INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
  ('Kvar projektora', 'amra@example.com', 'Hitno, sala 1'),
  ('Spor internet', 'tarik@example.com', 'Provjeriti ruter'),
  ('Polomljena stolica', 'lejla@example.com', 'Naruciti novu');

CREATE TABLE stavka (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kategorija VARCHAR(50) NOT NULL,
  kolicina INT UNSIGNED NOT NULL
);
INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
  ('Laptop', 'Elektronika', 4), ('Monitor', 'Elektronika', 6), ('Mis', 'Elektronika', 15),
  ('Stol', 'Namjestaj', 3), ('Stolica', 'Namjestaj', 12), ('Ormar', 'Namjestaj', 2);
