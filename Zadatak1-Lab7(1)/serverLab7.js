const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const IMENIK = path.join(__dirname, 'imenik.txt');

// Omogucava citanje podataka poslanih iz HTML forme
app.use(express.urlencoded({ extended: true }));

// GET /unos vraca formu za unos
app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

// Zamjenjuje posebne znakove da se unos ne bi izvrsio kao HTML
function escapeHtml(tekst) {
    return String(tekst)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// Od sadrzaja imenika pravi HTML stranicu s tabelom
function napraviTabelu(sadrzaj) {
    let redovi = sadrzaj.split(/\r?\n/).filter(function (red) {
        return red.trim() !== '';
    });

    let html = '<!DOCTYPE html><html><head><meta charset="utf-8">' +
        '<title>Imenik</title></head><body><h1>Imenik</h1>' +
        '<table border="1" cellpadding="5">' +
        '<tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>';

    for (let i = 0; i < redovi.length; i++) {
        let podaci = redovi[i].split(',');
        html += '<tr>';
        for (let j = 0; j < 4; j++) {
            html += '<td>' + escapeHtml(podaci[j] || '') + '</td>';
        }
        html += '</tr>';
    }

    html += '</table><p><a href="/unos">Novi unos</a></p></body></html>';
    return html;
}

app.post('/', function (req, res) {
    let tijelo = req.body || {};
    let polja = [tijelo.ime, tijelo.prezime, tijelo.adresa, tijelo.broj_telefona];

    // Sva polja su obavezna i ne smiju sadrzavati zarez ni novi red
    let neispravno = polja.some(function (p) {
        return typeof p !== 'string' || p.trim() === '' || /[,\r\n]/.test(p);
    });
    if (neispravno) {
        res.status(400).send('Popunite sva polja, bez zareza.');
        return;
    }

    let novaLinija = polja.join(',');

    fs.readFile(IMENIK, 'utf8', function (err, stariSadrzaj) {
        // ENOENT znaci da datoteka jos ne postoji, pa ce biti kreirana
        if (err && err.code !== 'ENOENT') {
            res.status(500).send('Citanje nije uspjelo.');
            return;
        }
        stariSadrzaj = stariSadrzaj || '';

        // Ako zadnji red nema Enter na kraju, dodaje se prije novog zapisa
        let prefiks = stariSadrzaj !== '' && !stariSadrzaj.endsWith('\n') ? '\r\n' : '';
        let dodatak = prefiks + novaLinija + '\r\n';

        fs.appendFile(IMENIK, dodatak, function (err) {
            if (err) {
                res.status(500).send('Upis nije uspio.');
                return;
            }
            res.send(napraviTabelu(stariSadrzaj + dodatak));
        });
    });
});

app.listen(8080, function () {
    console.log('Forma: http://localhost:8080/unos');
});
