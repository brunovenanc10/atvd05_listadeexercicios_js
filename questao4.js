let salario = 1000;
let percentual = 0.0015;
let anoAtual = new Date().getFullYear();

for (let ano = 1996; ano <= anoAtual; ano++) {
  salario += salario * percentual;
  percentual *= 2;
}

console.log(`O salário atual é R$ ${salario.toFixed(2)}`);
