
// Adatok
var bringaLista = [
  { id: 1, nev: "Trail 100", ar: 249000, akcios: true, kep: "bringa1.jpg" },
  { id: 2, nev: "Trail 200", ar: 289000, akcios: false, kep: "bringa2.jpg" },
  { id: 3, nev: "Enduro Pro", ar: 499000, akcios: true, kep: "bringa3.jpg" },
  { id: 4, nev: "Downhill X", ar: 699000, akcios: false, kep: "bringa4.jpg" },
  { id: 5, nev: "XC Light", ar: 319000, akcios: false, kep: "bringa5.jpg" },
  { id: 6, nev: "XC Race", ar: 379000, akcios: true, kep: "bringa6.jpg" },
  { id: 7, nev: "All-Mountain A1", ar: 429000, akcios: false, kep: "bringa7.jpg" },
  { id: 8, nev: "All-Mountain A2", ar: 459000, akcios: true, kep: "bringa8.jpg" },
  { id: 9, nev: "Freeride F1", ar: 539000, akcios: false, kep: "bringa9.jpg" },
  { id: 10, nev: "Freeride F2", ar: 579000, akcios: true, kep: "bringa10.jpg" },
  { id: 11, nev: "Gravity G1", ar: 619000, akcios: false, kep: "bringa11.jpg" },
  { id: 12, nev: "Gravity G2", ar: 659000, akcios: true, kep: "bringa12.jpg" }
];

/* AI PROMPT:
Olyan nagyon alap JavaScript függvényt írj, ami kiír egy üzenetet egy elembe innerHTML-lel,
majd egy idő után törli. Ne használj rövid változóneveket vagy fejlettebb szintaxist.
*/
function felugroUzenet(celAzonosito, uzenet) {
  var elem = document.getElementById(celAzonosito);
  if (elem == null) {
    return;
  }
  elem.innerHTML = uzenet;
  setTimeout(function() {
    elem.innerHTML = "";
  }, 3000);
}

/* AI PROMPT:
Nagyon egyszerű végösszeg számítás: ár * darab,
ha akció van akkor vonj le 10 százalékot. Írd ki a végeredményt is.
*/
function szamolVegosszeg(egysegAr, darabSzam, kedvezmenySzazalek) {
  var vegosszeg = egysegAr * darabSzam;
  if (kedvezmenySzazalek > 0) {
    var kedvezmenyErtek = vegosszeg * (kedvezmenySzazalek / 100);
    vegosszeg = vegosszeg - kedvezmenyErtek;
  }
  felugroUzenet("jegyzet", "Végösszeg: <b>" + vegosszeg.toLocaleString("hu-HU") + " Ft</b>");
  return vegosszeg;
}

/* AI PROMPT:
Egyszerű keresés egy tömbben: ha a bringa neve tartalmazza a keresett szót,
tedd bele egy új tömbbe. Ciklus, if.
*/
function szuroBringaNevAlapjan(lista, keresettSzoveg) {
  var eredmenyLista = [];
  var i = 0;
  while (i < lista.length) {
    var bringa = lista[i];
    var nevKisbetus = bringa.nev.toLowerCase();
    var keresettKisbetus = keresettSzoveg.toLowerCase();
    if (nevKisbetus.indexOf(keresettKisbetus) !== -1) {
      eredmenyLista.push(bringa);
    }
    i = i + 1;
  }
  return eredmenyLista;
}

/* AI PROMPT:
Számold meg, hány bringa akciós egy ciklusban.
*/
function szamolAkciosDarab(lista) {
  var darab = 0;
  var i = 0;
  while (i < lista.length) {
    if (lista[i].akcios == true) {
      darab = darab + 1;
    }
    i = i + 1;
  }
  return darab;
}

/* AI PROMPT:
Keresd meg a legdrágább bringát: végigmegyünk és megjegyezzük a legnagyobb árat.
*/
function legdragabbBringa(lista) {
  if (lista.length == 0) {
    return null;
  }
  var legnagyobbIndex = 0;
  var i = 1;
  while (i < lista.length) {
    if (lista[i].ar > lista[legnagyobbIndex].ar) {
      legnagyobbIndex = i;
    }
    i = i + 1;
  }
  return lista[legnagyobbIndex];
}

/* AI PROMPT:
Hozz létre HTML kártyákat minden bringához ciklussal,
innerHTML hozzáfűzéssel, gombbal ami hívja a számoló függvényt.
*/
function betoltKartyak(celAzonosito, lista) {
  var doboz = document.getElementById(celAzonosito);
  if (doboz == null) {
    return;
  }
  var index = 0;
  var kartyaHTML = "<div class='racs'>";
  while (index < lista.length) {
    var b = lista[index];
    kartyaHTML = kartyaHTML + 
      "<div class='kartya'>" +
      "<img src='" + b.kep + "' alt='" + b.nev + "' />" +
      "<h3 class='cim'>" + b.nev + "</h3>" +
      "<p class='kicsi'>Ár: " + b.ar.toLocaleString("hu-HU") + " Ft " + (b.akcios ? "(akciós)" : "") + "</p>" +
      "<div class='sor'>" +
      "<input id='db_" + b.id + "' type='number' min='1' value='1' style='width:70px'/>" +
      "<button class='gomb' onclick='szamolVegosszeg(" + b.ar + ", Number(document.getElementById(\"db_" + b.id + "\").value), " + (b.akcios ? 10 : 0) + ")'>Kosárba</button>" +
      "</div>" +
      "</div>";
    index = index + 1;
  }
  kartyaHTML = kartyaHTML + "</div>";
  doboz.innerHTML = kartyaHTML;
}
