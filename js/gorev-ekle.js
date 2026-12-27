const form = document.querySelector("#gorevFormu");
const baslik = document.querySelector("#baslik");
const tarih = document.querySelector("#tarih");
const aciklama = document.querySelector("#aciklama");
const mesaj = document.querySelector("#mesaj");

let gorevler = JSON.parse(localStorage.getItem("gorevler"));
if (gorevler === null) {
    gorevler = [];
}

let sira = localStorage.getItem("duzenlenecek");
localStorage.removeItem("duzenlenecek");

if (sira !== null) {
    sira = Number(sira);
    baslik.value = gorevler[sira].baslik;
    tarih.value = gorevler[sira].tarih;
    aciklama.value = gorevler[sira].aciklama;
    document.querySelector("#" + gorevler[sira].oncelik).checked = true;
    document.querySelector("h2").textContent = "Gorevi Duzenle";
}

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    baslik.classList.remove("hata");
    tarih.classList.remove("hata");

    if (baslik.value.trim() === "") {
        baslik.classList.add("hata");
        mesaj.textContent = "Gorev adini yaz";
    } else if (tarih.value === "") {
        tarih.classList.add("hata");
        mesaj.textContent = "Tarih sec";
    } else {
        const oncelik = document.querySelector("input[name='oncelik']:checked").value;

        const gorev = {
            baslik: baslik.value,
            tarih: tarih.value,
            oncelik: oncelik,
            aciklama: aciklama.value,
            bitti: false
        };

        if (sira === null) {
            gorevler.push(gorev);
            mesaj.textContent = "Gorev kaydedildi";
        } else {
            gorev.bitti = gorevler[sira].bitti;
            gorevler[sira] = gorev;
            mesaj.textContent = "Gorev guncellendi";
            sira = null;
            document.querySelector("h2").textContent = "Gorev Ekle";
        }

        localStorage.setItem("gorevler", JSON.stringify(gorevler));
        form.reset();
    }
});
