const esFP_txt = prompt("¿El alumno es de FP? (si/no):", "");
  const edad_txt  = prompt("Edad del alumno:", "0");

  const esFP = (esFP_txt || "").trim().toLowerCase() === "si";
  const edad = parseInt((edad_txt || "").trim(), 10) || 0;

  let mensajes = [];

  if (esFP) {
    if (edad > 18) {
      mensajes.push("Bienvenid@");
      mensajes.push("Tiene acceso al portal web");
    } else {
      mensajes.push("NO tiene acceso al portal web");
    }
  } else {
    mensajes.push("NO tiene acceso al portal web");
  }

  document.write(`<h3>${mensajes.join("<br>")}</h3>`);