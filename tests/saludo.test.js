// Mis pruebas unitarias: revisan que la función saludar() y la API funcionen bien
const request = require('supertest');
const { saludar } = require('../src/saludo');
const app = require('../src/app');

describe('Función saludar()', () => {
  test('saluda con el nombre que le paso', () => {
    expect(saludar('Nicky')).toBe('¡Hola, Nicky! Bienvenida a mi app DevOps');
  });

  test('pone la primera letra en mayúscula', () => {
    expect(saludar('nicky')).toBe('¡Hola, Nicky! Bienvenida a mi app DevOps');
  });

  test('le quita los espacios de los lados al nombre', () => {
    expect(saludar('   Nicky   ')).toBe('¡Hola, Nicky! Bienvenida a mi app DevOps');
  });

  test('si no hay nombre, saluda al mundo', () => {
    expect(saludar('')).toBe('¡Hola Mundo!');
    expect(saludar(undefined)).toBe('¡Hola Mundo!');
  });

  test('corta los nombres larguísimos a 30 letras', () => {
    const largo = 'a'.repeat(50);
    expect(saludar(largo)).toBe(`¡Hola, A${'a'.repeat(29)}! Bienvenida a mi app DevOps`);
  });
});

describe('Rutas de la app', () => {
  test('GET /api/saludo devuelve el saludo en JSON', async () => {
    const res = await request(app).get('/api/saludo?nombre=Nicky');
    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toBe('¡Hola, Nicky! Bienvenida a mi app DevOps');
  });

  test('GET /salud dice que la app está viva', async () => {
    const res = await request(app).get('/salud');
    expect(res.statusCode).toBe(200);
    expect(res.body.estado).toBe('ok');
  });

  test('GET / muestra la página con el Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hola');
  });
});