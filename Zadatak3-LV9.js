// cijeli unos mora biti vrijeme (^ i $)
const reUnos = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
// vrijeme ispred i iza kojeg nema znaka koji nije razmak
const reUTekstu = /(?<!\S)(?:[01]\d|2[0-3]):[0-5]\d(?!\S)/g;

document.getElementById("dugme").addEventListener("click", function () {
    const pocetak = document.getElementById("pocetak").value;
    const recenica = document.getElementById("recenica").value;

    document.getElementById("rezultatUnosa").textContent =
        reUnos.test(pocetak) ? "Vrijeme početka je ispravno." : "Vrijeme početka NIJE ispravno.";

    const oznake = recenica.match(reUTekstu) || [];
    const lista = document.getElementById("lista");
    lista.innerHTML = "";
    for (const o of (oznake.length ? oznake : ["nema"])) {
        const li = document.createElement("li");
        li.textContent = o;
        lista.appendChild(li);
    }
});