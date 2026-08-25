//Cadastro de produtos
let produto = {
    nome: "Nintendo Switch 2",
    preco: 3500,
    estoque: 18
};

for (let propriedade in produto) {
    console.log(`${propriedade}: ${produto[propriedade]}`);
}