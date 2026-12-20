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

let biten = 0;
let bekleyen = 0;
let geciken = 0;

for (let i = 0; i < gorevler.length; i++) {
    if (gorevler[i].bitti === true) {
        biten = biten + 1;
    } else if (gorevler[i].tarih < bugun) {
        geciken = geciken + 1;
    } else {
        bekleyen = bekleyen + 1;
    }
}

document.querySelector("#toplam").textContent = gorevler.length;
document.querySelector("#biten").textContent = biten;
document.querySelector("#bekleyen").textContent = bekleyen;
document.querySelector("#geciken").textContent = geciken;
