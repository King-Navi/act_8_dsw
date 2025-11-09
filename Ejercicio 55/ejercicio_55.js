function inic() {
    document.game.dinero.value = 100;
    document.game.res.value = "";
    document.game.dado.value = "";
    document.game.num.value = "";
    document.game.apuesta.value = "";
  }

  function calc() {
    const Din = parseInt(document.game.dinero.value, 10);
    const Num = parseInt(document.game.num.value, 10);
    const Apu = parseInt(document.game.apuesta.value, 10);

    if (Number.isNaN(Din) || Din <= 0) {
      alert("No tienes dinero. Pulsa Start para empezar.");
      return;
    }
    if (!Number.isInteger(Num) || Num < 1 || Num > 6) {
      alert("Introduce un número del 1 al 6.");
      return;
    }
    if (!Number.isInteger(Apu) || Apu <= 0) {
      alert("Introduce una apuesta válida (> 0).");
      return;
    }
    if (Apu > Din) {
      alert("No puedes apostar más de lo que tienes.");
      return;
    }

    const dado = Math.floor(Math.random() * 6) + 1;
    document.game.dado.value = dado;

    let ganancia;
    if (Num === dado) {
      ganancia = Din + Apu * 2;
      document.game.res.value = "¡Has ganado! +" + (Apu * 2);
    } else {
      ganancia = Din - Apu;
      document.game.res.value = "Has perdido! -" + Apu;
    }
    document.game.dinero.value = ganancia;

    if (ganancia <= 0) {
      alert("Has perdido todo tu dinero.");
    }
  }

  window.addEventListener("DOMContentLoaded", inic);