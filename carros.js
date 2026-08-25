//Registro de veiculos
let carros = [
    { marca: "Ford", modelo: "Fiesta", ano: 2015 },
    { marca: "Peugeot", modelo: "207", ano: 2009 },
    { marca: "Honda", modelo: "Civic", ano: 1998 },
    { marca: "BMW", modelo: "320i", ano: 2026 }
];

for (let i = 0; i < carros.length; i++) {
    if (carros[i].ano > 2015) {
        console.log(carros[i]);
    }
}