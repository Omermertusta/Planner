const form = document.querySelector("#gorevFormu");
const baslik = document.querySelector("#baslik");
const tarih = document.querySelector("#tarih");
const aciklama = document.querySelector("#aciklama");
const mesaj = document.querySelector("#mesaj");

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    baslik.classList.remove("hata");
    tarih.classList.remove("hata");

    if (baslik.value === "") {
        baslik.classList.add("hata");
        mesaj.textContent = "Gorev adini yaz";
    } else if (tarih.value === "") {
        tarih.classList.add("hata");
        mesaj.textContent = "Tarih sec";
    } else {
        const oncelik = document.querySelector("input[name='oncelik']:checked").value;

        let gorevler = JSON.parse(localStorage.getItem("gorevler"));
        if (gorevler === null) {
            gorevler = [];
        }

        const gorev = {
            baslik: baslik.value,
            tarih: tarih.value,
            oncelik: oncelik,
            aciklama: aciklama.value,
            bitti: false
        };

        gorevler.push(gorev);
        localStorage.setItem("gorevler", JSON.stringify(gorevler));

        mesaj.textContent = "Gorev kaydedildi";
        form.reset();
    }
});
