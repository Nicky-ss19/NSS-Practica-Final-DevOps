# Mi imagen para la Práctica Final de Electiva 2 (DevOps)

# Parto de Node.js en su versión alpine, que es liviana
FROM node:22-alpine

# La carpeta de trabajo dentro del contenedor
WORKDIR /app

# Primero copio solo los package.json, así Docker reutiliza las dependencias si no cambian
COPY package*.json ./

# Instalo solo lo necesario para correr la app (sin jest ni supertest)
RUN npm ci --omit=dev

# Copio el código de la app y la página
COPY src ./src
COPY public ./public

# La app escucha en el puerto 3000
ENV PORT=3000
EXPOSE 3000

# Docker revisa cada 30 segundos que la app siga viva, usando mi ruta /salud
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://localhost:3000/salud || exit 1

# El comando que enciende la app
CMD ["npm", "start"]