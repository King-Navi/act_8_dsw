
let edadTxt = prompt("edad?", "0");
let final;

const edad = parseInt(edadTxt, 10);

if (Number.isNaN(edad)) {
    final = "Error. No es un número";
} else {
    final = (edad < 18) ? "Demasiado joven" : "Mayor de edad";
}

document.write(final);