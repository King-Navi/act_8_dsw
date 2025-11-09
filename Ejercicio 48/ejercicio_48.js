function calcula() {
    let numero = document.fdatos.entrada.value;
    let dato = document.getElementById("lista");
    let valor = dato.options[dato.selectedIndex].value;

    let resultado = numero * valor;
    document.getElementById("salida").innerHTML = resultado;
}