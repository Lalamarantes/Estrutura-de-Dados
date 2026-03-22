import Stack from "./Stack.mjs"

// Criando as três pilhas/torres
const torreA = new Stack();
const torreB = new Stack();
const torreC = new Stack();

// 4. Começando o jogo com os 4 discos na Torre B [1, 2, 3, 4]
torreB.push(4);
torreB.push(3);
torreB.push(2);
torreB.push(1);

// Exibindo antes
console.log("Torre A:", torreA.print());
console.log("Torre B:", torreB.print());
console.log("Torre C:", torreC.print());

//usar a Torre C como auxiliar para levar tudo para a A

//Mover Anel 4 da B para C
torreC.push(torreB.pop()); 
//Organizando para mover os menores
torreA.push(torreB.pop()); // Anel 3 vai para A
torreA.push(torreC.pop()); // Anel 4 vai para A (sobre o 3)
//Anel 2 vai para C
torreC.push(torreB.pop());
//Tirando os menores da frente do Anel 1
torreB.push(torreA.pop()); // Anel 4 volta para B
torreC.push(torreA.pop()); // Anel 3 vai para C (sobre o 2)
//Anel 4 vai para C (sobre o 3)
torreC.push(torreB.pop());
//move a base (Anel 1) para o destino final A
torreA.push(torreB.pop());

//levar os discos que estão na C para cima do Anel 1 na A
//Anel 4 vai para A
torreA.push(torreC.pop());
//Organizando
torreB.push(torreC.pop()); // Anel 3 vai para B
torreB.push(torreA.pop()); // Anel 4 volta para B (sobre o 3)
//Anel 2 vai para A
torreA.push(torreC.pop());
//Fim
torreC.push(torreB.pop()); // Anel 4 vai para C
torreA.push(torreB.pop()); // Anel 3 vai para A (sobre o 2)
//Anel 4 vai para A (sobre o 3)
torreA.push(torreC.pop());

//Estado final
console.log("Torre A:", torreA.print());
console.log("Torre B:", torreB.print());
console.log("Torre C:", torreC.print());