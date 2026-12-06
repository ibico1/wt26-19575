const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {
    let putanja = url.parse(req.url, true);

    if (req.method !== 'POST' || putanja.pathname !== '/provjera') {
        res.writeHead(405, { 'Allow': 'POST' });
        res.end('Dozvoljena je samo POST metoda na /provjera.');
        return;
    }

    let tijeloZahtjeva = '';
    req.setEncoding('utf8');

    req.on('data', function (data) {
        tijeloZahtjeva += data;
    });

    req.on('end', function () {
        let parametri = new url.URLSearchParams(tijeloZahtjeva);
        let sifra = parametri.get('sifra');
        let kolicinaTekst = parametri.get('kolicina');
        let kolicina = Number(kolicinaTekst);

        if (sifra === null || sifra.trim() === '' ||
            kolicinaTekst === null || !Number.isInteger(kolicina) || kolicina <= 0) {
            res.writeHead(400, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end('<?xml version="1.0" encoding="UTF-8"?>' +
                '<greska>Unesite šifru i pozitivnu cijelu količinu.</greska>');
            return;
        }

        fs.readFile('katalog.csv', 'utf8', function (err, data) {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/xml; charset=utf-8' });
                res.end('<?xml version="1.0" encoding="UTF-8"?>' +
                    '<greska>Greška prilikom čitanja kataloga.</greska>');
                return;
            }

            let redovi = data.trim().split(/\r?\n/);

            for (let i = 1; i < redovi.length; i++) {
                let podaci = redovi[i].split(',');
                if (podaci[0].trim() === sifra.trim()) {
                    let dostupno = Number(podaci[2]);
                    let moze = kolicina <= dostupno ? 'da' : 'ne';
                    let xml = '<?xml version="1.0" encoding="UTF-8"?>' +
                        '<provjera><sifra>' + podaci[0].trim() +
                        '</sifra><trazena_kolicina>' + kolicina +
                        '</trazena_kolicina><dostupna_kolicina>' + dostupno +
                        '</dostupna_kolicina><moze_se_izdati>' + moze +
                        '</moze_se_izdati></provjera>';

                    res.writeHead(kolicina <= dostupno ? 200 : 409,
                        { 'Content-Type': 'application/xml; charset=utf-8' });
                    res.end(xml);
                    return;
                }
            }

            res.writeHead(404, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end('<?xml version="1.0" encoding="UTF-8"?>' +
                '<greska>Nepoznata šifra artikla.</greska>');
        });
    });
}).listen(8080, function () {
    console.log('Zadatak 3: POST http://localhost:8080/provjera');
});
