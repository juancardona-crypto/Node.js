const os = require('os');

// Information sobre el sistema operativo
console.table({
    Arquitectura: os.arch(),
    version: os.version(),
    memoria_total: `${os.totalmem() / (1024 ** 3)} GB`,

    
});
