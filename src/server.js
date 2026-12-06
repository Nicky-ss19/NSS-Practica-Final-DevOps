// Este archivo solo enciende la app en un puerto
const app = require('./app');

// Render y Docker pueden mandar el puerto en la variable PORT; si no, uso el 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Mi app DevOps está corriendo en el puerto ${PORT}`);
});