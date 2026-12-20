const dugme = document.getElementById('osvjezi');

function dohvatiResurs(url, idOkvira, kraj) {
  const okvir = document.getElementById(idOkvira);
  const podaci = okvir.querySelector('.podaci');
  const status = okvir.querySelector('.status');

  function postaviStatus(tekst, klasa) {
    status.textContent = tekst;
    status.className = 'status ' + klasa;
  }

  function greska(poruka) {
    podaci.textContent = 'Nema podataka.';
    postaviStatus('Greška: ' + poruka, 'greska');
  }

  postaviStatus('Učitavanje...', 'ucitavanje');

  const ajax = new XMLHttpRequest();
  ajax.onreadystatechange = function () {
    if (ajax.readyState !== 4) return;

    if (ajax.status === 200) {
      try {
        const odgovor = JSON.parse(ajax.responseText);
        podaci.textContent = odgovor.naziv + ': slobodnih mjesta ' + odgovor.slobodno;
        postaviStatus('Podaci uspješno dohvaćeni.', 'uspjeh');
      } catch (e) {
        greska('neispravan odgovor servera.');
      }
    } else if (ajax.status === 0) {
      greska('server nije dostupan.');
    } else {
      greska('status ' + ajax.status + '.');
    }

    kraj(); // poziva se i nakon uspjeha i nakon greške
  };

  ajax.open('GET', url, true);
  ajax.timeout = 5000; // da zahtjev ne ostane zauvijek aktivan
  ajax.send();
}

dugme.addEventListener('click', function () {
  dugme.disabled = true;
  let preostalo = 2;

  function kraj() {
    preostalo--;
    if (preostalo === 0) dugme.disabled = false;
  }

  dohvatiResurs('/api/sala1', 'sala1', kraj);
  dohvatiResurs('/api/sala2', 'sala2', kraj);
});
