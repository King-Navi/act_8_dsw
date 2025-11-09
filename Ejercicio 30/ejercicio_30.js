
let mes;

while (true) {
    const entrada = prompt("Introduce el número del mes (1-12):", "");
    const n = Number(entrada);
    if (Number.isInteger(n) && n >= 1 && n <= 12) { mes = n; break; }
    alert("Valor inválido. Debe ser un entero del 1 al 12.");
}

let msg;
if ([1, 3, 5, 7, 8, 10, 12].includes(mes)) {
    msg = "Este mes tiene 31 días.";
} else if ([4, 6, 9, 11].includes(mes)) {
    msg = "Este mes tiene 30 días.";
} else {
    msg = "Febrero tiene 28 o 29 días.";
}

document.write(`<h3>${msg}</h3>`);