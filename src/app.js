// Mi app web con Express: sirve la página y una pequeña API de saludos
const express = require('express');
const path = require('path');
const { saludar } = require('./saludo');

const app = express();

// La página bonita está en la carpeta public
app.use(express.static(path.join(__dirname, '..', 'public')));

// La API: /api/saludo?nombre=Nicky devuelve el saludo en JSON
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: saludar(req.query.nombre) });
});

// Una ruta para saber si la app está viva (la usa el healthcheck de Docker)
app.get('/salud', (req, res) => {
  res.json({ estado: 'ok' });
});

module.exports = app;