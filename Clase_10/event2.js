const EventEmitter = require('events')

class Descarga extends EventEmitter{
    iniciar(){
        console.log('Iniciando descarga...');
        this.emit('inicio');
    }
    progreso(porcentaje){
        console.log('Descarga:', porcentaje, '%');
        this.emit('progreso', porcentaje);
    }
    finalizar(){
        console.log('Descarga finalizada');
        this.emit('fin');
    }
}
const descarga = new Descarga();

descarga.on('inicio', ()=>{
    console.log('La descarga ha comenzado');
});
descarga.on('progreso', (porcentaje)=>{
    console.log(`La descarga está en progreso: ${porcentaje}%`);
});
descarga.on('fin', ()=>{
    console.log('La descarga ha terminado');
});

descarga.iniciar();
descarga.progreso(30);
descarga.progreso(40);
descarga.finalizar();