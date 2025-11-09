function cToF(c) { return c * 9 / 5 + 32; }

document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const c = Number(document.getElementById("celsius").value);
    if (Number.isNaN(c)) {
        document.getElementById("resultado").textContent = "Introduce un número válido.";
        return;
    }
    const f = cToF(c);
    document.getElementById("resultado").textContent = `${c} °C = ${f} °F`;
});