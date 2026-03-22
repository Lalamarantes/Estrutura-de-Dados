export class Fila {
    constructor() {
        this.itens = [];
    }

    // Adicionar ao final da fila
    enqueue(elemento) {
        this.itens.push(elemento);
    }

    // Remover o primeiro da fila
    dequeue() {
        return this.itens.shift();
    }

    // Olhar quem é o primeiro
    peek() {
        return this.itens[0];
    }

    // Mostrar a fila inteira
    print() {
        console.log(this.itens.join(" <- "));
    }
}