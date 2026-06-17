require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Ruta de prueba para la materia
app.get('/api/prepa', (req, res) => {
  res.json({ mensaje: 'Backend conectado correctamente para la materia prepa' });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});