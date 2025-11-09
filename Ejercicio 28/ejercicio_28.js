const entrada = prompt("Introduce el número del mes (1-12):", "");
const mes = parseInt(entrada, 10);

let msg = "Mes inválido";
if ([1, 3, 5, 7, 8, 10, 12].includes(mes)) {
    msg = "Este mes tiene 31 días.";
} else if ([4, 6, 9, 11].includes(mes)) {
    msg = "Este mes tiene 30 días.";
} else if (mes === 2) {
    msg = "Febrero tiene 28 o 29 días.";
}

document.write(`<h3>${msg}</h3>`);