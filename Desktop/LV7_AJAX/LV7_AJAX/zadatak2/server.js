const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

// Nasumična vrijednost i kašnjenje, da se vidi da odgovori stižu različitim redoslijedom
function posaljiStanje(res, naziv, maksimum) {
  const slobodno = Math.floor(Math.random() * (maksimum + 1));
  const kasnjenje = 300 + Math.random() * 1700;
  setTimeout(() => res.json({ naziv, slobodno }), kasnjenje);
}

app.get('/api/sala1', (req, res) => posaljiStanje(res, 'Sala 1', 60));
app.get('/api/sala2', (req, res) => posaljiStanje(res, 'Sala 2', 40));

app.listen(3000, () => console.log('Zadatak 2: http://localhost:3000'));
