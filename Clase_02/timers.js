//ejecuta una funcion despues de un tiempo determinado
// setTimeout(() => {
    // console.log("Hola despues de 3 segundos");
// }, 3000);

let contador = 0;
let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const intervalo = setInterval(() => {
    console.log(`Hola cada 2 segundos ${num[contador]}`);
    if (contador === num.length - 1) {
        clearInterval(intervalo);
    }
    contador++;
}, 2000);

setImmediate(() => {
    console.log("Este mensaje se ejecuta inmediatamente despues de que termine el ciclo de las funciones");
});
console.log("Este mensaje se ejecuta antes que el setImmediate sin importar su ubicacion");