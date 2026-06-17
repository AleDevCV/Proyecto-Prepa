FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
# Instalamos nodemon globalmente en el contenedor
RUN npm install -g nodemon
COPY . .
EXPOSE 3001
# Usamos nodemon con la bandera -L (Legacy Watch / Polling)
CMD ["nodemon", "-L", "index.js"]