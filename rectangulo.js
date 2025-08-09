function rectangulo() {
  let base   = Number(prompt("Ingrese la base:"));
  let altura = Number(prompt("Ingrese la altura:"));
  let area = base * altura;
  let per  = 2 * (base + altura);
  document.getElementById("res").innerHTML =
    `Área: ${area} <br> Perímetro: ${per}`;
}
