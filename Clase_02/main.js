import express from "express";

// const personas = [];

//  function agregar(nombre, edad) {
//    const id = personas.length + 1;
//    personas.push({ id, nombre, edad });
// }
// agregar('Juan', 30);
// agregar('Ana', 25);
// agregar('Luis', 40);

// personas[2].nombre = 'Pedro';
// personas[0].edad = 35;

// console.table(personas);

const mostrarInformacion = (usuario, edad) =>
  `El nombre del usuario es ${usuario} y su edad es ${edad}`;

console.log(mostrarInformacion("Carlos", 28));
console.log(mostrarInformacion("María", 22));
console.log(mostrarInformacion("Sofía", 31));
