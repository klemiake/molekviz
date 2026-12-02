'use strict';

/* ==========================================================
   MolekVíz – kémia és fizika kvíz
   Működés röviden:
   1. A felhasználó témát választ (kémia / fizika / vegyes).
   2. A program véletlenszerűen kiválaszt 10 kérdést, és megkeveri a válaszokat.
   3. Pont jár a helyes válaszért, sorozatbónusz a hibátlan sorozatért,
      a tipp 5 pontba kerül.
   4. A legjobb eredményeket és a választott témát (világos/sötét)
      a böngésző localStorage-ában tároljuk. Külső szerver nincs.
   ========================================================== */

/* ---------- Adatok: kérdések (általános tananyag, nincs személyes adat) ---------- */
const KERDESEK = [
    // --- Kémia ---
    { tema: 'kemia', kerdes: 'Mi a víz kémiai képlete?',
      valaszok: ['CO₂', 'H₂O', 'O₂', 'NaCl'], helyes: 1,
      magyarazat: 'A vízmolekulában két hidrogén- és egy oxigénatom van: H₂O.' },
    { tema: 'kemia', kerdes: 'Melyik elem vegyjele az Na?',
      valaszok: ['Nikkel', 'Neon', 'Nátrium', 'Nitrogén'], helyes: 2,
      magyarazat: 'Az Na a nátrium vegyjele, a latin natrium névből.' },
    { tema: 'kemia', kerdes: 'Hány protonja van egy szénatomnak?',
      valaszok: ['4', '6', '8', '12'], helyes: 1,
      magyarazat: 'A szén rendszáma 6, tehát 6 protonja van.' },
    { tema: 'kemia', kerdes: 'Mekkora a tiszta víz pH-ja 25 °C-on?',
      valaszok: ['0', '5', '7', '14'], helyes: 2,
      magyarazat: 'A tiszta víz semleges kémhatású, pH-ja 7.' },
    { tema: 'kemia', kerdes: 'Melyik elem a periódusos rendszer első eleme?',
      valaszok: ['Hélium', 'Hidrogén', 'Lítium', 'Oxigén'], helyes: 1,
      magyarazat: 'A hidrogén rendszáma 1, ez a legkisebb rendszámú elem.' },
    { tema: 'kemia', kerdes: 'Melyik gáz tartozik a nemesgázok közé?',
      valaszok: ['Nitrogén', 'Oxigén', 'Klór', 'Argon'], helyes: 3,
      magyarazat: 'Az argon nemesgáz, a nitrogén, az oxigén és a klór nem az.' },
    { tema: 'kemia', kerdes: 'Mi a konyhasó kémiai képlete?',
      valaszok: ['NaCl', 'KCl', 'CaCO₃', 'NaOH'], helyes: 0,
      magyarazat: 'A konyhasó nátrium-klorid, képlete NaCl.' },
    { tema: 'kemia', kerdes: 'Melyik gáz szükséges az égéshez?',
      valaszok: ['Hélium', 'Szén-dioxid', 'Oxigén', 'Nitrogén'], helyes: 2,
      magyarazat: 'Az égés oxigénnel való gyors egyesülés, oxigén nélkül nem tud égni a tűz.' },
    { tema: 'kemia', kerdes: 'Melyik oldat kémhatása lúgos?',
      valaszok: ['Citromlé', 'Ecet', 'Szappanoldat', 'Sósav'], helyes: 2,
      magyarazat: 'A szappanoldat lúgos, a citromlé, az ecet és a sósav savas.' },
    { tema: 'kemia', kerdes: 'Melyik elem vegyjele az Au?',
      valaszok: ['Ezüst', 'Alumínium', 'Arany', 'Argon'], helyes: 2,
      magyarazat: 'Az Au az arany vegyjele, a latin aurum szóból.' },
    { tema: 'kemia', kerdes: 'Hány elektron van egy semleges oxigénatom elektronhéján?',
      valaszok: ['6', '8', '16', '2'], helyes: 1,
      magyarazat: 'Az oxigén rendszáma 8, a semleges atomban ugyanennyi elektron van.' },
    { tema: 'kemia', kerdes: 'Melyik halmazállapot-változás a párolgás?',
      valaszok: ['Szilárdból folyékony', 'Folyékonyból gáz', 'Gázból folyékony', 'Folyékonyból szilárd'], helyes: 1,
      magyarazat: 'Párolgáskor a folyadék gázhalmazállapotúvá válik.' },

    // --- Fizika ---
    { tema: 'fizika', kerdes: 'Körülbelül mekkora a fény sebessége vákuumban?',
      valaszok: ['300 km/s', '3000 km/s', '300 000 km/s', '3 000 000 km/s'], helyes: 2,
      magyarazat: 'A fény sebessége vákuumban kb. 300 000 km/s.' },
    { tema: 'fizika', kerdes: 'Mi az erő SI mértékegysége?',
      valaszok: ['Joule', 'Newton', 'Watt', 'Pascal'], helyes: 1,
      magyarazat: 'Az erő mértékegysége a newton (N).' },
    { tema: 'fizika', kerdes: 'Körülbelül mekkora a nehézségi gyorsulás a Földön?',
      valaszok: ['1,6 m/s²', '5 m/s²', '9,8 m/s²', '98 m/s²'], helyes: 2,
      magyarazat: 'A Föld felszínén g ≈ 9,8 m/s².' },
    { tema: 'fizika', kerdes: 'Melyik képlet az Ohm-törvény?',
      valaszok: ['U = I · R', 'F = m · a', 'v = s / t', 'P = U / I'], helyes: 0,
      magyarazat: 'Az Ohm-törvény szerint a feszültség egyenlő az áramerősség és az ellenállás szorzatával.' },
    { tema: 'fizika', kerdes: 'Mire van szükség a hang terjedéséhez?',
      valaszok: ['Vákuum', 'Közegre (pl. levegő)', 'Fényre', 'Mágneses térre'], helyes: 1,
      magyarazat: 'A hang rezgés, ezért anyagi közegben terjed. Vákuumban nem.' },
    { tema: 'fizika', kerdes: 'Mi az energia SI mértékegysége?',
      valaszok: ['Watt', 'Newton', 'Joule', 'Volt'], helyes: 2,
      magyarazat: 'Az energia és a munka mértékegysége a joule (J).' },
    { tema: 'fizika', kerdes: 'Melyik képlettel számoljuk ki az átlagsebességet?',
      valaszok: ['v = s · t', 'v = s / t', 'v = t / s', 'v = m · a'], helyes: 1,
      magyarazat: 'Az átlagsebesség az út és az idő hányadosa: v = s / t.' },
    { tema: 'fizika', kerdes: 'Mi a frekvencia mértékegysége?',
      valaszok: ['Hertz', 'Amper', 'Kelvin', 'Méter'], helyes: 0,
      magyarazat: 'A frekvencia mértékegysége a hertz (Hz), azaz 1/s.' },
    { tema: 'fizika', kerdes: 'Ki fogalmazta meg a dinamika három alaptörvényét?',
      valaszok: ['Newton', 'Einstein', 'Ohm', 'Celsius'], helyes: 0,
      magyarazat: 'A dinamika alaptörvényeit Isaac Newton fogalmazta meg.' },
    { tema: 'fizika', kerdes: 'Mi történik a fehér fénnyel, amikor üvegprizmán halad át?',
      valaszok: ['Elnyelődik', 'Színekre bomlik', 'Hanggá alakul', 'Megáll'], helyes: 1,
      magyarazat: 'A prizma a fehér fényt színeire bontja (színszóródás, diszperzió).' },
    { tema: 'fizika', kerdes: 'Mi a teljesítmény SI mértékegysége?',
      valaszok: ['Joule', 'Watt', 'Newton', 'Hertz'], helyes: 1,
      magyarazat: 'A teljesítmény mértékegysége a watt (W).' },
    { tema: 'fizika', kerdes: 'Hány °C-on forr a víz normál légköri nyomáson?',
      valaszok: ['50 °C', '90 °C', '100 °C', '120 °C'], helyes: 2,
      magyarazat: 'Normál légköri nyomáson a víz forráspontja 100 °C.' }
];

