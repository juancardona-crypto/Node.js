// //Ejemplo de server
// const http = require("http");

// const server = http.createServer((req, res) => {
//     if(req.url === "/"){
//         res.write("Bienvenido a mi sitio web");
//         return res.end();
//     }
//     if(req.url === "/otros"){
//         res.write("Bienvenido a mi otro sitio web");
//         return res.end();
//     }
//     if(req.url === "/ciclo"){
//         res.write("mire la consola y cuanto tarda ?");
//         for(let i = 0; i < 10000; i++){
//             console.log(Math.random() * i);
//         }
//         return res.end();
//     }
//     if(req.url === "/actividad"){
//         res.write("Iniciando actividad, mire la consola");
//         for(let i = 0; i < 1; i++){
//             const a = Math.floor(Math.random() * 100);
//             const b = Math.floor(Math.random() * 100);
//             console.log(`Operaciones entre ${a} y ${b}:`);
//             console.log(`Suma: ${a + b}`);
//             console.log(`Resta: ${a - b}`);
//             console.log(`Multiplicación: ${a * b}`);
//             console.log(`Raíz cuadrada de ${a}: ${Math.sqrt(a)}`);
//             console.log(`Mayor: ${Math.max(a, b)}`);
//         }
//         return res.end();
//     }
//     res.statusCode = 404;
//     res.end("Pagina no encontrada");
// });
// server.listen(3000, () => {
//     console.log("Servidor escuchando en el puerto 3000");
// });

// Instalación: npm install express

// const express = require('express');
// const app = express();
// const PORT = 3000;

// // Middleware básico
// app.use(express.json()); // para parsear JSON
// app.use(express.urlencoded({ extended: true })); // para parsear form data

// // Servir archivos estáticos
// app.use(express.static('public'));

// // Definición de rutas básicas
// app.get('/', (req, res) => {
//   res.send('¡Hola Mundo con Express!');
// });

// app.get('/about', (req, res) => {
//   res.send('Página About');
// });

// // Rutas con parámetros
// app.get('/user/:id', (req, res) => {
//   res.send(`Usuario ID: ${req.params.id}`);
// });

// // Iniciar servidor
// app.listen(PORT, () => {
//   console.log(`Servidor Express ejecutándose en http://localhost:${PORT}`);
// });

// // Manejo de errores
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Algo salió mal!');
// });

// // Ruta 404
// app.use((req, res) => {
//   res.status(404).send('Página no encontrada');
// });

// const express = require('express');
// const app = express();
// const PORT = 3000;

// // Operaciones básicas en una sola función
// app.get('/:operacion', (req, res) => {
//   const { operacion } = req.params;
//   const a = parseFloat(req.query.a);
//   const b = parseFloat(req.query.b);
  
//   let resultado;
  
//   if (operacion === 'suma') resultado = a + b;
//   else if (operacion === 'resta') resultado = a - b;
//   else if (operacion === 'multiplicar') resultado = a * b;
//   else if (operacion === 'dividir') resultado = b !== 0 ? a / b : 'Error';
//   else return res.status(400).json({ error: 'Operación no válida' });
  
//   res.json({ operacion, a, b, resultado });
// });

// app.listen(PORT, () => {
//   console.log(`Servidor simple en: http://localhost:${PORT}`);
// });

