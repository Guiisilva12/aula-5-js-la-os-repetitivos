//laços de repetição


console.log("Hello World");
console.log("Hello World");
console.log("Hello World");
console.log("Hello World");
console.log("Hello World");

console.clear();

/* LAÇOS DE REPETIÇÃO - FOR 

ESTRUTURA DO FOR

for(inicio; condição; incremento)
    o que irá repetir
*/

// escrever "olá" 5 vezes

for(let inicio = 1; inicio <= 10; inicio = inicio+1){
    console.log("Olá")
};

//mostrando números
//conte até 10

for(let numero = 1; numero <= 10; numero = numero+1){
    console.log(numero)
};

console.log("terminou");

console.clear()

for(let variavel = 2; variavel <= 20; variavel = variavel+2){
    console.log(variavel)
};

console.clear()

for(let cronometro = 60; cronometro >= 0; cronometro = cronometro-1){
    console.log(`A bomba vai explodir em ${cronometro}`)
}

//WHILE = ENQUANTO

/*

executa o bloco de codigo, enquanto a condição for verdadeira

*/
let contador = 1
while(contador <= 5){
    console.log("Tudo bem?")
    contador = contador +1
}
console.log("paraaaaaaaaa");

console.clear()

let contagem = 1 
while(contagem <=10){
    console.log(contagem)
    contagem = contagem +1
}

console.clear()

//calculadora

let inicioCalculadora = 1
let numero5 = 5
while(inicioCalculadora <= 10){
    let resultado = numero5 * inicioCalculadora
    console.log(`O resultado de ${numero5} x ${inicioCalculadora} = ${resultado}`)
    inicioCalculadora = inicioCalculadora +1
}