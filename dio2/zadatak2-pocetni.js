// POČETNA (NESIGURNA) verzija, samo za demonstraciju
const express = require('express');
const db = require('./db');

const app = express();

app.get('/prijave', (req, res) => {
    db.query('SELECT * FROM prijave', (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška u radu s bazom.' });
        res.json(rows); // šalje i kontakt i internaNapomena!
    });
});

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<meta charset="UTF-8">
<style>.skriveno { display: none; }</style>
<ul id="lista"></ul>
<script>
fetch('/prijave').then(r => r.json()).then(prijave => {
    for (const p of prijave) {
        const li = document.createElement('li');
        li.textContent = p.id + ': ' + p.naziv;
        const tajna = document.createElement('span');
        tajna.className = 'skriveno'; // skriveno, ali i dalje u DOM-u
        tajna.textContent = ' ' + p.kontakt + ' ' + p.internaNapomena;
        li.appendChild(tajna);
        document.getElementById('lista').appendChild(li);
    }
});
</script>`);
});

app.listen(3000, () => console.log('http://localhost:3000'));
