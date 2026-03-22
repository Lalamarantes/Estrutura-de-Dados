import Queue from "./queue.mjs";

let fila = new Queue()
console.log(fila.print())
console.log(fila.isEmpty)

//inserçoes na fila
fila.enqueue("Lando")
fila.enqueue("Oscar")
fila.enqueue("Max")
fila.enqueue("Carlos")
console.log(fila.print())

//quem será atendido
let proximo = fila.peek()
console.log({proximo})

//remoçao da fila
let atendido = fila.dequeue()
console.log({atendido})
console.log(fila.print())

