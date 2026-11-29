const tablo = document.querySelector("#gorevTablosu");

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

function listele() {
    if (gorevler.length === 0) {
        tablo.innerHTML = '<tr><td colspan="5" class="bos">Gorev eklenmedi</td></tr>';
    } else {
        tablo.innerHTML = "";

        for (let i = 0; i < gorevler.length; i++) {
            let durum = "Bekliyor";
            let renk = "";

            if (gorevler[i].bitti === true) {
                durum = "Bitti";
                renk = "tamam";
            } else if (gorevler[i].tarih < bugun) {
                durum = "Gecikti";
                renk = "gecmis";
            } else if (gorevler[i].tarih === bugun) {
                durum = "Bugun";
                renk = "bugun";
            }

            tablo.innerHTML = tablo.innerHTML +
                '<tr class="' + renk + '">' +
                "<td>" + gorevler[i].tarih + "</td>" +
                "<td>" + gorevler[i].baslik + "</td>" +
                "<td>" + gorevler[i].oncelik + "</td>" +
                "<td>" + durum + "</td>" +
                '<td><button onclick="bitir(' + i + ')">Bitti</button> ' +
                '<button onclick="duzenle(' + i + ')">Duzenle</button> ' +
                '<button onclick="sil(' + i + ')">Sil</button></td>' +
                "</tr>";
        }
    }
}

function kaydet() {
    localStorage.setItem("gorevler", JSON.stringify(gorevler));
    listele();
}

function bitir(i) {
    gorevler[i].bitti = true;
    kaydet();
}

function duzenle(i) {
    localStorage.setItem("duzenlenecek", i);
    location.href = "gorev-ekle.html";
}

function sil(i) {
    gorevler.splice(i, 1);
    kaydet();
}

listele();
