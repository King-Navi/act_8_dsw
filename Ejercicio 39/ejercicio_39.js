function mostrarSuma(a, b) {
    document.getElementById("salida").textContent = `Resultado: ${a + b}`;
}

const n1 = Number(prompt("Introduce el primer número:", ""));
const n2 = Number(prompt("Introduce el segundo número:", ""));

if (!Number.isNaN(n1) && !Number.isNaN(n2)) {
    mostrarSuma(n1, n2);
} else {
    document.getElementById("salida").textContent = "Entrada inválida.";
}