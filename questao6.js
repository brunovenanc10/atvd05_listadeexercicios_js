function calcInvestimento() {
    let C = parseFloat(prompt("Digite o capital inicial (R$):"));
    let i = parseFloat(prompt("Digite a taxa de juros mensal (%):")) / 100;
    let t = parseInt(prompt("Digite o tempo do investimento (em meses):"));
  
    let M = C * Math.pow(1 + i, t);
  
    console.log(`O montante após ${t} meses será: R$ ${M.toFixed(2)}`);
  }
  
  calcularInvestimento();
  