export default class Deque {
  #data

  constructor(){
    this.#data = []
  }

  //método para inserção no inicio da estrutura
  insertFront(valor){
    this.#data.unshift(valor)
  }

  //método para inserção no final da estrutura
  insertBack(valor){
    this.#data.push(valor)
  }

  //método de remoção do inicio da estrutura
  removeFront(){
    return this.#data.shift()
  }

  //método de remoçao do final da estrutura
  removeBack(){
    return this.#data.pop()
  }

  //consultar o inicio
  peekFront(){
    return this.#data[0]
  }

  //consultar o fim
  peekBack(){
    return this.#data[this.#data.length - 1]
  }

  get isEmpty(){
    return this.#data.length === 0 ? "Sim, está vazio" : "Não"
  }

  //metodo print/visualizaçao
  print(){
    let output = "[ "

    for(let i = 0; i < this.#data.length; i++) {
      if(output !== "[ ") {
        output += ", "
      }
      output += `(${i+1}º): ${this.#data[i]}`
    }
    return output + " ]"
  }
}