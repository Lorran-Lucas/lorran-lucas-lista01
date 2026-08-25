//Registro de notas
let turmas = [
    {
        nomeProfessor: "Murilo",
        alunos: [
            { nome: "Lorran", nota: 8 },
            { nome: "Isabelly", nota: 7 },
            { nome: "Italo", nota: 9 }
        ]
    },
    {
        nomeProfessor: "Luizão",
        alunos: [
            { nome: "Renan", nota: 6 },
            { nome: "Vinicius", nota: 5 },
            { nome: "Gabriel", nota: 10 }
        ]
    }
];

function organizarAlunos() {
    for (let i = 0; i < turmas.length; i++) {
        turmas[i].alunos.sort((a, b) => a.nota - b.nota);
    }
}

function Notas() {
    for (let i = 0; i < turmas.length; i++) {
        console.log('Turma: ',i+1)
        for (let j = 0; j < turmas[i].alunos.length; j++) {
            let aluno = turmas[i].alunos[j];

            if (aluno.nota >= 7) {
                console.log(`Parabéns ${aluno.nome}, você foi aprovado com a nota ${aluno.nota}\n`);
            } else {
                console.log(`Não foi dessa vez ${aluno.nome}, você reprovou com a nota ${aluno.nota}\n`);
            }
        }
    }
}

organizarAlunos();
Notas();
