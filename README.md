# NSS-Practica-Final-DevOps
Práctica Final - App Node.js con prueba unitaria, Docker, GitHub Actions y Render - Electiva 2 (DevOps) - ITLA
# Práctica Final DevOps | Nicky

Mi app "Hola Mundo" con todo el camino DevOps armado: código, prueba, Docker y despliegue automático.

**App en producción:** https://nss-practica-final-devops-latest.onrender.com
**Imagen en Docker Hub:** https://hub.docker.com/r/nickyss19/nss-practica-final-devops

> Render (plan gratis) duerme la app cuando nadie la usa, así que la primera vez puede tardar unos 50 segundos en abrir.

## Qué hace la app

- Muestra un "¡Hola Mundo!" con un cohete animado.
- Tiene un formulario donde escribes tu nombre y te saluda (usa la ruta `/api/saludo`).
- Explica con iconos animados el viaje que hace cada cambio: push, dependencias, prueba, Docker Hub y Render.
- Tiene la ruta `/salud`, que Docker usa para saber si la app está viva.

## Con qué la hice

- **Node.js + Express** para el servidor
- **Jest + Supertest** para las pruebas
- **Docker** (imagen `node:22-alpine`)
- **GitHub Actions** para el CI/CD
- **Docker Hub** para guardar la imagen
- **Render** para tenerla en producción

## Estructura

```
src/saludo.js        función saludar() (la que se prueba)
src/app.js           rutas de Express
src/server.js        arranca el servidor en el puerto 3000
public/index.html    la página
tests/saludo.test.js las pruebas
Dockerfile           cómo se construye la imagen
.github/workflows/ci-cd.yml   el pipeline
```

## Las pruebas

Son 8 en total:

- 5 prueban la función `saludar()`: que salude con el nombre, que ponga la primera letra en mayúscula, que quite espacios, que diga "¡Hola Mundo!" si no hay nombre y que corte los nombres muy largos a 30 letras.
- 3 prueban las rutas `/api/saludo`, `/salud` y la página principal.

```bash
npm install
npm test
```

## Correrla en mi máquina

Con Node:

```bash
npm start
```

Con Docker:

```bash
docker build -t nss-practica-final .
docker run -d -p 3000:3000 nss-practica-final
```

Y se abre en http://localhost:3000

## El pipeline (CI/CD)

Cada vez que hago push a `main` se corren tres trabajos, uno detrás del otro. Si uno falla, los siguientes no se ejecutan:

1. **pruebas**: instala las dependencias con `npm ci` y corre `npm test`.
2. **docker**: construye la imagen y la sube a Docker Hub con dos etiquetas, `latest` y el código del commit.
3. **desplegar**: llama al Deploy Hook de Render para que baje la imagen nueva y la ponga en producción.

Las credenciales no están en el código; están guardadas como secretos del repo (`DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` y `RENDER_DEPLOY_HOOK`).

---
Nicole Alejandra Santana Sánchez · 2025-1213 · Electiva 2 (DevOps) · ITLA
