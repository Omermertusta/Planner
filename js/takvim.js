const ayBasligi = document.querySelector("#ay");
const govde = document.querySelector("#takvimGovde");
const bilgi = document.querySelector("#bilgi");
const bilgiYazisi = bilgi.textContent;
const oncekiDugme = document.querySelector("#onceki");
const sonrakiDugme = document.querySelector("#sonraki");

const aylar = ["Ocak", "Subat", "Mart", "Nisan", "Mayis", "Haziran", "Temmuz", "Agustos", "Eylul", "Ekim", "Kasim", "Aralik"];

let gorevler = JSON.parse(localStorage.getItem("gorevler"));
if (gorevler === null) {
    gorevler = [];
}

let tatiller = [];
let tatilYili = 0;

const simdi = new Date();
let yil = simdi.getFullYear();
let ay = simdi.getMonth();

function ikiHane(sayi) {
    if (sayi < 10) {
        return "0" + sayi;
    }
    return "" + sayi;
}

const bugun = simdi.getFullYear() + "-" + ikiHane(simdi.getMonth() + 1) + "-" + ikiHane(simdi.getDate());

function temizle(yazi) {
    return yazi.replaceAll("<", "&lt;");
}

function takvimiCiz() {
    ayBasligi.textContent = aylar[ay] + " " + yil;

    let bosGun = new Date(yil, ay, 1).getDay() - 1;
    if (bosGun === -1) {
        bosGun = 6;
    }
    const gunSayisi = new Date(yil, ay + 1, 0).getDate();

    let satirlar = "<tr>";
    let sutun = 0;

    for (let i = 0; i < bosGun; i++) {
        satirlar = satirlar + "<td></td>";
        sutun = sutun + 1;
    }

    for (let gun = 1; gun <= gunSayisi; gun++) {
        const tarih = yil + "-" + ikiHane(ay + 1) + "-" + ikiHane(gun);
        let hucre = "<strong>" + gun + "</strong>";

        for (let i = 0; i < tatiller.length; i++) {
            if (tatiller[i].date === tarih) {
                hucre = hucre + '<p class="tatil">' + tatiller[i].localName + "</p>";
            }
        }

        for (let i = 0; i < gorevler.length; i++) {
            if (gorevler[i].tarih === tarih) {
                hucre = hucre + '<p class="gorev">' + temizle(gorevler[i].baslik) + "</p>";
            }
        }

        if (tarih === bugun) {
            satirlar = satirlar + '<td class="bugun">' + hucre + "</td>";
        } else {
            satirlar = satirlar + "<td>" + hucre + "</td>";
        }
        sutun = sutun + 1;

        if (sutun === 7 && gun < gunSayisi) {
            satirlar = satirlar + "</tr><tr>";
            sutun = 0;
        }
    }

    while (sutun < 7) {
        satirlar = satirlar + "<td></td>";
        sutun = sutun + 1;
    }

    govde.innerHTML = satirlar + "</tr>";
}

function tatilleriGetir() {
    tatilYili = yil;
    fetch("https://date.nager.at/api/v3/PublicHolidays/" + yil + "/TR")
        .then(function (cevap) {
            return cevap.json();
        })
        .then(function (veri) {
            tatiller = veri;
            bilgi.textContent = bilgiYazisi;
            takvimiCiz();
        })
        .catch(function () {
            tatilYili = 0;
            bilgi.textContent = "Tatiller yuklenemedi, internet baglantisini kontrol et.";
        });
}

function ayDegisti() {
    takvimiCiz();
    if (yil !== tatilYili) {
        tatilleriGetir();
    }
}

oncekiDugme.addEventListener("click", function () {
    ay = ay - 1;
    if (ay === -1) {
        ay = 11;
        yil = yil - 1;
    }
    ayDegisti();
});

sonrakiDugme.addEventListener("click", function () {
    ay = ay + 1;
    if (ay === 12) {
        ay = 0;
        yil = yil + 1;
    }
    ayDegisti();
});

ayDegisti();
