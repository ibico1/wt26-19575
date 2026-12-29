const express = require('express');
const { DataTypes } = require('sequelize');
const { sequelize, pripremi } = require('./db');

const STANJA = ['dostupna', 'zauzeta', 'naServisu'];

// dozvoljene promjene: trenutno stanje -> moguća nova stanja
// ZABRANJENO: zauzeta -> naServisu (prvo se vraća), naServisu -> zauzeta (prvo postaje dostupna)
const DOZVOLJENO = {
    dostupna: ['zauzeta', 'naServisu'],
    zauzeta: ['dostupna'],
    naServisu: ['dostupna']
};

const Oprema = sequelize.define('oprema', {
    naziv: { type: DataTypes.STRING, allowNull: false },
    stanje: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { isIn: { args: [STANJA], msg: 'Nepoznato stanje opreme.' } }
    }
}, { tableName: 'oprema' });

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/oprema', async (req, res) => res.json(await Oprema.findAll()));

app.put('/oprema/:id/stanje', async (req, res) => {
    if (!/^[1-9]\d*$/.test(req.params.id)) return res.status(400).json({ poruka: 'Neispravan id.' });
    const novo = (req.body || {}).stanje;
    if (!STANJA.includes(novo)) {
        return res.status(400).json({ poruka: `Stanje mora biti: ${STANJA.join(', ')}.` });
    }

    const oprema = await Oprema.findByPk(Number(req.params.id));
    if (!oprema) return res.status(404).json({ poruka: 'Oprema ne postoji.' });

    const trenutno = oprema.stanje;
    if (!DOZVOLJENO[trenutno].includes(novo)) {
        return res.status(409).json({ poruka: `Nije dozvoljeno: ${trenutno} -> ${novo}.` });
    }

    // mijenja se samo ako je stanje i dalje isto (istovremeni zahtjevi)
    const [promijenjeno] = await Oprema.update(
        { stanje: novo },
        { where: { id: oprema.id, stanje: trenutno } }
    );
    if (promijenjeno === 0) return res.status(409).json({ poruka: 'Stanje je u međuvremenu promijenjeno.' });

    res.json({ id: oprema.id, naziv: oprema.naziv, stanje: novo });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({ poruka: 'Greška na serveru ili neispravan zahtjev.' });
});

async function start() {
    await pripremi();
    if (await Oprema.count() === 0) {
        await Oprema.bulkCreate([
            { naziv: 'Projektor', stanje: 'dostupna' },
            { naziv: 'Laptop', stanje: 'zauzeta' },
            { naziv: 'Printer', stanje: 'naServisu' }
        ], { validate: true });
    }
    app.listen(3000, () => console.log('http://localhost:3000/oprema'));
}
start().catch(err => console.error('Ne mogu se povezati na bazu:', err.message));
