let quantidade = parseInt(prompt("Digite a quantidade de números:"));
let numeros = [];
let soma = 0;

for (let i = 0; i < quantidade; i++) {
  let num = parseFloat(prompt(`Digite o ${i+1}º número:`));
  numeros.push(num);
  soma += num;
}

let menor = Math.min(...numeros);
let maior = Math.max(...numeros);

console.log(`Menor valor: ${menor}`);
console.log(`Maior valor: ${maior}`);
console.log(`Soma dos valores: ${soma}`);
