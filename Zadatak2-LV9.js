
// $1 = tri slova, $2 = prve dvije cifre, $3 = posljednje dvije cifre
const reOznaka = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

function pronadjiOznake(tekst) {
    return tekst.match(reOznaka) || [];
}

// sveCifre = true  -> [ABC-****]
// sveCifre = false -> [ABC-**34]
function maskiraj(tekst, sveCifre = true) {
    return tekst.replace(reOznaka, sveCifre ? "[$1-****]" : "[$1-**$3]");
}

const biljeska = "Prijave [ABC-1234] i [XYZ-9876]. Neispravne: [abc-1234], [AB-1234], [ABC-12345], ABC-1234.";

console.log("Pronađene:", pronadjiOznake(biljeska));
console.log("Sve cifre:", maskiraj(biljeska, true));
console.log("Prve dvije:", maskiraj(biljeska, false));