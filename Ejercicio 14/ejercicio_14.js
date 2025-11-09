let dato = prompt('Introduce número del 1 al 10:', '');
dato = parseInt(dato);
while (7 != dato) {
    dato = prompt('Introduce número del 1 al 10:', '');
    dato = parseInt(dato);
}

document.write(`<br><h2>
        Fin del programa
    </h2>`);