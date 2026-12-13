import { mapWmoCode } from '../assets/weatherConstants.js';

export class WeatherServiceError extends Error {
  constructor(message, { status = 500, code = 'WEATHER_ERROR' } = {}) {
    super(message);
    this.name = 'WeatherServiceError';
    this.status = status;
    this.code = code;
  }
}

async function fetchFromOpenWeatherProxy(city, units) {
  const params = new URLSearchParams({ city, units });
  const response = await fetch(`/api/weather?${params.toString()}`);
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    throw new WeatherServiceError('Serverless weather proxy is unavailable in this environment.', {
      status: response.status || 503,
      code: 'PROXY_UNAVAILABLE',
    });
  }

  const payload = await response.json();
  if (!response.ok) {
    throw new WeatherServiceError(payload.error || 'Failed to load weather data.', {
      status: response.status,
      code: payload.code || 'API_ERROR',
    });
  }

  return payload;
}

async function fetchFromOpenMeteo(city, units) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const geoRes = await fetch(geoUrl);

  if (!geoRes.ok) {
    throw new WeatherServiceError('Unable to geocode city name right now.', {
      status: geoRes.status,
      code: 'GEOCODE_ERROR',
    });
  }

  const geoData = await geoRes.json();
  const place = geoData.results?.[0];
  if (!place) {
    throw new WeatherServiceError(`No weather data found for "${city}". Check the spelling and try again.`, {
      status: 404,
      code: 'CITY_NOT_FOUND',
    });
  }

  const isImperial = units === 'imperial';
  const tempUnit = isImperial ? 'fahrenheit' : 'celsius';
  const windUnit = isImperial ? 'mph' : 'ms';

  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,relative_humidity_2m_mean` +
    `&temperature_unit=${tempUnit}&wind_speed_unit=${windUnit}&timezone=auto&forecast_days=5`;

  const weatherRes = await fetch(forecastUrl);
  if (!weatherRes.ok) {
    throw new WeatherServiceError('Live forecast service returned an error. Please retry.', {
      status: weatherRes.status,
      code: 'FORECAST_ERROR',
    });
  }

  const weatherData = await weatherRes.json();
  const current = weatherData.current || {};
  const daily = weatherData.daily || {};
  const mappedCurrent = mapWmoCode(current.weather_code);

  const forecast = (daily.time || []).slice(0, 5).map((dateStr, idx) => {
    const dayWmo = mapWmoCode(daily.weather_code?.[idx]);
    return {
      date: dateStr,
      minTemp: Math.round(daily.temperature_2m_min?.[idx] ?? 0),
      maxTemp: Math.round(daily.temperature_2m_max?.[idx] ?? 0),
      condition: dayWmo.condition,
      description: dayWmo.description,
      conditionKey: dayWmo.conditionKey,
      humidity: Math.round(daily.relative_humidity_2m_mean?.[idx] ?? current.relative_humidity_2m ?? 0),
      windSpeed: Number((daily.wind_speed_10m_max?.[idx] ?? 0).toFixed(1)),
    };
  });

  return {
    provider: 'Open-Meteo',
    units: isImperial ? 'imperial' : 'metric',
    location: {
      name: place.name,
      country: place.country_code || place.country || '',
      lat: place.latitude,
      lon: place.longitude,
    },
    current: {
      temp: Math.round(current.temperature_2m ?? 0),
      feelsLike: Math.round(current.apparent_temperature ?? current.temperature_2m ?? 0),
      tempMin: forecast[0]?.minTemp ?? Math.round(current.temperature_2m ?? 0),
      tempMax: forecast[0]?.maxTemp ?? Math.round(current.temperature_2m ?? 0),
      humidity: Math.round(current.relative_humidity_2m ?? 0),
      pressure: Math.round(current.surface_pressure ?? 0),
      windSpeed: Number((current.wind_speed_10m ?? 0).toFixed(1)),
      visibilityKm: null,
      condition: mappedCurrent.condition,
      description: mappedCurrent.description,
      conditionKey: mappedCurrent.conditionKey,
      observedAt: current.time ? new Date(current.time).toISOString() : new Date().toISOString(),
    },
    forecast,
  };
}

/**
 * Fetches live current weather & 5-day forecast for a city.
 * Uses the secure /api/weather OpenWeatherMap proxy first and falls back to
 * Open-Meteo (real keyless REST API) if OPENWEATHER_API_KEY is not configured.
 */
export async function fetchWeatherByCity({ city, units = 'metric', providerMode = 'auto' }) {
  const cleanCity = (city || '').trim();
  if (!cleanCity) {
    throw new WeatherServiceError('Please enter a city name before searching.', {
      status: 400,
      code: 'EMPTY_CITY',
    });
  }

  if (providerMode === 'openweather') {
    return fetchFromOpenWeatherProxy(cleanCity, units);
  }

  if (providerMode === 'openmeteo') {
    return fetchFromOpenMeteo(cleanCity, units);
  }

  try {
    return await fetchFromOpenWeatherProxy(cleanCity, units);
  } catch (err) {
    if (err instanceof WeatherServiceError && (err.code === 'MISSING_API_KEY' || err.code === 'PROXY_UNAVAILABLE')) {
      return fetchFromOpenMeteo(cleanCity, units);
    }
    throw err;
  }
}
