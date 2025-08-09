function esfera() {
  const PI = 3.1416;
  let radio = Number(prompt("Ingrese el radio de la esfera:"));

  let area = 4 * PI * radio * radio;
  let perimetro = 2 * 3.1416 * radio;

  document.getElementById("res").innerHTML =
    `Área superficial: ${area} <br>` +
    `Perímetro (circunferencia máxima): ${perimetro}`;
}
