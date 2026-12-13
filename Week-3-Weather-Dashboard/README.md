# Week 3 — Weather Dashboard (SkyPulse)

A responsive, real-time weather dashboard built with React, Vite, and a secure Vercel Serverless Function proxy for **Week 3** of the **Datheon Full Stack Web Development Internship**.

---

## Features

- **City Search & Quick Shortcuts:** Search any city worldwide with recent-search persistence in `localStorage` and quick-pick city chips.
- **Current Atmospheric Overview:** Live temperature, feels-like temperature, high/low range, condition description, and adaptive SVG weather icons.
- **Weather Details Grid:** Humidity, wind speed, atmospheric pressure (`hPa`), and temperature range.
- **5-Day Forecast:** Daily high/low temperatures, conditions, humidity, and wind speed outlook.
- **Dynamic Weather Backgrounds:** Background theme adapts dynamically to current conditions (clear, clouds, rain, thunderstorm, snow, mist).
- **°C / °F Unit Toggle & Resilient Error Handling:** Handles invalid city names (`404`), network errors, and loading skeletons while keeping the dashboard usable.

---

## API & Security Architecture

API request logic lives strictly outside UI components in [`src/services/weatherService.js`](./src/services/weatherService.js) and [`api/weather.js`](./api/weather.js):

1. **Serverless Proxy (`/api/weather`):** On Vercel (and locally via Vite dev middleware in `vite.config.js`), `/api/weather` reads `OPENWEATHER_API_KEY` from server environment variables and queries OpenWeatherMap. **The API key is never prefixed with `VITE_` and is never exposed in browser bundles.**
2. **Automatic Keyless Live Fallback (Open-Meteo):** If `OPENWEATHER_API_KEY` is not yet configured, `Auto` mode seamlessly uses the live [Open-Meteo REST API](https://open-meteo.com/) so real weather data works out of the box. You can also switch between providers in the header dropdown.

---

## Environment Variables

Copy `.env.example` to `.env` inside `Week-3-Weather-Dashboard/`:

```bash
cp .env.example .env
```

```env
OPENWEATHER_API_KEY=your_openweathermap_api_key_here
```

> Never commit `.env` files or real API keys to Git.

---

## Getting Started

```bash
cd Week-3-Weather-Dashboard
npm install
npm run dev
```

The development server runs at `http://localhost:5175`.

### Production Build

```bash
npm run build
npm run preview
```

---

## Deployment on Vercel

1. Import the `Datheon_Full_Stack_Web_Development_Internship` repository in Vercel.
2. Set **Root Directory** to `Week-3-Weather-Dashboard`.
3. Configure build settings:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Under **Environment Variables** in the Week 3 Vercel project settings, add:
   - `OPENWEATHER_API_KEY` = `<your OpenWeatherMap API key>`
5. Deploy.
