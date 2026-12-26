const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();

// samo javna polja
const javno = (p) => ({ id: p.id, naziv: p.naziv });

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'zadatak2.html')));

app.get('/prijave', (req, res) => {
    db.query('SELECT id, naziv FROM prijave', (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška u radu s bazom.' });
        res.json(rows.map(javno));
    });
});

app.get('/prijave/:id', (req, res) => {
    if (!/^[1-9]\d*$/.test(req.params.id)) {
        return res.status(400).json({ poruka: 'Neispravan id.' });
    }
    db.query('SELECT id, naziv FROM prijave WHERE id = ?', [Number(req.params.id)], (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška u radu s bazom.' });
        if (rows.length === 0) return res.status(404).json({ poruka: 'Prijava ne postoji.' });
        res.json(javno(rows[0]));
    });
});

app.listen(3000, () => console.log('http://localhost:3000'));
