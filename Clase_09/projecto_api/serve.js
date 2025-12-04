const fs = require('fs');
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const port = 3000;

app.use(express.static('public'));

const getData = async() => {
    try {
        const data = await fetch('https://jsonplaceholder.typicode.com/todos')
        const resultado = await data.json()
        const tablafilas = resultado.map(item =>
            `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.title}</td>
                    <td>${item.completed ? 'si hay elementos' : 'no hay elementos'}</td>
                </tr>
            `
        ).join(' ');
        const htmlTemplate = fs.readFileSync('./public/tabla.html', 'utf-8').replace('<!--los datos van aqui -->', tablafilas);
        fs.writeFileSync('./public/datosAPI.html', htmlTemplate);
        console.log('Archivo crado con exito');


    } catch (error) {
        console.error('error al crear archivo' + error);
    }
}
getData().then(()=>{
    app.get('/', (req, res) => {
        res.sendFile(__dirname + '/public/datosAPI.html');
    })
});


app.listen(port, () => {
    console.log(`Servidor escuchando http://localhost:${port}`);
});