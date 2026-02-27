# Avaliação de Atletas - DEVStart

## Resumo do Projeto

Este projeto consiste no desenvolvimento de uma aplicação em **JavaScript** capaz de receber o nome e as notas de atletas, calcular a média conforme regras específicas e apresentar os resultados ao usuário.

## Introdução

Em uma competição de ginástica artística, cada atleta é avaliado por **cinco jurados**, responsáveis por critérios distintos:

- Tempo de duração da apresentação
- Originalidade da coreografia
- Postura do atleta
- Dificuldade das acrobacias
- Sincronismo

### Regra de Avaliação

- Cada jurado atribui uma nota de **1 a 10**;
- A média final é calculada **descartando a maior e a menor nota**;
- A média é feita apenas com as **três notas intermediárias**.

O organizador da competição solicitou uma aplicação que automatize esse processo de cálculo.



## Estrutura dos Dados

### Exemplo de entrada:

```js
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88],
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33],
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8],
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5],
  },
];
```

---

##  Funcionalidades da Aplicação

- Receber dados dos atletas
- Ordenar as notas automaticamente
- Calcular média correta
- Exibir resultado formatado
---

## Saída Esperada (Exemplo)

```
Atleta: Cesar Abascal
Notas Obtidas: 10,10,7.88,8.42,9.34
Média Válida: 9,253333
-------------------------------------------
Atleta: Fernando Puntel
Notas Obtidas: 10,10,7,8,9.33
Média Válida: 9.11
-------------------------------------------
Atleta: Daiane Jelinsky
Notas Obtidas: 10,7,8,9.5,9.5
Média Válida: 9
-------------------------------------------
Atleta: Bruno Castro
Notas Obtidas: 10,10,10,9,9.5
Média Válida: 9.83333333333
-------------------------------------------
```

---

## Tecnologias Utilizadas

- JavaScript

## Estrutura do Projeto

```
|__notas-atletas
  |__notas-altetas.js
  |__README.md
```

---

## Objetivo Educacional

Este projeto tem como finalidade:

- Praticar lógica de programação
- Manipulação de arrays e objetos
- Ordenação de dados
- Funções em JavaScript
- Boas práticas de estruturação de código

---

## Projeto Acadêmico

Projeto desenvolvido como **entrega de curso**, com foco em lógica computacional, estruturas de dados e fundamentos de programação em JavaScript.

---

## Autor

Paulo Victor Costa de Melo
<br>Projeto educacional para fins de aprendizagem.

---

##  Status do Projeto

Finalizado
