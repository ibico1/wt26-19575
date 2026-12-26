const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// prihvata samo pozitivan cijeli broj (5 ili "5")
function pozitivanCijeli(v) {
    return (typeof v === 'number' || typeof v === 'string')
        && /^[1-9]\d*$/.test(String(v))
        && Number.isSafeInteger(Number(v));
}

function greskaBaze(res, err) {
    console.error(err);
    res.status(500).json({ poruka: 'Greška u radu s bazom.' });
}

app.get('/artikli/:id', (req, res) => {
    if (!pozitivanCijeli(req.params.id)) {
        return res.status(400).json({ poruka: 'Neispravan id.' });
    }
    db.query('SELECT id, naziv, kolicina FROM artikli WHERE id = ?', [Number(req.params.id)], (err, rows) => {
        if (err) return greskaBaze(res, err);
        if (rows.length === 0) return res.status(404).json({ poruka: 'Artikal ne postoji.' });
        res.json(rows[0]);
    });
});

app.post('/izdaj', (req, res) => {
    const { id, kolicina } = req.body || {};
    if (!pozitivanCijeli(id)) return res.status(400).json({ poruka: 'Neispravan id.' });
    if (!pozitivanCijeli(kolicina)) {
        return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
    }
    const idBroj = Number(id);
    const trazeno = Number(kolicina);

    db.query('SELECT id FROM artikli WHERE id = ?', [idBroj], (err, rows) => {
        if (err) return greskaBaze(res, err);
        if (rows.length === 0) return res.status(404).json({ poruka: 'Artikal ne postoji.' });

        // provjera stanja i umanjenje u JEDNOM upitu, pa količina ne može u minus
        db.query(
            'UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?',
            [trazeno, idBroj, trazeno],
            (err, rezultat) => {
                if (err) return greskaBaze(res, err);
                if (rezultat.affectedRows === 0) {
                    return res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
                }
                res.json({ poruka: `Izdato: ${trazeno}.` });
            }
        );
    });
});

app.listen(3000, () => console.log('http://localhost:3000/artikli/1'));
