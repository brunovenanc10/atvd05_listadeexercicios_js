let populacaoA = 80000;
let populacaoB = 200000;
let anos;

for (anos = 0; populacaoA < populacaoB; anos++) {
  populacaoA += populacaoA * 0.03;
  populacaoB += populacaoB * 0.015;
}

console.log(`Serão necessários ${anos} anos para a populacão do pais A passar a populacão do país B.`);
 