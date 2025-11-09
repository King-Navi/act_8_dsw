  function cToF(c) { return c * 9/5 + 32; }

  function fToC(f) { return (f - 32) * 5/9; }

  document.getElementById("formC").addEventListener("submit", (e) => {
    e.preventDefault();
    const c = Number(document.getElementById("celsius").value);
    document.getElementById("salidaC").textContent =
      Number.isNaN(c) ? "Introduce un número válido."
                      : `${c} °C = ${cToF(c)} °F`;
  });

  document.getElementById("formF").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Number(document.getElementById("fahrenheit").value);
    document.getElementById("salidaF").textContent =
      Number.isNaN(f) ? "Introduce un número válido."
                      : `${f} °F = ${fToC(f)} °C`;
  });