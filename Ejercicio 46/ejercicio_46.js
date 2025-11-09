function cuadrado(n) { return n * n; }
function cubo(n) { return n * n * n; }

document.getElementById("formB").addEventListener("submit", function (e) {
    e.preventDefault();
    const n = Number(document.getElementById("valorB").value);
    if (Number.isNaN(n)) { document.getElementById("salidaB").textContent = "Número inválido"; return; }
    document.getElementById("salidaB").textContent =
        `Cuadrado: ${cuadrado(n)} | Cubo: ${cubo(n)}`;
});