/* ---------- Beállítások ---------- */
const KERDES_SZAM = 10;        // ennyi kérdésből áll egy játék
const PONT_HELYES = 10;        // pont egy helyes válaszra
const PONT_BONUSZ = 5;         // extra pont, ha a sorozat legalább 3 hosszú
const PONT_TIPP = 5;           // a tipp ára
const TEMA_NEVEK = { kemia: 'Kémia', fizika: 'Fizika', vegyes: 'Vegyes' };
const KULCS_MODE = 'molekviz-mod';
const KULCS_REKORD = 'molekviz-rekord';

/* ---------- Állapot ---------- */
const allapot = {
    tema: 'kemia',
    kerdesek: [],
    index: 0,
    pont: 0,
    helyesDb: 0,
    sorozat: 0,
    valaszolt: false
};

/* ---------- Elemek lekérése ---------- */
const $ = (azonosito) => document.getElementById(azonosito);

const kezdo = $('kezdo');
const jatek = $('jatek');
const eredmeny = $('eredmeny');
const temaForm = $('temaForm');
const rekordLista = $('rekordLista');
const haladasSzoveg = $('haladasSzoveg');
const haladasSav = $('haladasSav');
const haladasToltes = $('haladasToltes');
const pontKiir = $('pontKiir');
const sorozatKiir = $('sorozatKiir');
const kerdesSzoveg = $('kerdesSzoveg');
const valaszokDiv = $('valaszok');
const visszajelzes = $('visszajelzes');
const tippGomb = $('tippGomb');
const kovetkezoGomb = $('kovetkezoGomb');
const temaGomb = $('temaGomb');

