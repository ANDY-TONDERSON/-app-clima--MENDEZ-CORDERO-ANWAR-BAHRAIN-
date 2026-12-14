// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const weatherRoutes = require('./routes/weatherRoutes');
const searchRoutes = require('./routes/searchRoutes'); // 👈 NUEVO
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Origenes autorizados a llamar la API desde el navegador.
// Por defecto: el sitio de GitHub Pages y los puertos de desarrollo de Vite.
// Se pueden ampliar con la variable ALLOWED_ORIGINS (lista separada por comas).
const DEFAULT_ORIGINS = [
  'https://andy-tonderson.github.io',
  'http://localhost:5173',
  'http://localhost:4173'
];

const fromEnv = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: fromEnv.length > 0 ? fromEnv : DEFAULT_ORIGINS
  })
);
app.use(express.json());

// Rutas
app.use('/api/weather', weatherRoutes);
app.use('/api/search', searchRoutes); // 👈 NUEVO

// Health check: lo usa el ping programado para mantener el servicio despierto
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Manejo de errores
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
