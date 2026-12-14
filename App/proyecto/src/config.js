// src/config.js
// URL base del backend.
// - En desarrollo local cae en http://localhost:4000 automáticamente.
// - En producción se define al compilar con la variable VITE_API_URL
//   (ver README y .env.example).
//
// Ojo: si VITE_API_URL existe pero está vacía (por ejemplo cuando la variable
// del repo no está definida, GitHub la sustituye por ""), hay que tratarla
// como ausente. Un `??` no alcanza porque "" no es null.
const configured = import.meta.env.VITE_API_URL;
const base =
  configured && configured.trim() ? configured.trim() : "http://localhost:4000";

export const API_URL = base.replace(/\/+$/, "");
