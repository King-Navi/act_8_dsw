function mediaPonderada(n1, p1, n2, p2) {
    const w1 = p1 / 100, w2 = p2 / 100;
    return n1 * w1 + n2 * w2;
}

document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const n1 = Number(document.getElementById("n1").value);
    const n2 = Number(document.getElementById("n2").value);
    const p1 = Number(document.getElementById("p1").value);
    const p2 = Number(document.getElementById("p2").value);

    const out = document.getElementById("resultado");

    if ([n1, n2, p1, p2].some(Number.isNaN)) {
        out.textContent = "Completa todos los campos con números válidos.";
        return;
    }
    if (p1 + p2 !== 100) {
        out.textContent = "Los pesos deben sumar 100%.";
        return;
    }
    const media = mediaPonderada(n1, p1, n2, p2);
    out.textContent = `Nota media ponderada: ${media.toFixed(2)}`;
});