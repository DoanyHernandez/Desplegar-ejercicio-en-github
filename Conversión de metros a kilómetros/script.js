function convertirMetrosAKilometros() {
  const metros = parseFloat(document.getElementById("metros").value);
  const resultado = document.getElementById("resultado-conversion");

  if (isNaN(metros) || metros < 0) {
    resultado.textContent = "⚠️ Ingresa una cantidad válida de metros (≥ 0).";
    resultado.style.color = "#ffc107";
    return;
  }

  const kilometros = metros / 1000;
  resultado.textContent = `✅ ${metros.toFixed(2)} metros equivalen a ${kilometros.toFixed(3)} kilómetros.`;
  resultado.style.color = "#00ffc3";
}