// console.log("primero");
// setTimeout(() => {
//     console.log("segundo");
// }, 3000);
// console.log("tercero");

const http = require("http");

const server = http.createServer((req, res) => {
    if(req.url === "/"){
        res.write("Bienvenido a mi sitio web");
        return res.end();
    }
    if(req.url === "/otros"){
        res.write("Bienvenido a mi otro sitio web");
        return res.end();
    }
    if(req.url === "/ciclo"){
        res.write("mire la consola y cuanto tarda ?");
        for(let i = 0; i < 10000; i++){
            console.log(Math.random() * i);
        }
        return res.end();
    }
    if(req.url === "/actividad"){
        res.write("Iniciando actividad, mire la consola");
        for(let i = 0; i < 1; i++){
            const a = Math.floor(Math.random() * 100);
            const b = Math.floor(Math.random() * 100);
            console.log(`Operaciones entre ${a} y ${b}:`);
            console.log(`Suma: ${a + b}`);
            console.log(`Resta: ${a - b}`);
            console.log(`Multiplicación: ${a * b}`);
            console.log(`Raíz cuadrada de ${a}: ${Math.sqrt(a)}`);
            console.log(`Mayor: ${Math.max(a, b)}`);
        }
        return res.end();
    }
    res.statusCode = 404;
    res.end("Pagina no encontrada");
});
server.listen(3000, () => {
    console.log("Servidor escuchando en el puerto 3000");
});