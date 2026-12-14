// src/config.js
// URL base del backend.
// - En desarrollo local cae en http://localhost:4000 automáticamente.
// - En producción se define al compilar con la variable VITE_API_URL
//   (ver README y .env.example).
export const API_URL = (
  import.meta.env.VITE_API_URL ?? "http://localhost:4000"
).replace(/\/+$/, "");
