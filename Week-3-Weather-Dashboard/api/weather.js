/**
 * Vercel Serverless Function: /api/weather
 * Keeps OPENWEATHER_API_KEY strictly on the server so secrets are never
 * bundled into browser assets. Also imported by Vite dev middleware locally.
 */

function mapConditionKey(weatherMain = '', weatherId = 800) {
  const main = weatherMain.toLowerCase();
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
  if ((weatherId >= 300 && weatherId < 600) || main.includes('rain') || main.includes('drizzle')) {
    return 'rain';
  }
  if ((weatherId >= 600 && weatherId < 700) || main.includes('snow')) return 'snow';
  if (weatherId >= 700 && weatherId < 800) return 'mist';
  if (weatherId === 800 || main === 'clear') return 'clear';
  return 'clouds';
}

function summarizeFiveDayForecast(list = []) {
  const days = new Map();

  for (const entry of list) {
    if (!entry?.dt_txt) continue;
    const dateKey = entry.dt_txt.split(' ')[0];
    const hour = Number(entry.dt_txt.split(' ')[1]?.split(':')[0] ?? 12);

    if (!days.has(dateKey)) {
      days.set(dateKey, {
        date: dateKey,
        minTemp: entry.main.temp_min,
        maxTemp: entry.main.temp_max,
        samples: [],
      });
    }

    const bucket = days.get(dateKey);
    bucket.minTemp = Math.min(bucket.minTemp, entry.main.temp_min);
    bucket.maxTemp = Math.max(bucket.maxTemp, entry.main.temp_max);
    bucket.samples.push({ hour, entry });
  }

  return Array.from(days.values())
    .slice(0, 5)
    .map((bucket) => {
      // Pick the sample closest to 12:00 PM as representative of the day
      const rep = bucket.samples.reduce((best, curr) =>
        Math.abs(curr.hour - 12) < Math.abs(best.hour - 12) ? curr : best
      ).entry;

      const weather = rep.weather?.[0] || {};
      return {
        date: bucket.date,
        minTemp: Math.round(bucket.minTemp),
        maxTemp: Math.round(bucket.maxTemp),
        condition: weather.main || 'Clear',
        description: weather.description || '',
        conditionKey: mapConditionKey(weather.main, weather.id),
        iconCode: weather.icon || '01d',
        humidity: rep.main?.humidity ?? 0,
        windSpeed: rep.wind?.speed ?? 0,
      };
    });
}

export async function fetchOpenWeatherPayload({ city, units = 'metric', apiKey }) {
  const cleanCity = (city || '').trim();
  if (!cleanCity) {
    return { status: 400, body: { error: 'Please provide a city name.' } };
  }

  if (!apiKey || apiKey === 'your_openweathermap_api_key_here') {
    return {
      status: 503,
      body: {
        code: 'MISSING_API_KEY',
        error: 'Server OPENWEATHER_API_KEY is not configured.',
      },
    };
  }

  const unitParam = units === 'imperial' ? 'imperial' : 'metric';
  const encodedCity = encodeURIComponent(cleanCity);
  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=${unitParam}&appid=${apiKey}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&units=${unitParam}&appid=${apiKey}`;

  const [currentRes, forecastRes] = await Promise.all([
    fetch(currentUrl),
    fetch(forecastUrl),
  ]);

  if (currentRes.status === 404) {
    return {
      status: 404,
      body: { error: `No weather data found for "${cleanCity}". Check the spelling and try again.` },
    };
  }

  if (currentRes.status === 401) {
    return {
      status: 401,
      body: { error: 'OpenWeatherMap API key was rejected (401 Unauthorized).' },
    };
  }

  if (!currentRes.ok || !forecastRes.ok) {
    return {
      status: 502,
      body: { error: 'Weather service returned an unexpected response. Please try again.' },
    };
  }

  const [currentData, forecastData] = await Promise.all([
    currentRes.json(),
    forecastRes.json(),
  ]);

  const weatherInfo = currentData.weather?.[0] || {};

  return {
    status: 200,
    body: {
      provider: 'OpenWeatherMap',
      units: unitParam,
      location: {
        name: currentData.name,
        country: currentData.sys?.country || '',
        lat: currentData.coord?.lat,
        lon: currentData.coord?.lon,
      },
      current: {
        temp: Math.round(currentData.main?.temp ?? 0),
        feelsLike: Math.round(currentData.main?.feels_like ?? 0),
        tempMin: Math.round(currentData.main?.temp_min ?? 0),
        tempMax: Math.round(currentData.main?.temp_max ?? 0),
        humidity: currentData.main?.humidity ?? 0,
        pressure: currentData.main?.pressure ?? 0,
        windSpeed: currentData.wind?.speed ?? 0,
        visibilityKm: currentData.visibility ? Number((currentData.visibility / 1000).toFixed(1)) : null,
        condition: weatherInfo.main || 'Clear',
        description: weatherInfo.description || '',
        conditionKey: mapConditionKey(weatherInfo.main, weatherInfo.id),
        iconCode: weatherInfo.icon || '01d',
        observedAt: new Date((currentData.dt || Date.now() / 1000) * 1000).toISOString(),
      },
      forecast: summarizeFiveDayForecast(forecastData.list),
    },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = await fetchOpenWeatherPayload({
      city: req.query?.city,
      units: req.query?.units,
      apiKey: process.env.OPENWEATHER_API_KEY,
    });
    return res.status(result.status).json(result.body);
  } catch {
    return res.status(502).json({
      error: 'Unable to reach OpenWeatherMap right now. Please try again later.',
    });
  }
}
