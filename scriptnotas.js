function pedirNotas() {
  let notas = [], n;
  do {
    n = Number(prompt("Nota (0 para terminar):"));
    if (n !== 0) notas.push(n);
  } while (n !== 0);

  if (!notas.length) return document.getElementById("resultado").innerHTML = "No hay notas";

  let suma = 0, m7 = 0, e4y7 = 0, m4 = 0;
  for (let x of notas) {
    suma += x;
    if (x > 7) m7++;
    else if (x >= 4) e4y7++;
    else m4++;
  }

  let p = suma / notas.length;
  let msg = p > 7 && p <= 10 ? "PROMOCIONADO" :
            p >= 4 ? "REGULAR" :
            p >= 0 ? "REPROBADO" : "ERROR EN PROMEDIO";

  document.getElementById("resultado").innerHTML =
    `Promedio: ${p.toFixed(2)}<br>Mensaje: ${msg}<br>Mayores a 7: ${m7}<br>Entre 4 y <7: ${e4y7}<br>Menores a 4: ${m4}`;
}
