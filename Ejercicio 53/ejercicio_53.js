function pesoReferencia(alturaCm, edad, sexo) {
    const base = 50 + ((alturaCm - 150) / 4) * 3 + (edad - 20) / 4;
    return sexo === "M" ? base * 0.9 : base;
}

document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();

    const altura = Number(document.getElementById("altura").value);
    const edad = Number(document.getElementById("edad").value);
    const sexo = document.getElementById("sexo").value;
    const peso = Number(document.getElementById("pesoActual").value);

    const ref = pesoReferencia(altura, edad, sexo);
    const dif = peso - ref;

    const salida = `${sexo === "H" ? "Hombre" : "Mujer"}; Altura ${altura} cm; Edad ${edad}.
    Peso de referencia ≈ ${ref.toFixed(1)} kg.
    Diferencia con tu peso actual: ${dif >= 0 ? "+" : ""}${dif.toFixed(1)} kg.`;

    document.getElementById("resultado").textContent = salida;
});