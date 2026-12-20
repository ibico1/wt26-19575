const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const KATEGORIJE = ['sport', 'jezik', 'muzika'];
app.use(express.json());
app.use(session ({
    secret: 'neka tajna sifra',
    resave: true,
    saveUninitialized: true
}));

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
  res.render('forma');
})

app.get('/nacrt', (req, res) => {
  if (!req.session.nacrt) { // podaci iz sesije
   return res.json({
        postoji:false,
        poruka: 'Nema nacrta'
    })
  }
  res.json({
    postoji: true, nacrt: req.session.nacrt
  });
});

app.post('/nacrt', (req, res) => {
  const b = req.body || {};
  const naslov = typeof b.naslov === 'string' ? b.naslov.trim() : '';
  const opis = typeof b.opis === 'string' ? b.opis.trim() : '';
  const kategorija = b.kategorija;

  if (naslov === '') {
    return res.status(400).json({ poruka: 'Naslov je obavezan.' });
  }
  if (!KATEGORIJE.includes(kategorija)) {
    return res.status(400).json({ poruka: 'Neispravna kategorija.' });
  }

  req.session.nacrt = { naslov, opis, kategorija };
  res.json({ poruka: 'Nacrt je sačuvan.' });
});

app.delete('/nacrt', (req, res) => {
  delete req.session.nacrt;
  res.json({ poruka: 'Nacrt je obrisan.' });
});

app.listen(3000, () => console.log('http://localhost:3000'));