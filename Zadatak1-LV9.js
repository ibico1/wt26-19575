// Zadatak 1

// a) broj, zatim "_", zatim dva ili više bilo kojih znakova
const reBroj = /^\d+_.{2,}$/;

// b) datum u formatu dd-mm-yyyy (dan 01-31, mjesec 01-12, godina 4 cifre)
const reDatum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-(\d{4})$/;

// Dodatno (ne traži se): da li datum zaista postoji, npr. 31-02-2026 ne postoji
function postojiDatum(tekst) {
    const m = tekst.match(reDatum);
    if (!m) return false;
    const [, dan, mjesec, godina] = m.map(Number);
    const d = new Date(2000, 0, 1);
    d.setFullYear(godina, mjesec - 1, dan);
    return d.getDate() === dan && d.getMonth() === mjesec - 1;
}

for (const s of ["123_ab", "7_xyz!", "123_a", "_ab", "abc_de"]) {
    console.log(`a) ${s} -> ${reBroj.test(s)}`);
}

for (const s of ["26-12-2026", "1-12-2026", "32-01-2026", "10-13-2026", "31-02-2026"]) {
    console.log(`b) ${s} -> format: ${reDatum.test(s)}, postoji: ${postojiDatum(s)}`);
}