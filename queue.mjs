export default class Queue{
  #data //vetor privado

  constructor(){
    this.#data = []
  }

  //método para inserçao na fila
  enqueue(valor){
    this.#data.push(valor)
  }

  //metodo para remoçao da fila
  dequeue(){
    return this.#data.shift()
  }

  //método para consultar o inicio da fila sem remover o elemento
  peek(){
    return this.#data[0]
  }

  //fila vazia
  get isEmpty(){
    return this.#data.length === 0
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