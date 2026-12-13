import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fetchOpenWeatherPayload } from './api/weather.js';

function localWeatherApiPlugin() {
  return {
    name: 'local-weather-api',
    configureServer(server) {
      server.middlewares.use('/api/weather', async (req, res) => {
        const env = loadEnv(server.config.mode, process.cwd(), '');
        const url = new URL(req.url || '/', 'http://localhost');
        const city = url.searchParams.get('city') || '';
        const units = url.searchParams.get('units') || 'metric';

        try {
          const result = await fetchOpenWeatherPayload({
            city,
            units,
            apiKey: env.OPENWEATHER_API_KEY,
          });
          res.statusCode = result.status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(result.body));
        } catch {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local weather proxy failed.' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localWeatherApiPlugin()],
  server: {
    port: 5175,
    open: false,
  },
});
