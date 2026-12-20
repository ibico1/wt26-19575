const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const katalog = [
  { naziv: 'Na Drini ćuprija', kategorija: 'Knjige' },
  { naziv: 'Derviš i smrt', kategorija: 'Knjige' },
  { naziv: 'Tvrđava', kategorija: 'Knjige' },
  { naziv: 'Laptop', kategorija: 'Elektronika' },
  { naziv: 'Bežični miš', kategorija: 'Elektronika' },
  { naziv: 'Tastatura', kategorija: 'Elektronika' },
  { naziv: 'Uredska stolica', kategorija: 'Namještaj' },
  { naziv: 'Radni sto', kategorija: 'Namještaj' },
  { naziv: 'Stolna lampa', kategorija: 'Namještaj' }
];

app.get('/api/katalog', (req, res) => {
  const naziv = String(req.query.naziv || '').trim().toLowerCase();
  const kategorija = String(req.query.kategorija || 'Sve');

  const rezultati = katalog.filter(zapis =>
    zapis.naziv.toLowerCase().includes(naziv) &&
    (kategorija === 'Sve' || zapis.kategorija === kategorija)
  );

  res.json(rezultati);
});

app.listen(3000, () => console.log('Zadatak 3: http://localhost:3000'));
