import Stack from "./Stack.mjs"

const minhaPilha = new Stack();

console.log("Estado inicial:", minhaPilha.print());

minhaPilha.push(5);
minhaPilha.push(9);
console.log("Removeu:", minhaPilha.pop()); 
minhaPilha.push(3);
minhaPilha.push(8);
console.log("Removeu:", minhaPilha.pop()); 
console.log("Removeu:", minhaPilha.pop()); 
minhaPilha.push(6);
minhaPilha.push(); 
minhaPilha.push(2);
console.log("Removeu:", minhaPilha.pop()); 
minhaPilha.push(10);
minhaPilha.push(1);
console.log("Removeu:", minhaPilha.pop()); 
console.log("Removeu:", minhaPilha.pop()); 
minhaPilha.push(15);
console.log("Removeu:", minhaPilha.pop()); 
console.log("Removeu:", minhaPilha.pop()); 


console.log("Estado Final da Pilha:", minhaPilha.print());