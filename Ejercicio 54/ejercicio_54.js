function pesoreferencia(datAltura = 1, datoPeso = 1, datoEdad = 1, datoSexo = "N") {
  let altura = parseInt(datAltura, 10);
  let peso   = parseInt(datoPeso, 10);
     let edad   = parseInt(datoEdad, 10);
  let sexo   = (datoSexo || "").trim();

  let ref = 50 + ((altura - 150) / 4) * 3 + (edad - 20) / 4;
  if (!(sexo === "H" || sexo === "h")) ref *= 0.9;

  document.getElementById("resultado").innerHTML = ref.toFixed(1);
}