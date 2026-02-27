let atletas = [
    {
        nome: "Cesar Abascal",
        notas: [10, 9.34, 8.42, 10, 7.88]
    },
    {
        nome: "Fernando Puntel",
        notas: [8, 10, 10, 7, 9.33]
    },
    {
        nome: "Daiane Jelinsky",
        notas: [7, 10, 9.5, 9.5, 8]
    },
    {
        nome: "Bruno Castro",
        notas: [10, 10, 10, 9, 9.5]
    }
];



function mediaAtletas(objAtletas) {

    for (let i = 0; i < objAtletas.length; i++) {
        let atletasNomes = objAtletas[i].nome;
        let atletasNotas = objAtletas[i].notas.sort();

        let mediaNotas = atletasNotas.reduce((soma, nota) => {
            return soma + nota;
        }, 0) / atletasNotas.length;

        console.log(`Atleta: ${atletasNomes}`);
        console.log(`Notas obtidas: ${atletasNotas}`);
        console.log(`Média válida:  ${mediaNotas}`)
        console.log('-------------------------------------------');
    }
}

mediaAtletas(atletas);