  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    const n = Number(document.getElementById("valor").value);
    const salida = document.getElementById("resultado");

    if (Number.isNaN(n)) {
      salida.textContent = "Introduce un número válido.";
      return;
    }
    const diezPorciento = n * 0.10;
    salida.textContent = `El 10% de ${n} es ${diezPorciento}.`;
  });