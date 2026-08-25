//Ordenador de numeros
let numeros = [8, 3, 15];

function ordemCrescente(v) {
    return v.sort((a, b) => a - b);
}

console.log(ordemCrescente(numeros));