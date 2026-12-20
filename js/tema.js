const temaDugmesi = document.querySelector("#tema");

if (localStorage.getItem("tema") === "karanlik") {
    document.body.classList.add("karanlik");
    temaDugmesi.textContent = "Aydinlik";
}

temaDugmesi.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");

    if (document.body.classList.contains("karanlik")) {
        temaDugmesi.textContent = "Aydinlik";
        localStorage.setItem("tema", "karanlik");
    } else {
        temaDugmesi.textContent = "Karanlik";
        localStorage.setItem("tema", "aydinlik");
    }
});
