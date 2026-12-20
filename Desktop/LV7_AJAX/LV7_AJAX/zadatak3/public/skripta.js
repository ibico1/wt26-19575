const dugme = document.getElementById('pretrazi');
const poruka = document.getElementById('poruka');
const lista = document.getElementById('rezultati');

function prikazi(zapisi) {
  if (zapisi.length === 0) {
    poruka.textContent = 'Nema pronađenih rezultata.';
    return;
  }

  poruka.textContent = 'Pronađeno rezultata: ' + zapisi.length;
  zapisi.forEach(function (zapis) {
    const stavka = document.createElement('li');
    stavka.textContent = zapis.naziv + ' (' + zapis.kategorija + ')';
    lista.appendChild(stavka);
  });
}

dugme.addEventListener('click', function () {
  const naziv = encodeURIComponent(document.getElementById('naziv').value);
  const kategorija = encodeURIComponent(document.getElementById('kategorija').value);

  dugme.disabled = true; // sprječava preklapanje dvije pretrage
  lista.innerHTML = '';
  poruka.textContent = 'Učitavanje...';

  const ajax = new XMLHttpRequest();
  ajax.onreadystatechange = function () {
    if (ajax.readyState !== 4) return;
    dugme.disabled = false;

    if (ajax.status === 200) {
      try {
        prikazi(JSON.parse(ajax.responseText));
      } catch (e) {
        poruka.textContent = 'Greška: neispravan odgovor servera.';
      }
    } else if (ajax.status === 0) {
      poruka.textContent = 'Greška: server nije dostupan.';
    } else {
      poruka.textContent = 'Greška pri pretrazi (status ' + ajax.status + ').';
    }
  };

  ajax.open('GET', '/api/katalog?naziv=' + naziv + '&kategorija=' + kategorija, true);
  ajax.timeout = 5000;
  ajax.send();
});
