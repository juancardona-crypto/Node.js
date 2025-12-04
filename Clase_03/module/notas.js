const prompt = require('prompt-sync')({sigint: true});

const notas = [];
for(let i = 0; i < 5; i++){
    notas[i] = parseFloat(prompt("ingrese una nota: "));
}
const promedio = notas.reduce((a, b) => a + b, 0) / notas.length;
console.log(`El promedio es: ${promedio}`);
if(promedio < 3.0){
    console.log("No aprobaron");
}
else if(promedio === 3.0){
    console.log("Aprobaron");
}
else if(promedio >= 4.0){
    console.log("Aceptable");
}
else if(promedio >= 5.0){
    console.log("Destacado");
}