/* ---------- localStorage: hibatűrő elérés (privát módban hibát dobhat) ---------- */
function mentes(kulcs, ertek) {
    try {
        localStorage.setItem(kulcs, JSON.stringify(ertek));
    } catch (hiba) {
        /* Ha nem sikerül menteni, a játék ettől még működik. */
    }
}

function betoltes(kulcs, alap) {
    try {
        const nyers = localStorage.getItem(kulcs);
        return nyers === null ? alap : JSON.parse(nyers);
    } catch (hiba) {
        return alap;
    }
}

/* ---------- Segédfüggvények ---------- */

// Fisher–Yates keverés: új, megkevert tömböt ad vissza
function megkever(tomb) {
    const masolat = tomb.slice();
    for (let i = masolat.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [masolat[i], masolat[j]] = [masolat[j], masolat[i]];
    }
    return masolat;
}

// Megmutatja a kívánt képernyőt, a többit elrejti, és a címsorra viszi a fókuszt
function kepernyoValt(szekcio, fokuszElem) {
    [kezdo, jatek, eredmeny].forEach((s) => { s.hidden = (s !== szekcio); });
    if (fokuszElem) {
        fokuszElem.focus();
    }
    window.scrollTo({ top: 0 });
}

/* ---------- Sötét/világos mód ---------- */
function modBeallit(mod) {
    document.documentElement.dataset.theme = mod;
    const sotet = (mod === 'sotet');
    temaGomb.setAttribute('aria-pressed', String(sotet));
    temaGomb.innerHTML = sotet
        ? '<span aria-hidden="true">☀️</span> Világos mód'
        : '<span aria-hidden="true">🌙</span> Sötét mód';
}

function modInditas() {
    const mentett = betoltes(KULCS_MODE, null);
    if (mentett === 'sotet' || mentett === 'vilagos') {
        modBeallit(mentett);
    } else {
        // Ha még nem választott, követjük a rendszer beállítását
        const sotetRendszer = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        modBeallit(sotetRendszer ? 'sotet' : 'vilagos');
    }
}

temaGomb.addEventListener('click', () => {
    const uj = document.documentElement.dataset.theme === 'sotet' ? 'vilagos' : 'sotet';
    modBeallit(uj);
    mentes(KULCS_MODE, uj);
});

/* ---------- Rekordok ---------- */
function rekordokKiir() {
    const rekordok = betoltes(KULCS_REKORD, {});
    rekordLista.innerHTML = '';
    Object.keys(TEMA_NEVEK).forEach((kulcs) => {
        const li = document.createElement('li');
        const nev = document.createElement('span');
        const ertek = document.createElement('strong');
        nev.textContent = TEMA_NEVEK[kulcs];
        ertek.textContent = (typeof rekordok[kulcs] === 'number') ? rekordok[kulcs] + ' pont' : 'még nincs';
        li.append(nev, ertek);
        rekordLista.append(li);
    });
}

