const sadrzaj = document.getElementById('sadrzaj');
let trenutniZahtjev = null;

function ucitajStranicu(url) {
  // Prekid prethodnog zahtjeva, da stariji odgovor ne prepiše noviji
  if (trenutniZahtjev) trenutniZahtjev.abort();

  const ajax = new XMLHttpRequest();
  trenutniZahtjev = ajax;

  ajax.onreadystatechange = function () {
    if (ajax !== trenutniZahtjev || ajax.readyState !== 4) return;

    if (ajax.status === 200) {
      sadrzaj.innerHTML = ajax.responseText;
    } else {
      sadrzaj.textContent = 'Greška pri učitavanju stranice (status ' + ajax.status + ').';
    }
  };

  ajax.open('GET', url, true);
  ajax.send();
}

document.querySelectorAll('#meni a').forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault(); // bez ovoga bi link ponovo učitao stranicu
    ucitajStranicu(link.getAttribute('href'));
  });
});
