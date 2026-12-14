# App del Clima - TECNM Cancún

Este proyecto es una aplicación web desarrollada en **React con JavaScript (JSX) y Vite**,
diseñada para mostrar información meteorológica de distintas ciudades.
La interfaz permite buscar una ubicación, visualizar su clima actual y
observar un pronóstico horario con íconos descriptivos.

El clima se obtiene de la API de **OpenWeatherMap** a través de un backend propio en
**Node.js + Express**, que guarda las respuestas en una caché **SQLite** para no repetir
llamadas a la API.

**Demo en vivo:** https://andy-tonderson.github.io/weather-app-tecnm/


## Funcionalidades

La aplicación muestra:

- Temperatura actual.
- Estado del clima (soleado, nublado, lluvia, etc.).
- Hora y fecha local.
- Búsqueda inteligente de ciudades y países.
- Pronóstico de 24 horas con íconos visuales.

Además, está preparada para futuras ampliaciones, como pronósticos extendidos, modo oscuro y almacenamiento de ubicaciones favoritas.


## Estructura del proyecto

```
App/proyecto/
├── src/            # Frontend React (componentes, estilos, config.js)
├── public/
├── backend/        # API Express + caché SQLite
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   ├── schema.sql
│   └── .env.example
├── index.html
└── vite.config.js
```


## Requisitos

Para ejecutar correctamente este proyecto en tu computadora, necesitarás tener instalado:

- **Node.js** versión 18 o superior.
- **npm** (incluido al instalar Node).
- Un editor de código como **Visual Studio Code**.
- **Git** para clonar el repositorio.


## Instalación

A continuación, se detallan los pasos necesarios para instalar y ejecutar la aplicación en Windows.
(Si usas Linux o macOS, los comandos son equivalentes).

1. Abre el Explorador de Archivos y haz clic derecho sobre el lugar donde quieres clonar el proyecto y selecciona:
- **Abrir en Terminal**, o
- **Abrir en PowerShell**, o
- **Abrir en Símbolo del sistema (CMD)**.
Si no aparece, mantén presionada la tecla **Shift** mientras haces clic derecho.

2. Escribe los siguientes comandos:

```bash
# Clonar el repositorio
git clone https://github.com/ANDY-TONDERSON/weather-app-tecnm.git

# Entrar a la carpeta del frontend
cd weather-app-tecnm/App/proyecto

# Instalar dependencias del frontend
npm install

# Ejecutar el servidor de desarrollo
npm run dev
```

3. En otra terminal, levanta el backend:

```bash
cd weather-app-tecnm/App/proyecto/backend

# Instalar dependencias del backend
npm install

# Crear tu archivo de variables de entorno (ver sección siguiente)
cp .env.example .env

# Arrancar la API (por defecto en http://localhost:4000)
npm start
```


## Variables de entorno

El backend necesita una API key de [OpenWeatherMap](https://openweathermap.org/api)
(configuración gratuita). Las credenciales **no** se suben al repositorio:

1. Copia el archivo de ejemplo: `cp backend/.env.example backend/.env`
2. Abre `backend/.env` y coloca tu propia key en `OPENWEATHER_API_KEY`.

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `OPENWEATHER_API_KEY` | API key de OpenWeatherMap | *(obligatoria)* |
| `PORT` | Puerto del servidor Express | `4000` |
| `CACHE_TTL_MINUTES` | Minutos que dura la caché del clima | `10` |
| `ALLOWED_ORIGINS` | Orígenes autorizados a llamar la API (separados por comas) | Pages + `localhost:5173`/`4173` |

> **Nota de seguridad:** este repositorio tuvo una API key real dentro de un archivo
> `.env` versionado. Fue eliminada del árbol de trabajo, se reescribió el historial
> para sacarla de todos los commits y `.env` quedó en `.gitignore`. Aun así, la key
> debe considerarse **comprometida y revocada** desde el panel de OpenWeatherMap.

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/weather?location=<ciudad>` | Clima actual, tarjetas y pronóstico de 24 h |
| `GET` | `/api/search?query=<texto>` | Búsqueda de ciudades (geocoding) |
| `GET` | `/health` | Health check (lo usa el ping de mantenimiento) |


## Despliegue

El proyecto se publica en dos piezas, porque GitHub Pages solo sirve archivos estáticos
y no puede ejecutar Express:

| Pieza | Plataforma | URL |
|---|---|---|
| Frontend (React) | GitHub Pages | https://andy-tonderson.github.io/weather-app-tecnm/ |
| API (OpenWeather) | Netlify Functions | _(URL del proyecto de Netlify)_ |

### Frontend en GitHub Pages

Se despliega solo con `.github/workflows/deploy-pages.yml` en cada push a `main`.
Vite compila con `base: '/weather-app-tecnm/'` para que los assets resuelvan bajo el
subdirectorio del repo.

### API en Netlify Functions

El backend Express no puede correr en GitHub Pages, así que la API vive en
Netlify Functions: `netlify/functions/weather.mjs` y `search.mjs`, con la lógica
de `App/proyecto/backend/src/services/openWeatherService.js` portada sin SQLite
(las funciones serverless no tienen disco persistente).

`netlify.toml` expone `/api/weather` y `/api/search` como rutas públicas, y el
sitio se limita a la API (el frontend sigue en Pages).

Variable de entorno necesaria en Netlify (Project configuration → Environment
variables): `OPENWEATHER_API_KEY`.

### Alternativa: Backend en Render

`render.yaml` sigue en el repo por si prefieres un servidor Express normal. En
ese caso define también `RENDER_API_URL` y reactiva el `schedule` de
`.github/workflows/keep-alive.yml` para que el plan free no se duerma.

El plan free duerme el servicio tras 15 minutos sin tráfico. El workflow
`.github/workflows/keep-alive.yml` le hace un ping cada 10 minutos para mantenerlo
despierto, así el link del portafolio carga rápido.

### Variables configurables en GitHub

Settings → Secrets and variables → Actions → **Variables**:

| Variable | Uso |
|---|---|
| `VITE_API_URL` | URL del backend, se inyecta al compilar el frontend |
| `RENDER_API_URL` | URL del backend, la usa el ping de `keep-alive.yml` |
