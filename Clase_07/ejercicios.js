const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

const vuelosValidos = ['AA123', 'MX456', 'IB789', 'LH101', 'BA202'];
const pasajerosValidos = ['P001', 'P002', 'P003', 'P004', 'P005'];
const TARIFA_EXCESO = 8000; 
const FRANQUICIA_GRATUITA = 15; 

let resumenVuelos = {};

app.get('/', (req, res) => {
    res.send(`
    <h1>Sistema de Validación de Equipaje</h1>
    <form action="/validar-equipaje" method="POST">
        <div>
            <label>Código de Vuelo:</label>
            <input type="text" name="codigoVuelo" required>
        </div>
        <div>
            <label>ID del Pasajero:</label>
            <input type="text" name="idPasajero" required>
        </div>
        <div>
            <label>Pesos de Maletas (kg):</label>
            <input type="text" name="pesosMaletas" placeholder="12, 8.5, 17" required>
        </div>
        <button type="submit">Validar Equipaje</button>
    </form>
    `);
});

app.post('/validar-equipaje', (req, res) => {
    const { codigoVuelo, idPasajero, pesosMaletas } = req.body;
    const errores = [];

    if (!vuelosValidos.includes(codigoVuelo.toUpperCase())) {
        errores.push(`Vuelo ${codigoVuelo} no existe`);
    }

    if (!pasajerosValidos.includes(idPasajero.toUpperCase())) {
        errores.push(`Pasajero ${idPasajero} no existe`);
    }

    const pesosArray = pesosMaletas.split(',').map(peso => peso.trim());
    const pesosNumeros = [];

    for (let i = 0; i < pesosArray.length; i++) {
        const peso = parseFloat(pesosArray[i]);
        
        if (isNaN(peso)) {
            errores.push(`Valor "${pesosArray[i]}" no es un número`);
        } else if (peso <= 0) {
            errores.push(`Peso no puede ser negativo o cero: ${peso} kg`);
        } else if (peso > 32) {
            errores.push(`Maleta ${i+1} excede 32 kg: ${peso} kg`);
        } else {
            pesosNumeros.push(peso);
        }
    }

    if (pesosNumeros.length > 5) {
        errores.push(`Máximo 5 maletas. Tienes: ${pesosNumeros.length}`);
    }

    if (errores.length > 0) {
        res.send(`
        <h1>Errores de Validación</h1>
        ${errores.map(error => `<p> ${error}</p>`).join('')}
        <br>
        <form action="/validar-equipaje" method="POST">
            <div>
                <label>Código de Vuelo:</label>
                <input type="text" name="codigoVuelo" value="${codigoVuelo || ''}" required>
            </div>
            <div>
                <label>ID del Pasajero:</label>
                <input type="text" name="idPasajero" value="${idPasajero || ''}" required>
            </div>
            <div>
                <label>Pesos de Maletas (kg):</label>
                <input type="text" name="pesosMaletas" value="${pesosMaletas || ''}" required>
            </div>
            <button type="submit">Corregir y Validar</button>
        </form>
        <a href="/">Nuevo formulario</a>
        `);
        return;
    }
    const totalMaletas = pesosNumeros.length;
    const pesoTotal = pesosNumeros.reduce((sum, peso) => sum + peso, 0);
    const excesoKg = Math.max(0, pesoTotal - FRANQUICIA_GRATUITA);
    const costoExceso = excesoKg * TARIFA_EXCESO;

    const vueloKey = codigoVuelo.toUpperCase();
    
    if (!resumenVuelos[vueloKey]) {
        resumenVuelos[vueloKey] = {
            totalMaletas: 0,
            pesoTotal: 0,
            pasajerosConExceso: 0,
            recaudacionTotal: 0,
            pasajeros: []
        };
    }

    resumenVuelos[vueloKey].pasajeros.push({
        id: idPasajero.toUpperCase(),
        maletas: totalMaletas,
        pesoTotal: pesoTotal,
        excesoKg: excesoKg,
        costoExceso: costoExceso
    });

    resumenVuelos[vueloKey].totalMaletas += totalMaletas;
    resumenVuelos[vueloKey].pesoTotal += pesoTotal;
    if (excesoKg > 0) {
        resumenVuelos[vueloKey].pasajerosConExceso++;
    }
    resumenVuelos[vueloKey].recaudacionTotal += costoExceso;

    res.send(`
    <h1>Validación Exitosa - Vuelo ${vueloKey}</h1>
    
    <h2>Resumen del Pasajero ${idPasajero.toUpperCase()}</h2>
    <table border="1" style="border-collapse: collapse; width: 100%;">
        <tr>
            <th>Pasajero</th>
            <th>Maletas</th>
            <th>Peso Total (kg)</th>
            <th>Exceso (kg)</th>
            <th>Costo Exceso (COP)</th>
        </tr>
        <tr>
            <td>${idPasajero.toUpperCase()}</td>
            <td>${totalMaletas}</td>
            <td>${pesoTotal.toFixed(2)}</td>
            <td>${excesoKg.toFixed(2)}</td>
            <td>${costoExceso.toFixed(2)}</td>
        </tr>
    </table>

    <h2>Detalle de Maletas:</h2>
    <ul>
        ${pesosNumeros.map((peso, index) => `<li>Maleta ${index + 1}: ${peso} kg</li>`).join('')}
    </ul>

    <h2>Totales del Vuelo ${vueloKey}</h2>
    <table border="1" style="border-collapse: collapse; width: 100%;">
        <tr>
            <th>Total Maletas</th>
            <th>Peso Total Vuelo</th>
            <th>Pasajeros con Exceso</th>
            <th>Recaudación Total</th>
        </tr>
        <tr>
            <td>${resumenVuelos[vueloKey].totalMaletas}</td>
            <td>${resumenVuelos[vueloKey].pesoTotal.toFixed(2)} kg</td>
            <td>${resumenVuelos[vueloKey].pasajerosConExceso}</td>
            <td>$${resumenVuelos[vueloKey].recaudacionTotal.toFixed(2)} COP</td>
        </tr>
    </table>

    <h3>Historial de Pasajeros - Vuelo ${vueloKey}</h3>
    <table border="1" style="border-collapse: collapse; width: 100%;">
        <tr>
            <th>Pasajero</th>
            <th>Maletas</th>
            <th>Peso Total</th>
            <th>Exceso</th>
            <th>Costo</th>
        </tr>
        ${resumenVuelos[vueloKey].pasajeros.map(pasajero => `
            <tr>
                <td>${pasajero.id}</td>
                <td>${pasajero.maletas}</td>
                <td>${pasajero.pesoTotal.toFixed(2)} kg</td>
                <td>${pasajero.excesoKg.toFixed(2)} kg</td>
                <td>$${pasajero.costoExceso.toFixed(2)} COP</td>
            </tr>
        `).join('')}
    </table>

    <br>
    <a href="/">Nuevo registro</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});