const express = require('express');
const db = require('./db');

const app = express();

// grupisanje u JavaScriptu (bez COUNT, SUM, GROUP BY)
function napraviPregled(stavke) {
    const mapa = new Map();
    let ukupnaKolicina = 0;
    for (const s of stavke) {
        const k = mapa.get(s.kategorija) || { kategorija: s.kategorija, brojStavki: 0, kolicina: 0 };
        k.brojStavki++;
        k.kolicina += s.kolicina;
        mapa.set(s.kategorija, k);
        ukupnaKolicina += s.kolicina;
    }
    return { kategorije: [...mapa.values()], ukupnoStavki: stavke.length, ukupnaKolicina };
}

app.get('/pregled', (req, res) => {
    db.query('SELECT id, naziv, kategorija, kolicina FROM stavka', (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ poruka: 'Greška pri izvršavanju SQL upita.' });
        }
        if (rows.length === 0) return res.json({ poruka: 'Evidencija je prazna.' });
        res.json(napraviPregled(rows));
    });
});

app.listen(3000, () => console.log('http://localhost:3000/pregled'));
