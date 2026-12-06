const http = require('http');
const fs = require('fs');

http.createServer(function (req, res) {
    if (req.method !== 'GET') {
        res.writeHead(405, { 'Allow': 'GET' });
        res.end('Dozvoljena je samo GET metoda.');
        return;
    }

    fs.readFile('imenik.txt', 'utf8', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Greška prilikom čitanja imenik.txt.');
            return;
        }

        let redovi = data.split(/\r?\n/);
        let imenik = [];

        for (let i = 0; i < redovi.length; i++) {
            if (redovi[i].trim() === '') continue;
            let podaci = redovi[i].split(',');
            imenik.push({
                ime: podaci[0].trim(),
                prezime: podaci[1].trim(),
                adresa: podaci[2].trim(),
                broj_telefona: podaci[3].trim()
            });
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(imenik));
    });
}).listen(8080, function () {
    console.log('Zadatak 1: http://localhost:8080');
});
