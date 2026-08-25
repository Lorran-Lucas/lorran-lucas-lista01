// Vota
let idade = 21; 
let nome = "Lorran";


function verificarIdade(nome, idade) {
    if (idade >= 18) {
        console.log(`${nome}, você já pode votar`);
    } else {
        console.log(`${nome}, você não tem idade suficiente para votar.`);
    }
}

verificarIdade(nome, idade);