const express = require('express');
const { DataTypes, Op } = require('sequelize');
const { sequelize, pripremi } = require('./db');

const Artikal = sequelize.define('artikal', {
    naziv: { type: DataTypes.STRING, allowNull: false },
    kolicina: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } }
}, { tableName: 'artikli' });

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const pozitivanCijeli = (v) => (typeof v === 'number' || typeof v === 'string')
    && /^[1-9]\d*$/.test(String(v))
    && Number.isSafeInteger(Number(v));

app.get('/artikli/:id', async (req, res) => {
    if (!pozitivanCijeli(req.params.id)) return res.status(400).json({ poruka: 'Neispravan id.' });
    const artikal = await Artikal.findByPk(Number(req.params.id), { attributes: ['id', 'naziv', 'kolicina'] });
    if (!artikal) return res.status(404).json({ poruka: 'Artikal ne postoji.' });
    res.json(artikal);
});

app.post('/izdaj', async (req, res) => {
    const { id, kolicina } = req.body || {};
    if (!pozitivanCijeli(id)) return res.status(400).json({ poruka: 'Neispravan id.' });
    if (!pozitivanCijeli(kolicina)) {
        return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
    }
    const idBroj = Number(id);
    const trazeno = Number(kolicina);

    if (!await Artikal.findByPk(idBroj)) return res.status(404).json({ poruka: 'Artikal ne postoji.' });

    // provjera stanja i umanjenje u JEDNOM upitu, pa količina ne može u minus
    const [promijenjeno] = await Artikal.update(
        { kolicina: sequelize.literal(`kolicina - ${trazeno}`) }, // trazeno je provjeren cijeli broj
        { where: { id: idBroj, kolicina: { [Op.gte]: trazeno } } }
    );
    if (promijenjeno === 0) return res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
    res.json({ poruka: `Izdato: ${trazeno}.` });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({ poruka: 'Greška na serveru ili neispravan zahtjev.' });
});

async function start() {
    await pripremi();
    if (await Artikal.count() === 0) {
        await Artikal.bulkCreate([
            { naziv: 'Olovka', kolicina: 50 }, { naziv: 'Sveska', kolicina: 20 },
            { naziv: 'Gumica', kolicina: 0 }, { naziv: 'Lenjir', kolicina: 5 }
        ]);
    }
    app.listen(3000, () => console.log('http://localhost:3000/artikli/1'));
}
start().catch(err => console.error('Ne mogu se povezati na bazu:', err.message));
