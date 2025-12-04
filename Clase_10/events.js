const EventEmitter = require('events');
const emisor = new EventEmitter();

// emisor.on('saludo', (nombre)=>{
//     console.log(`Hola ${nombre}`);
// });
// emisor.emit('saludo', 'Juan');
emisor.on('inicio', ()=>{
    console.log(`El proceso ha iniciado`);
});
emisor.on('fin', ()=>{
    console.log(`El proceso ha terminado`);
});
emisor.on('progreso', (porcentaje)=>{
    console.log(`El proceso está en progreso: ${porcentaje}%`);
});
emisor.once('conectar', () => {
    console.log(`Conexion establecida`)
});
emisor.on('mensaje', (usuario, contenido) => {
    console.log(`[${usuario}]: ${contenido}`)
});

emisor.emit('inicio');
emisor.emit('progreso',10);
emisor.emit('progreso',20);
emisor.emit('progreso',90);
emisor.emit('mensaje','Alice','confirmacion de admin')
emisor.emit('mensaje','Hana','confirmacion de admin')
emisor.emit('conectar');
emisor.emit('fin');
emisor.emit('conectar');
