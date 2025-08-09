function triangulo() {
  let base = Number(prompt("Ingrese la base (lado 1):"));
  let altura = Number(prompt("Ingrese la altura:"));

  let l2 = Number(prompt("Ingrese el lado 2:"));
  let l3 = Number(prompt("Ingrese el lado 3:"));

  let perimetro = base + l2 + l3;

  let area = (base * altura) / 2;

  document.getElementById("res").innerHTML =
    `Área: ${area} <br> Perímetro: ${perimetro}`;
}
