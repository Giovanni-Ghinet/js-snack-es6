const biciDaCorsa = [
  { nome: "bici bianca", peso: 5 },
  { nome: "bici nera", peso: 5.5 },
  { nome: "bici blu", peso: 6.5 },
  { nome: "bici verde", peso: 6 },
  { nome: "bici rossa", peso: 4 }
];

let biciPiuLeggera = biciDaCorsa[0];

for (const bici of biciDaCorsa) {
  if (bici.peso < biciPiuLeggera.peso) {
    biciPiuLeggera = bici;
  }
}

console.log(`La bici più leggera è ${biciPiuLeggera.nome} che pesa ${biciPiuLeggera.peso} kg`);