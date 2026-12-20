
function napraviResurs(pocetnaKolicina) {
    let stanje = pocetnaKolicina;

    return {
        potrosi: function(kolicina) {
            if (kolicina < 0 || kolicina > stanje) {
                return false;
            }

            stanje = stanje - kolicina;
            return true;
        },

        preostalo: function() {
            return stanje;
        }
    };
}


// Kreiranje dvije nezavisne instance

const resurs1 = napraviResurs(100);
const resurs2 = napraviResurs(50);


// Potrosnja prvog resursa

console.log("PRVI RESURS:");
console.log("Pocetno stanje:", resurs1.preostalo());

console.log("Potrosnja 30:", resurs1.potrosi(30));
console.log("Preostalo:", resurs1.preostalo());

console.log("Potrosnja 80:", resurs1.potrosi(80));
console.log("Preostalo:", resurs1.preostalo());


// Potrosnja drugog resursa

console.log("DRUGI RESURS:");
console.log("Pocetno stanje:", resurs2.preostalo());

console.log("Potrosnja 20:", resurs2.potrosi(20));
console.log("Preostalo:", resurs2.preostalo());

console.log("Potrosnja -5:", resurs2.potrosi(-5));
console.log("Preostalo:", resurs2.preostalo());


// Provjera nezavisnosti instanci

console.log("ZAVRSNA PROVJERA:");
console.log("Prvi resurs:", resurs1.preostalo());
console.log("Drugi resurs:", resurs2.preostalo());
