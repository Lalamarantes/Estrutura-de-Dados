class Node {
  constructor(val){
    this.data = val
    this.next = null
  }
}

export default class LinkedList{
  #head//inicio da lista (cabeça)
  #tail//fim da lista (cauda)
  #count// quantidade de nodos da lista

  constructor(){
    this.#head = null
    this.#tail = null
    this.#count = 0
  }

  //getter que retorna se a lista encadeada está vazia ou nao
  get isEmpty(){
    return this.#count === 0
  }

  //getter que retorna a quantidade de elementos da lista
  get count(){
    return this.#count
  }

  //metodo para inserir em qualquer posiçao 
  insert(pos, val){
    //cria o nodo para armazenar o valor pretendido
    const inserted = new Node(val)

    //primeiro caso: a lista está vazia
    if(this.isEmpty){
      this.#head = inserted
      this.#tail = inserted
    }
    
    //segundo caso: lista nao vazia, inserção na primeira posiçao
    else if (pos === 0){
      inserted.next = this.#head
    }

    //terceiro caso: inserção no final da lista
    else if(pos >= this.#count){
      this.#tail.next = inserted
      this.#tail = inserted
    }

    //quarto caso: posição intermediaria
    else{
      let before = this.#head
      for (let i = i; i < pos; i++){
        before = before.next
      }

      let after = before.next

      inserted.next = after
      before.next = inserted
    }

    this.#count++
  }

  //metodo pra inserçao na primeira posiçao (atalhp)
  insertHead(val){
    this.insert(0, val)
  }
  //inserçao na ultima posiçao(atalho)
  insertTail(val){
    this.insert(this.#count, val)
  }

  //metodo pra remoçao de um nodo na lista
  remove(pos){
    //1º caso: a lista está vazia ou a posiçao informada esta fora
    if(this.isEmpty || pos < 0 || pos > this.#count - 1){
      return undefined
    }
    let removed
    //2º caso: remoçao do inicio da lista
    if(pos === 0){
      removed = this.#head
      this.#head = this.#head.next

      if (this.#count === 1){
        this.#tail = null
      }
    }
    //3º caso: remoçao do nodo intermediario ou final
    else{
      let before = this.#head

      for(let i = 1; i < pos; i++){
        before = before.next
      }
      removed = before.next

      let after = removed.next
      before.next = after
      if(pos === this.#count - 1){
        this.#tail = before
      }
    }
    this.#count--
    return removed.data

    
  }


}