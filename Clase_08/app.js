const express = require('express');
const app = express();
const port = 3000;
let datosRecibidos = [];

app.use(express.urlencoded({extended: true}))

app.get('/', (req, res)=>{
    res.sendFile(__dirname + '/formulario.html');
});

app.post('/submit', (req, res)=>{    
    datosRecibidos.push(req.body)
    console.log(datosRecibidos)
    res.redirect('/mostrar')
});
app.get('/mostrar', (req, res)=>{
    res.send('Datos recibidos: ' + JSON.stringify(datosRecibidos));
});

app.listen(port, ()=>{
    console.log(`servidor corriendo en http://localhost:${port}`);
});
