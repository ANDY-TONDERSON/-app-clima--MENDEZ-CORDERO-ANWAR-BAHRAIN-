// netlify/functions/weather.mjs
// GET /api/weather?location=<ciudad>
// Reemplaza a App/proyecto/backend/src/routes/weatherRoutes.js en Netlify.
import {
  getWeather,
  jsonResponse,
  preflight,
  sanitizeCity
} from '../lib/openweather.mjs';

export default async (request) => {
  if (request.method === 'OPTIONS') {
    return preflight(request);
  }

  if (request.method !== 'GET') {
    return jsonResponse(request, { error: 'Método no permitido' }, 405);
  }

  const url = new URL(request.url);
  const location = url.searchParams.get('location') || url.searchParams.get('city');
  const city = sanitizeCity(location);

  if (!city) {
    return jsonResponse(
      request,
      { error: 'Parámetro "location" inválido o vacío' },
      400
    );
  }

  try {
    const data = await getWeather(city);
    return jsonResponse(request, data);
  } catch (err) {
    if (err.code === 'CITY_NOT_FOUND') {
      return jsonResponse(request, { error: 'Ciudad no encontrada' }, 404);
    }
    if (err.code === 'NO_API_KEY') {
      console.error('[weather] falta OPENWEATHER_API_KEY');
      return jsonResponse(
        request,
        { error: 'Servicio de clima no configurado' },
        503
      );
    }
    console.error('[weather] error:', err.message);
    return jsonResponse(
      request,
      { error: 'Error interno en el servicio de clima' },
      502
    );
  }
};