/* ---------- Játék indítása ---------- */
function jatekInditas(tema) {
    allapot.tema = tema;
    const keszlet = (tema === 'vegyes')
        ? KERDESEK
        : KERDESEK.filter((k) => k.tema === tema);
    allapot.kerdesek = megkever(keszlet).slice(0, KERDES_SZAM);
    allapot.index = 0;
    allapot.pont = 0;
    allapot.helyesDb = 0;
    allapot.sorozat = 0;
    kepernyoValt(jatek);
    kerdesMegjelenit();
}

/* ---------- Kérdés megjelenítése ---------- */
function kerdesMegjelenit() {
    const k = allapot.kerdesek[allapot.index];
    const osszes = allapot.kerdesek.length;
    allapot.valaszolt = false;

    // A válaszokat megkeverjük, de megjegyezzük, melyik a helyes
    const keverve = megkever(k.valaszok.map((szoveg, i) => ({ szoveg, helyes: i === k.helyes })));

    kerdesSzoveg.textContent = k.kerdes;
    haladasSzoveg.textContent = (allapot.index + 1) + ' / ' + osszes + '. kérdés';
    haladasSav.setAttribute('aria-valuemax', String(osszes));
    haladasSav.setAttribute('aria-valuenow', String(allapot.index));
    haladasToltes.style.width = (allapot.index / osszes * 100) + '%';
    pontFrissit();

    valaszokDiv.innerHTML = '';
    keverve.forEach((v, i) => {
        const gomb = document.createElement('button');
        gomb.type = 'button';
        gomb.className = 'valasz';
        gomb.dataset.helyes = String(v.helyes);

        const szam = document.createElement('span');
        szam.className = 'szam';
        szam.setAttribute('aria-hidden', 'true');
        szam.textContent = String(i + 1);

        const szoveg = document.createElement('span');
        szoveg.className = 'szoveg';
        szoveg.textContent = v.szoveg;

        const jel = document.createElement('span');
        jel.className = 'jel';
        jel.setAttribute('aria-hidden', 'true');

        gomb.append(szam, szoveg, jel);
        gomb.addEventListener('click', () => valaszKiertekel(gomb));
        valaszokDiv.append(gomb);
    });

    visszajelzes.innerHTML = '';
    kovetkezoGomb.hidden = true;
    kovetkezoGomb.textContent = (allapot.index === osszes - 1) ? 'Eredmény megtekintése' : 'Következő kérdés';
    tippGomb.disabled = false;
    kerdesSzoveg.focus();
}

function pontFrissit() {
    pontKiir.textContent = String(allapot.pont);
    sorozatKiir.textContent = String(allapot.sorozat);
}

/* ---------- Válasz kiértékelése ---------- */
function valaszKiertekel(valasztott) {
    if (allapot.valaszolt) {
        return;
    }
    allapot.valaszolt = true;

    const k = allapot.kerdesek[allapot.index];
    const gombok = Array.from(valaszokDiv.querySelectorAll('.valasz'));
    const talalt = valasztott.dataset.helyes === 'true';
    let uzenet;

    if (talalt) {
        allapot.helyesDb += 1;
        allapot.sorozat += 1;
        let nyeremeny = PONT_HELYES;
        if (allapot.sorozat >= 3) {
            nyeremeny += PONT_BONUSZ;   // sorozatbónusz
        }
        allapot.pont += nyeremeny;
        uzenet = 'Helyes! +' + nyeremeny + ' pont' + (allapot.sorozat >= 3 ? ' (sorozatbónusszal)' : '') + '.';
    } else {
        allapot.sorozat = 0;
        const jo = gombok.find((g) => g.dataset.helyes === 'true');
        uzenet = 'Nem talált. A helyes válasz: ' + jo.querySelector('.szoveg').textContent + '.';
    }

    // Megjelöljük a gombokat: szín + ikon, és letiltjuk őket
    gombok.forEach((g) => {
        g.setAttribute('aria-disabled', 'true');
        const jel = g.querySelector('.jel');
        if (g.dataset.helyes === 'true') {
            g.classList.add('helyes');
            jel.textContent = '✓ helyes';
        } else if (g === valasztott) {
            g.classList.add('hibas');
            jel.textContent = '✗ hibás';
        }
    });

    // Visszajelzés (az aria-live felolvassa)
    visszajelzes.innerHTML = '';
    const cim = document.createElement('p');
    cim.className = 'cim';
    cim.textContent = uzenet;
    const mag = document.createElement('p');
    mag.textContent = k.magyarazat;
    visszajelzes.append(cim, mag);

    pontFrissit();
    tippGomb.disabled = true;
    kovetkezoGomb.hidden = false;
    kovetkezoGomb.focus();
}

