const express = require('express');
const path = require('path');

const app = express();
const PRAG = 30; // minute

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, 'formaZad3.html'));
});

app.post('/procjena', function (req, res) {
    const tijelo = req.body || {};
    const naziv = tijelo.naziv;
    const unos = tijelo.trajanje;

    if (typeof naziv !== 'string' || naziv.trim() === '') {
        res.status(400).json({ greska: 'Unesite naziv aktivnosti.' });
        return;
    }

    const trajanje = (typeof unos === 'number' || typeof unos === 'string')
        ? Number(unos)
        : NaN;

    if (!Number.isFinite(trajanje) || trajanje <= 0) {
        res.status(400).json({ greska: 'Trajanje mora biti pozitivan broj.' });
        return;
    }

    const oznaka = trajanje <= PRAG ? 'kratka' : 'duga';
    res.json({ naziv: naziv.trim(), oznaka: oznaka });
});

app.use(function (err, req, res, next) {
    res.status(err.status || 500).json({ greska: 'Neispravan zahtjev.' });
});

app.listen(8080, function () {
    console.log('Server: http://localhost:8080');
});