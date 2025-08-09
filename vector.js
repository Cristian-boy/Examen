function vector() {
  let vector = [];
  for (let i = 0; i < 10; i++) {
    let num = Number(prompt(`Ingrese el número ${i+1}:`));
    vector.push(num);
  }
  let inverso = vector.slice().reverse();
  document.getElementById("res").innerHTML =
    `Original: ${vector.join(", ")} <br> Inverso: ${inverso.join(", ")}`;
}
