//Calculo de IMC
let peso = 65;
let altura = 1.81;

function calculoIMC(peso, altura) {
    let imc = peso / (altura * altura);

    if (imc >= 18.5 && imc <= 24.9) {
        return `IMC:${imc.toFixed(2)} - Você está com o IMC ideal.`;
    } else {
        return `IMC:${imc.toFixed(2)} - Você precisa se cuidar.`;
    }
}

console.log(calculoIMC(peso, altura));