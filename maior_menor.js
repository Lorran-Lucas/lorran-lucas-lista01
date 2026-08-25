//Maximo e minimo
let valores = [8, 15, 3, 21, 10];

let maximo = valores[0];
let minimo = valores[0];

for (let i = 1; i < valores.length; i++) {
    if (valores[i] > maximo) {
        maximo = valores[i];
    }

    if (valores[i] < minimo) {
        minimo = valores[i];
    }
}

console.log(`Maximo: ${maximo} \nMinimo: ${minimo}.`);