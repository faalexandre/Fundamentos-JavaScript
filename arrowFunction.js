//Arrow Funtions - são functions de uma linha, não possuem o this próprio, o this é herdado do contexto onde a função foi definida.
//Não possuem o objeto arguments, não podem ser usadas como construtoras (não podem ser usadas com new) e não possuem o método prototype.

//Exemplo 1 - Função tradicional
function soma(a, b) {
  return a + b;
}
console.log(soma(12, 3)); // 5

//Exemplo 2 - Arrow Function
const somaArrow = (a, b) => a + b;
console.log(somaArrow(9, 3)); // 5

//Exemplo 3 - Arrow Function com mais de uma linha
const somaArrowMulti = (a, b) => {
  const resultado = a + b;
  return resultado;
};
console.log(somaArrowMulti(2, 9)); // 5

//Exemplo 4 - Arrow Function sem parâmetros
const saudacao = () => "Olá!";
console.log(saudacao()); // Olá!

//Exemplo 5 - Arrow Function com um único parâmetro
const quadrado = (x, y) => x * y;
console.log(quadrado(4, 14)); // 16

//Ou sem parênteses
const quadradoSimples = (x) => x * x;
console.log(quadradoSimples(5)); // 25
