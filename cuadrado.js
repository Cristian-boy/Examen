function cuadrado() {
  let lado = Number(prompt("Ingrese el lado del cuadrado:"));
  let area = lado * lado;
  let per  = lado * 4;
  document.getElementById("res").innerHTML =
    `Área: ${area} <br> Perímetro: ${per}`;
}
