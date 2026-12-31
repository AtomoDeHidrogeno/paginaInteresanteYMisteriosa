const fs = require('fs');

if (fs.existsSync('.env')) {
  process.loadEnvFile();
}

const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());


let intentos = 0;

// Ruta principal que envía tu HTML
app.get('/', (req, res) => {
    intentos = 0;
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(express.static(path.join(__dirname, 'public')));


app.post('/validar', (req, res) => {

    const { codigo } = req.body;

    const regexProhibido = /\b(six|seven)\b|67/i;

    if(intentos < 5) {
        if (codigo === process.env.CODIGO) {
        return res.json({ valido: true, mensaje: 'Será en enero, febrero o marzo.' });
        } else if(regexProhibido.test(codigo)){
            intentos = intentos + 1;
            return res.json({ valido: false, mensaje: '¡67 no está permitido acá!' });
        }else{
            intentos = intentos + 1;
            return res.json({ valido: false, mensaje: '¡Código incorrecto!' });
        }
    } else {
        return res.json({ valido: false, mensaje: '¡No se puede seguir probando!' });
    }

    
});

// Inicia el servidor
app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});