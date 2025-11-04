# Projektmunka Tervezet — Fenyvesi Zalán

## Téma
Mountain bike webáruház. 12 bringa található benne (bringa1.jpg…bringa12.jpg fájlnevekkel).

## Leírás
A weboldalon meg lehet nézni a bringa kínálatot. Van kereső mező, és ki lehet számolni egy várható végösszeget gombnyomásra
(darabszámmal és akciós kedvezménnyel). A jobb alsó sarokban rövid üzenetek jelennek meg.

## Oldalak
- Kezdőlap (`index.html`)
- Bolt oldal (`bolt.html`)
- Kapcsolat (`kapcsolat.html`)

## Használt technológiák
- **HTML** és **CSS** (kártyás kinézet, rácsos elrendezés)
- **JavaScript** külön fájlban (`script.js`)

## JavaScript függvények – részletesebben
- **felugroUzenet(celAzonosito, uzenet)**  
  Megkeres egy elemet `document.getElementById(celAzonosito)` segítségével.  
  Az üzenetet az elem `innerHTML` tulajdonságába írja.  
  A `setTimeout` beépített időzítővel 3000 ms után törli (`innerHTML = ""`).  
  Visszatérés: nincs (vizuális visszajelzésre szolgál).

- **szamolVegosszeg(egysegAr, darabSzam, kedvezmenySzazalek)**  
  A végösszeg alapja: `egysegAr * darabSzam`.  
  Ha `kedvezmenySzazalek > 0`, akkor a kedvezmény értéke: `vegosszeg * (kedvezmenySzazalek / 100)`, ezt levonja.  
  Kiírja az eredményt a `felugroUzenet` segítségével (`toLocaleString("hu-HU")` formázással).  
  Visszatérés: a kiszámolt összeg (Number).

- **szuroBringaNevAlapjan(lista, keresettSzoveg)**  
  Létrehoz egy üres tömböt: `eredmenyLista = []`.  
  Végigmegy a `lista` elemein `while` ciklussal.  
  A nevet és a keresett szót kisbetűssé alakítja: `.toLowerCase()`.  
  Ellenőrzi, hogy tartalmazza-e: `.indexOf(...) !== -1`.  
  Ha igen, akkor **`push`** metódussal beteszi az elemet az `eredmenyLista` tömbbe.  
  Visszatérés: `eredmenyLista` (a találatok tömbje).

- **szamolAkciosDarab(lista)**  
  Elindít egy számlálót `darab = 0`.  
  `while` ciklusban végigmegy a listán.  
  Ha az aktuális elem `akcios == true`, akkor `darab = darab + 1`.  
  Visszatérés: `darab` (akciós termékek száma).

- **legdragabbBringa(lista)**  
  Üres lista esetén `null`.  
  `legnagyobbIndex = 0`-ról indul, majd a tömbön végigmegy `while` ciklussal.  
  Ha talál drágább elemet (`lista[i].ar > lista[legnagyobbIndex].ar`), átírja az indexet.  
  A végén visszaadja a `lista[legnagyobbIndex]` elemet (ez a legdrágább).

- **betoltKartyak(celAzonosito, lista)**  
  Megkeresi a cél elemet `getElementById`.  
  Létrehoz egy szöveget (`kartyaHTML`) és abba **string összefűzéssel** hozzáadja a kártyák HTML-jét.  
  A ciklus közben minden elem adatait beilleszti (kép, név, ár, darab input, gomb).  
  A gomb eseménye a `szamolVegosszeg` függvényt hívja.  
  A végén az elkészült HTML-t az elem `innerHTML`-jébe teszi.

## Használt beépített metódusok és mit csinálnak
- **`push`**: egy tömb végére hozzáad egy új elemet.
- **`toLowerCase`**: sztringet kisbetűssé alakít (könnyebb így a keresés).
- **`indexOf`**: megadja, hogy a keresett szöveg hol fordul elő a másik szövegben (ha nincs, `-1`).
- **`toLocaleString("hu-HU")`**: szám formázása magyar területi beállítással (ezres tagolás).
- **`getElementById`**: egy elemet ad vissza azonosító alapján.
- **`innerHTML`**: a HTML tartalma, ide lehet írni szöveget/HTML-t.
- **`setTimeout`**: késleltetve futtat egy függvényt (ms-ben).


