const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {
    let putanja = url.parse(req.url, true);

    if (req.method !== 'GET' || putanja.pathname !== '/sazetak') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Ruta ne postoji.');
        return;
    }

    let format = putanja.query.format;
    if (format === undefined) format = 'json';

    if (format !== 'json' && format !== 'xml') {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Nepodržan format. Dozvoljeni su json i xml.');
        return;
    }

    fs.readFile('podaci.csv', 'utf8', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Greška prilikom čitanja podaci.csv.');
            return;
        }

        let redovi = data.trim().split(/\r?\n/);
        let ukupnoSati = 0;
        let ukupnoJedinica = 0;

        for (let i = 1; i < redovi.length; i++) {
            let podaci = redovi[i].split(',');
            ukupnoSati += Number(podaci[1]);
            ukupnoJedinica += Number(podaci[2]);
        }

        let sazetak = {
            ukupno_sati: ukupnoSati,
            ukupno_zavrsenih_jedinica: ukupnoJedinica
        };

        if (format === 'json') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(sazetak));
        } else {
            let xml = '<?xml version="1.0" encoding="UTF-8"?>' +
                '<sazetak><ukupno_sati>' + ukupnoSati +
                '</ukupno_sati><ukupno_zavrsenih_jedinica>' +
                ukupnoJedinica + '</ukupno_zavrsenih_jedinica></sazetak>';
            res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end(xml);
        }
    });
}).listen(8080, function () {
    console.log('Zadatak 2: http://localhost:8080/sazetak');
});
