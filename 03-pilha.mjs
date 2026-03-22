import Stack from "./stack.mjs";

let frase = "Socorram-me, subi no onibus em Marrocos";

let pilha = new Stack();

for (let i = 0; i < frase.length; i++) {
  pilha.push(frase.charAt(i)); //faz um push de cada caractere
}
console.log(pilha.print());

let reverso = ""

while(!pilha.isEmpty){
  reverso += pilha.pop()
}
console.log({reverso})