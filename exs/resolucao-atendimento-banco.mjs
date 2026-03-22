//1-) Crie um objeto filaBanco e insira os clientes na ordem correta.
class FilaAtendimento {
  constructor() {
    this.clientes = [];
  }

  adicionar(cliente) {
    this.clientes.push(cliente);
  }

  atender() {
    return this.clientes.shift();
  }

  proximo() {
    return this.clientes[0];
  }

  exibirFila() {
    console.log("Fila atual:", this.clientes.join(" -> "));
  }
}

const filaBanco = new FilaAtendimento();

// Inserindo os clientes 
filaBanco.adicionar("Cliente 101");
filaBanco.adicionar("Cliente 102");
filaBanco.adicionar("Cliente 103");
filaBanco.adicionar("Cliente 104");
filaBanco.adicionar("Cliente 105");

//2-) Imprima a fila antes do atendimento.
filaBanco.exibirFila()

//3-) O primeiro cliente foi chamado e atendido. Remova esse cliente da fila e imprima o nome dele.
const atendido1 = filaBanco.atender();
console.log(`Atendendo agora: ${atendido1}`);

//4-) Imprima a fila após a remoção.
filaBanco.exibirFila();

//5-) Dois novos clientes pegaram senha:
filaBanco.adicionar("Cliente 106");
filaBanco.adicionar("Cliente 107");

//6-) Imprima a fila após as alterações.
filaBanco.exibirFila();

//7-) Qual é o próximo cliente a ser atendido? Mostre o comando e o número da senha.
console.log("Comando: filaBanco.proximo()");
console.log(`Próxima senha: ${filaBanco.proximo()}`);

//8-) O atendente chamou o próximo cliente. Remova essa pessoa e imprima a fila atualizada.
filaBanco.atender();
filaBanco.exibirFila();