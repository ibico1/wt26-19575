function dodajDva(broj) {
    return broj + 2;
}

function jednom(callback) {
    let pozvan = false;
    let rezultat;

    return function(broj) {
        if (!pozvan) {
            rezultat = callback(broj);
            pozvan = true;
        }

        return rezultat;
    };
}

const jednomFunkcija = jednom(dodajDva);

console.log(jednomFunkcija(4));
console.log(jednomFunkcija(10));
console.log(jednomFunkcija(9001));