/* ---------- Tipp: két rossz választ elrejt ---------- */
tippGomb.addEventListener('click', () => {
    if (allapot.valaszolt) {
        return;
    }
    const rosszak = Array.from(valaszokDiv.querySelectorAll('.valasz'))
        .filter((g) => g.dataset.helyes === 'false' && !g.hidden);
    megkever(rosszak).slice(0, 2).forEach((g) => { g.hidden = true; });

    allapot.pont = Math.max(0, allapot.pont - PONT_TIPP);
    pontFrissit();
    tippGomb.disabled = true;
    visszajelzes.textContent = 'Két rossz választ elrejtettem. −' + PONT_TIPP + ' pont.';
    kerdesSzoveg.focus();
});

/* ---------- Következő kérdés / eredmény ---------- */
kovetkezoGomb.addEventListener('click', () => {
    if (allapot.index < allapot.kerdesek.length - 1) {
        allapot.index += 1;
        kerdesMegjelenit();
    } else {
        eredmenyMutat();
    }
});

function eredmenyMutat() {
    const osszes = allapot.kerdesek.length;
    $('vegPont').textContent = String(allapot.pont);

    // Értékelő szöveg az arány alapján
    const arany = allapot.helyesDb / osszes;
    let szoveg = allapot.helyesDb + ' / ' + osszes + ' helyes válasz. ';
    if (arany === 1) {
        szoveg += 'Tökéletes! Igazi tudós vagy.';
    } else if (arany >= 0.7) {
        szoveg += 'Szép munka, már csak egy kis finomítás kell.';
    } else if (arany >= 0.4) {
        szoveg += 'Jó alap, érdemes még gyakorolni.';
    } else {
        szoveg += 'Ne add fel, a következő kör jobb lesz!';
    }
    $('vegSzoveg').textContent = szoveg;

    // Rekord ellenőrzése és mentése
    const rekordok = betoltes(KULCS_REKORD, {});
    const regi = rekordok[allapot.tema];
    if (typeof regi !== 'number' || allapot.pont > regi) {
        rekordok[allapot.tema] = allapot.pont;
        mentes(KULCS_REKORD, rekordok);
        $('rekordUzenet').textContent = 'Új rekord ebben a témában: ' + TEMA_NEVEK[allapot.tema] + '! 🏆';
    } else {
        $('rekordUzenet').textContent = 'A rekordod ebben a témában: ' + regi + ' pont.';
    }

    haladasToltes.style.width = '100%';
    kepernyoValt(eredmeny, $('eredmenyCim'));
}

/* ---------- Gombok a kezdőképernyőn és az eredményen ---------- */
temaForm.addEventListener('submit', (esemeny) => {
    esemeny.preventDefault();
    const kivalasztott = temaForm.elements['tema'].value;
    jatekInditas(kivalasztott);
});

$('ujraGomb').addEventListener('click', () => jatekInditas(allapot.tema));

$('fomenuGomb').addEventListener('click', () => {
    rekordokKiir();
    kepernyoValt(kezdo, $('kezdoCim'));
});

/* ---------- Billentyűk: 1–4 válasz, Enter továbblépés ---------- */
document.addEventListener('keydown', (esemeny) => {
    if (jatek.hidden || esemeny.ctrlKey || esemeny.metaKey || esemeny.altKey) {
        return;
    }
    if (esemeny.key >= '1' && esemeny.key <= '4' && !allapot.valaszolt) {
        const lathatok = Array.from(valaszokDiv.querySelectorAll('.valasz'));
        const gomb = lathatok[Number(esemeny.key) - 1];
        if (gomb && !gomb.hidden) {
            esemeny.preventDefault();
            valaszKiertekel(gomb);
        }
    }
});

/* ---------- Indulás ---------- */
modInditas();
rekordokKiir();
