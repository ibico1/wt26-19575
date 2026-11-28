
// 1. Pocetni modul - direktna referenca na objekat

function napraviProfil() {
    let profil = { naziv: "Početni" };

    return {
        pregled: function() {
            return profil;
        },
        postaviNaziv: function(n) {
            profil.naziv = n;
        }
    };
}

const profil1 = napraviProfil();

let podaci1 = profil1.pregled();
podaci1.naziv = "Promijenjeni";

console.log("1. dio:");
console.log(profil1.pregled());


// 2. Prepravljen modul - vraca novi objekat

function napraviProfil2() {
    let profil = { naziv: "Početni" };

    return {
        pregled: function() {
            return { naziv: profil.naziv };
        },
        postaviNaziv: function(n) {
            profil.naziv = n;
        }
    };
}

const profil2 = napraviProfil2();

let podaci2 = profil2.pregled();
podaci2.naziv = "Promijenjeni";

console.log("2. dio:");
console.log(profil2.pregled());


// 3. Dodavanje primitivnog svojstva godine

function napraviProfil3() {
    let profil = {
        naziv: "Početni",
        godine: 22
    };

    return {
        pregled: function() {
            return {
                naziv: profil.naziv,
                godine: profil.godine
            };
        },
        postaviNaziv: function(n) {
            profil.naziv = n;
        }
    };
}

const profil3 = napraviProfil3();

let podaci3 = profil3.pregled();
podaci3.naziv = "Promijenjeni";
podaci3.godine = 30;

console.log("3. dio:");
console.log(profil3.pregled());
