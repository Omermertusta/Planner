const tablo = document.querySelector("#gorevTablosu");

let gorevler = JSON.parse(localStorage.getItem("gorevler"));
if (gorevler === null) {
    gorevler = [];
}

function listele() {
    if (gorevler.length === 0) {
        tablo.innerHTML = '<tr><td colspan="5" class="bos">Gorev eklenmedi</td></tr>';
    } else {
        tablo.innerHTML = "";

        for (let i = 0; i < gorevler.length; i++) {
            let durum = "Bekliyor";
            if (gorevler[i].bitti === true) {
                durum = "Bitti";
            }

            tablo.innerHTML = tablo.innerHTML +
                "<tr>" +
                "<td>" + gorevler[i].tarih + "</td>" +
                "<td>" + gorevler[i].baslik + "</td>" +
                "<td>" + gorevler[i].oncelik + "</td>" +
                "<td>" + durum + "</td>" +
                '<td><button onclick="bitir(' + i + ')">Bitti</button> ' +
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

function sil(i) {
    gorevler.splice(i, 1);
    kaydet();
}

listele();
