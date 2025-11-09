let edad;

  while (true) {
    const entrada = prompt("Ingrese su edad (1 a 120):", "");
    edad = Number(entrada);
    if (!Number.isNaN(edad) && Number.isInteger(edad) && edad >= 1 && edad <= 120) {
      break;
    }
    alert("Edad inválida. Debe ser un entero entre 1 y 120.");
  }

  if (edad > 18) {
    document.write("<h3>Sí tiene permiso de acceso</h3>");
  } else {
    document.write("<h3>NO tiene permiso de acceso</h3>");
  }