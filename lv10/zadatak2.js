const express = require('express');
const path = require('path');
const { DataTypes } = require('sequelize');
const { sequelize, pripremi } = require('./db');

const Prijava = sequelize.define('prijava', {
    naziv: { type: DataTypes.STRING, allowNull: false },
    kontakt: { type: DataTypes.STRING, allowNull: false },
    internaNapomena: DataTypes.STRING
}, { tableName: 'prijave' });

// samo ove kolone se čitaju iz baze
const javnaPolja = ['id', 'naziv'];

const app = express();

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'zadatak2.html')));

app.get('/prijave', async (req, res) => {
    res.json(await Prijava.findAll({ attributes: javnaPolja }));
});

app.get('/prijave/:id', async (req, res) => {
    if (!/^[1-9]\d*$/.test(req.params.id)) return res.status(400).json({ poruka: 'Neispravan id.' });
    const prijava = await Prijava.findByPk(Number(req.params.id), { attributes: javnaPolja });
    if (!prijava) return res.status(404).json({ poruka: 'Prijava ne postoji.' });
    res.json(prijava);
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ poruka: 'Greška u radu s bazom.' });
});

async function start() {
    await pripremi();
    if (await Prijava.count() === 0) {
        await Prijava.bulkCreate([
            { naziv: 'Kvar projektora', kontakt: 'amra@example.com', internaNapomena: 'Hitno, sala 1' },
            { naziv: 'Spor internet', kontakt: 'tarik@example.com', internaNapomena: 'Provjeriti ruter' },
            { naziv: 'Polomljena stolica', kontakt: 'lejla@example.com', internaNapomena: 'Naruciti novu' }
        ]);
    }
    app.listen(3000, () => console.log('http://localhost:3000'));
}
start().catch(err => console.error('Ne mogu se povezati na bazu:', err.message));
