//1-) Crie um objeto filaAeroporto e insira os passageiros na fila corretamente.
class FilaAeroporto {
    constructor() {
        this.passageiros = [];
    }

    //Adicionar à fila
    checkIn(nome) {
        this.passageiros.push(nome);
    }

    //Remover da fila (embarque)
    embarcar() {
        return this.passageiros.shift();
    }

    //Espiar o próximo
    proximoDaFila() {
        return this.passageiros[0];
    }

    exibirFila() {
        console.log("Fila de Embarque:", this.passageiros.join(" | "));
    }
}

const filaAeroporto = new FilaAeroporto();

// Inserindo passageiros
filaAeroporto.checkIn("Passageiro A");
filaAeroporto.checkIn("Passageiro B");
filaAeroporto.checkIn("Passageiro C");
filaAeroporto.checkIn("Passageiro D");
filaAeroporto.checkIn("Passageiro E");

//2-) Imprima a fila antes do início do embarque.
filaAeroporto.exibirFila();

//3-) O primeiro passageiro foi chamado para o embarque. Remova esse passageiro e mostre o nome dele.
const embarcado1 = filaAeroporto.embarcar();
console.log(`Embarcando agora: ${embarcado1}`);

//4-) Imprima a fila após a remoção.
filaAeroporto.exibirFila();

//5-) Três novos passageiros fizeram check-in:
filaAeroporto.checkIn("Passageiro F");
filaAeroporto.checkIn("Passageiro G");
filaAeroporto.checkIn("Passageiro H");

//6-) Imprima a fila após as alterações.
filaAeroporto.exibirFila();

//7-) Quem é o próximo passageiro a embarcar? Mostre o comando e o nome do passageiro.
console.log(`Próximo a embarcar: ${filaAeroporto.proximoDaFila()}`);

//8-) O próximo foi chamado. Remova e imprima a fila atualizada.
filaAeroporto.embarcar();
filaAeroporto.exibirFila();