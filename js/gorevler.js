const tablo = document.querySelector("#gorevTablosu");
const arama = document.querySelector("#arama");
const durumSecimi = document.querySelector("#durumSecimi");
const oncelikSecimi = document.querySelector("#oncelikSecimi");

let gorevler = JSON.parse(localStorage.getItem("gorevler"));
if (gorevler === null) {
    gorevler = [];
}

const simdi = new Date();
let ay = simdi.getMonth() + 1;
let gun = simdi.getDate();
if (ay < 10) {
    ay = "0" + ay;
}
if (gun < 10) {
    gun = "0" + gun;
}
const bugun = simdi.getFullYear() + "-" + ay + "-" + gun;

function temizle(yazi) {
    return yazi.replaceAll("<", "&lt;");
}

function kucult(yazi) {
    return yazi.toLocaleLowerCase("tr").replaceAll("ı", "i");
}

function listele() {
    if (gorevler.length === 0) {
        tablo.innerHTML = '<tr><td colspan="5" class="bos">Gorev eklenmedi</td></tr>';
    } else {
        tablo.innerHTML = "";
        const aranan = kucult(arama.value);
        let bulunan = 0;

        for (let i = 0; i < gorevler.length; i++) {
            let durum = "Bekliyor";
            let renk = "";
            let dugme = "Bitti";

            if (gorevler[i].bitti === true) {
                durum = "Bitti";
                renk = "tamam";
                dugme = "Geri al";
            } else if (gorevler[i].tarih < bugun) {
                durum = "Gecikti";
                renk = "gecmis";
            } else if (gorevler[i].tarih === bugun) {
                durum = "Bugun";
                renk = "bugun";
            }

            const ad = kucult(gorevler[i].baslik);
            const durumUygun = durumSecimi.value === "Tumu" || durumSecimi.value === durum;
            const oncelikUygun = oncelikSecimi.value === "Tumu" || oncelikSecimi.value === gorevler[i].oncelik;

            if (ad.includes(aranan) && durumUygun && oncelikUygun) {
                bulunan = bulunan + 1;
                tablo.innerHTML = tablo.innerHTML +
                    '<tr class="' + renk + '">' +
                    "<td>" + gorevler[i].tarih + "</td>" +
                    "<td>" + temizle(gorevler[i].baslik) + "<small>" + temizle(gorevler[i].aciklama) + "</small></td>" +
                    "<td>" + gorevler[i].oncelik + "</td>" +
                    "<td>" + durum + "</td>" +
                    '<td><button onclick="bitir(' + i + ')">' + dugme + '</button> ' +
                    '<button onclick="duzenle(' + i + ')">Duzenle</button> ' +
                    '<button onclick="sil(' + i + ')">Sil</button></td>' +
                    "</tr>";
            }
        }

        if (bulunan === 0) {
            tablo.innerHTML = '<tr><td colspan="5" class="bos">Aranan gorev yok</td></tr>';
        }
    }
}

function kaydet() {
    localStorage.setItem("gorevler", JSON.stringify(gorevler));
    listele();
}

function bitir(i) {
    if (gorevler[i].bitti === true) {
        gorevler[i].bitti = false;
    } else {
        gorevler[i].bitti = true;
    }
    kaydet();
}

function duzenle(i) {
    localStorage.setItem("duzenlenecek", i);
    location.href = "gorev-ekle.html";
}

function sil(i) {
    if (confirm("Gorev silinsin mi?")) {
        gorevler.splice(i, 1);
        kaydet();
    }
}

arama.addEventListener("input", function () {
    listele();
});

durumSecimi.addEventListener("change", function () {
    listele();
});

oncelikSecimi.addEventListener("change", function () {
    listele();
});

listele();
