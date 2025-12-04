// // file system (fs) para poder leer y escribir archivos (sync)
const fs = require('fs');
// function leer(){
//     try {
//         const data = fs.readFileSync('archivo.txt', 'utf8');
//         console.log(data);
//     } catch (error) {
//         console.log('Error leyendo el archivo:', error);
//     }
// }
// function escribir(){
//     try {
//         fs.writeFileSync('archivo.txt', 'Hola, mundo');
//         console.log('Archivo escrito exitosamente');
//     } catch (error) {
//         console.log('Error escribiendo el archivo:', error);
//     }
// }
// // escribir();
// // leer();

// function editar(){
//     try {
//         const contenidoAnterior = fs.readFileSync('archivo.txt', 'utf8');
//         fs.writeFileSync('archivoNuevo.txt', contenidoAnterior + '\ncontenido agregado');
//         console.log('Archivo editado exitosamente');
//     } catch (error) {
//         console.log('Error editando el archivo:', error);
//     }
// }
// // editar();
// // leer();

// function borrar(){
//     try {
//         fs.unlinkSync('archivo.txt');
//         console.log('Archivo borrado exitosamente');
//     } catch (error) {
//         console.log('Error borrando el archivo:', error);
//     }
// }
// // escribir();
// // editar();
// // leer();
// // borrar();

// // simular un aplicativo de notas (como una lista de pendientes) con funciones, cajas de secciones y fs





const readline = require('readline');

// Crear interfaz para leer desde la consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function agregar(){
    try {
        fs.appendFileSync('./data/archivo.txt', 'alimentar el gato\nlavar la ropa\ndescongelar el pollo\nentrar la ropa');
        console.log(`se agregaron nuevos deberes`)
    } catch (error) {
        console.log('error al agregar elementos')
    }
}
// agregar();

function leer(){
    try {
        const data = fs.readFileSync('./data/archivo.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log('Error leyendo el archivo:', error);
    }
}
// leer();
function editar(){
    try {
        const nuevoDato = fs.readFileSync('./data/archivo.txt', 'utf8');
        fs.writeFileSync('./data/archivo.txt', nuevoDato + '\nlavar los platos')
        console.log('se edito correctamente')
    } catch (error) {
        console.log('error', error)
        
    }
}

leer();
// 4


function agregarPersonalizado(tarea) {
    try {
        fs.appendFileSync('./data/archivo.txt', tarea + '\n');
        console.log(' Tarea agregada:', tarea);
    } catch (error) {
        console.log(' Error al agregar tarea:', error);
    }
}

function limpiarArchivo() {
    try {
        fs.writeFileSync('./data/archivo.txt', '');
        console.log(' Archivo limpiado correctamente');
    } catch (error) {
        console.log('Error al limpiar archivo:', error);
    }
}

function mostrarMenu() {
    console.log('\nMENU DE OPCIONES:');
    console.log('1. Leer tareas');
    console.log('2. Agregar tareas predefinidas');
    console.log('3. Editar (agregar "lavar los platos")');
    console.log('4. Agregar tarea personalizada');
    console.log('5. Limpiar archivo');
    console.log('6. Salir');
    console.log('');
}

function procesarOpcion(opcion) {
    if (opcion === '1') {
        leer();
    } else if (opcion === '2') {
        agregar();
    } else if (opcion === '3') {
        editar();
    } else if (opcion === '4') {
        rl.question('Escribe la nueva tarea: ', (tarea) => {
            agregarPersonalizado(tarea);
            continuarMenu();
        });
        return;
    } else if (opcion === '5') {
        limpiarArchivo();
    } else if (opcion === '6') {
        console.log(' ¡Hasta luego!');
        rl.close();
        return; 
    } else {
        console.log('Opción no válida. Por favor elige 1-6.');
    }
    
    continuarMenu();
}

function continuarMenu() {
    setTimeout(() => {
        mostrarMenu();
        rl.question('Selecciona una opción (1-6): ', procesarOpcion);
    }, 1000);
}

// Función para iniciar la aplicación
function iniciarApp() {
    console.log('🚀 INICIANDO GESTOR DE TAREAS');
    console.log('─────────────────────────');
    continuarMenu();
}

// Manejar cierre elegante
rl.on('close', () => {
    console.log('\n👋 Programa terminado');
    process.exit(0);
});

// Iniciar la aplicación
iniciarApp();