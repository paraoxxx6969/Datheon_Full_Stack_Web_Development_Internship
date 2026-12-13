export const QUICK_CITIES = ['Mumbai', 'London', 'Tokyo', 'New York', 'Bengaluru'];

export const DEFAULT_CITY = 'Mumbai';

export const WEATHER_THEMES = {
  clear: {
    label: 'Clear Sky',
    gradient: 'linear-gradient(135deg, #0f3b68 0%, #1d6fa5 52%, #f59e0b 145%)',
  },
  clouds: {
    label: 'Cloudy',
    gradient: 'linear-gradient(135deg, #1e293b 0%, #334155 55%, #475569 100%)',
  },
  rain: {
    label: 'Rain & Showers',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #0f4c75 100%)',
  },
  thunderstorm: {
    label: 'Thunderstorm',
    gradient: 'linear-gradient(135deg, #111827 0%, #1f2937 50%, #312e81 100%)',
  },
  snow: {
    label: 'Snow',
    gradient: 'linear-gradient(135deg, #1e3a5f 0%, #3b6998 55%, #64748b 100%)',
  },
  mist: {
    label: 'Mist & Haze',
    gradient: 'linear-gradient(135deg, #243447 0%, #3f5265 55%, #5b6d7f 100%)',
  },
};

/**
 * Maps WMO weather interpretation codes (Open-Meteo) to readable labels and theme keys.
 */
export function mapWmoCode(code) {
  if (code === 0) return { condition: 'Clear', description: 'clear sky', conditionKey: 'clear' };
  if (code === 1 || code === 2) {
    return { condition: 'Partly Cloudy', description: 'mainly clear to partly cloudy', conditionKey: 'clouds' };
  }
  if (code === 3) return { condition: 'Cloudy', description: 'overcast clouds', conditionKey: 'clouds' };
  if (code === 45 || code === 48) {
    return { condition: 'Mist', description: 'fog and mist', conditionKey: 'mist' };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { condition: 'Rain', description: 'rain showers', conditionKey: 'rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { condition: 'Snow', description: 'snowfall', conditionKey: 'snow' };
  }
  if (code >= 95) {
    return { condition: 'Thunderstorm', description: 'thunderstorm activity', conditionKey: 'thunderstorm' };
  }
  return { condition: 'Cloudy', description: 'variable clouds', conditionKey: 'clouds' };
}
