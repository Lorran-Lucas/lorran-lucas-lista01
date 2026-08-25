//Calculo de média
let numeros = [10, 8, 6, 9, 7];

function Media(valores) {
    let soma = 0;

    for (let i = 0; i < valores.length; i++) {
        soma += valores[i];
    }

    let media = soma / valores.length;

    return `Resultado da média: ${media}.`;
}

console.log(Media(numeros));