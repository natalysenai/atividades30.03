// function calcularMedia(aluno) {
//   let soma = 0;
//   for (let i = 0; i < aluno.notas.length; i++) {
//     soma += aluno.notas[i];
//   }
//   let media = soma / aluno.notas.length;
//   return media;
// }

// function classificar(media) {
//   if (media >= 7) {
//     return "Aprovado!";
//   } else if (media >= 5) {
//     return "Em recuperação";
//   } else {
//     return "Reprovado";
//   }
// }
// export { classificar, calcularMedia };

//1
// function mostrarTabuada(numero) {
//   for (let i = 0; i <= 10; i++) {
//     console.log(numero + "x" + i + "=" + (numero * i))
//   }
// }
// export { mostrarTabuada };

//2
// export let numero = [100, 150, 90, 200];
// export function verificar(numeros) {
//   let maior = numero[0];
//   let menor = numero[0];
//   for (let i = 0; i < numeros.length; i++) {
//     if (numeros[i] > maior) {
//       maior = numeros[i];
//     }
//     if (numeros[i] < menor) {
//       menor = numeros[i];
//     }
//   }
//   console.log("O seu maior número é: " + maior);
//   console.log("O seu menor número é: " + menor);
// }

//3
// function numerosPares(lista){
//   for (let i = 0; i < lista.length; i++){
//     if (lista [i] % 2 == 0){
//       console.log("Os números pares são: " + lista[i])
//     }
//   }
// }
// export { numerosPares };