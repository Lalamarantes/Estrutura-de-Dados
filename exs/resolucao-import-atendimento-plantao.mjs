import {Fila}from "./resolucao-export-atendimento-plantao.mjs"

const atendimento = new Fila();

//Adicionando as pessoas na sequência correta 
atendimento.enqueue("José");
atendimento.enqueue("Sérgio");
atendimento.enqueue("Joaquim");
atendimento.enqueue("Maria");
atendimento.enqueue("João");
atendimento.enqueue("Samuel");
atendimento.enqueue("Vicente");
atendimento.enqueue("Terezinha");
atendimento.enqueue("Firmino");
atendimento.enqueue("Toninho");
atendimento.enqueue("Alexandre");

//Fila atual
atendimento.print();

//Atendimento da primeira pessoa
const pessoaAtendida = atendimento.dequeue();
console.log(`Pessoa atendida: ${pessoaAtendida}`);
console.log("Fila após o primeiro atendimento:");
atendimento.print();

//Mais tres pessoas chegaram
atendimento.enqueue("Rafael");
atendimento.enqueue("Isabela");
atendimento.enqueue("Cauã");

//Fila atualizada
atendimento.print();

//Checar quem é o proximo a ser atendido
console.log(`A próxima pessoa a ser atendida é: ${atendimento.peek()}`);

//Pessoa foi atendida
atendimento.dequeue();

//Fila final
atendimento.print();