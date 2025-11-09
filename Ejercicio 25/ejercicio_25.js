
const origenTxt = prompt("Ciudad de ORIGEN:", "");
const destinoTxt = prompt("Ciudad de DESTINO:", "");

const origen = (origenTxt || "").trim().toLowerCase();
const destino = (destinoTxt || "").trim().toLowerCase();

let descuento = 0;

if (origen === "palma") {
    if (destino === "barcelona") {
        descuento = 5;
    } else if (destino === "madrid") {
        descuento = 10;
    } else if (destino === "valencia") {
        descuento = 15;
    }
}

if (descuento > 0) {
    document.write(`<h3>Descuento aplicable: ${descuento}%</h3>`);
} else {
    document.write("<h3>No hay descuento para ese trayecto.</h3>");
}