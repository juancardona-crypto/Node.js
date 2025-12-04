// const fs = require("fs");
// const https = require("https");
// const http = require("http");

// const server = http.createServer((req, res) => {
//   if (req.url === "/") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("Bienvenido a mi sitio web seguro");
//     fs.readFile('./data/archivo.txt', 'utf8', (err, data)=>{
//         if (err) {
//             console.log('Error al leer el archivo' + err + '\n');
//         } else {
//             console.log('Contenido del archivo: \n' + data + '\n\n');
//         }
//         https.get('https://jsonplaceholder.typicode.com/todos/5' ,(resp)=>{
//           let jsonData = '';
//           resp.on('data', (chunk)=>{
//             jsonData += chunk;
//           });
//           resp.on('end', () => {
//             res.write('Datos de la solicitud HTTPS: \n' + JSON.stringify(JSON.parse(jsonData), null, 2) + '\n\n');
//             console.log('Datos de la solicitud HTTPS: \n' + JSON.stringify(JSON.parse(jsonData), null, 2) + '\n\n');

//             setTimeout(() => {
//               res.write('Temporizador completado en 2 segundos');
//               console.log('Temporizador completado en 2 segundos');
//               res.end();
//             }, 2000);
//           });
//         }).on('error', (err) => {
//           res.write('Error en la solicitud HTTPS: ' + err + '\n');
//         })

//     });
// } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Página no encontrada");
//   }
// });
// server.listen(3000, () => {
//   console.log(`Servidor escuchando en http://localhost:3000`);
// });
