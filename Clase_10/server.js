const express = require('express');
const fs = require('fs');
const path = require('path');
const ProcesarPedidos = require('./controllers/ProcesarPedidos');

const app = express();
const port = 3000;
app.use(express.json());
app.post('/pedido', (req, res) => {
    const pedido = req.body;
    const procesador = new ProcesarPedidos(pedido);
    procesador.iniciar();

    procesador.on('procesar', () => {
        procesador.procesar();
    });
    
    procesador.on('enviar', () => {
        procesador.enviar();
    });
    procesador.onCompletar(() => {
        const htmlContent = `
       
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

    <body>
        <h1>Resumen de pedidos</h1>
        <pre>${JSON.stringify(pedido, null, 2)}</pre>
    </body>
    </html>
    `;
    fs.writeFile(path.join(__dirname, 'public', 'pedidoCompletado.html'), htmlContent, (err) =>{
        if (err){
            console.error(err);
            res.status(500).send('Error al procesar el pedido');
        } else{
            // res.end(path.join(__dirname, 'public', 'pedidoCompletado.html'));
            console.log('Pedido completado y archivo HTML generado.');
        }
    } )
});
})
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pedidoCompletado.html'));
})

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});