function posalji(metoda, url, podaci, callback) {
  const ajax = new XMLHttpRequest();
  ajax.onreadystatechange = function () {
    if (ajax.readyState !== 4) return;
    let odgovor = null;
    try { odgovor = JSON.parse(ajax.responseText); } catch (e) {}
    callback(ajax.status, odgovor);
  };
  ajax.open(metoda, url, true); // priprema zahtjeva
  if (podaci !== null) {
    ajax.setRequestHeader('Content-Type', 'application/json');
    ajax.send(JSON.stringify(podaci));
  } else {
    ajax.send();
  }
}

window.onload = function () {
  const naslov = document.getElementById('naslov');
  const opis = document.getElementById('opis');
  const kategorija = document.getElementById('kategorija');
  const poruka = document.getElementById('poruka');

  posalji('GET', '/nacrt', null, function (status, odgovor) {
    if (status === 200 && odgovor && odgovor.postoji) {
      naslov.value = odgovor.nacrt.naslov;
      opis.value = odgovor.nacrt.opis;
      kategorija.value = odgovor.nacrt.kategorija;
    }
  });

  document.getElementById('sacuvaj').addEventListener('click', function () {
    const podaci = { naslov: naslov.value, opis: opis.value, kategorija: kategorija.value };
    posalji('POST', '/nacrt', podaci, function (status, odgovor) {
      poruka.textContent = odgovor ? odgovor.poruka : 'Greška pri slanju zahtjeva.';
    });
  });

  document.getElementById('obrisi').addEventListener('click', function () {
    posalji('DELETE', '/nacrt', null, function (status, odgovor) {
      if (status === 200) {
        naslov.value = '';
        opis.value = '';
        kategorija.selectedIndex = 0;
      }
      poruka.textContent = odgovor ? odgovor.poruka : 'Greška pri slanju zahtjeva.';
    });
  });
};