
let num = 1;
while (num < 10) {
    const dato = prompt("Introduce un número entero menor que 10:", "");
    const valor = Number(dato);

    if (Number.isNaN(valor) || !Number.isInteger(valor)) {
        alert("Debes introducir un número entero.");
        continue;
    }

    num = valor;

    if (num < 10) {
        document.write(`${num} <br>`);
    } else {
        alert("Número 10 o mayor. Fin del programa.");
        break;
    }
}

document.write("Fin del programa");