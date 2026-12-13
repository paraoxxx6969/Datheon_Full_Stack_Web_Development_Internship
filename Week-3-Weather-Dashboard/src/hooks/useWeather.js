import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CITY } from '../assets/weatherConstants.js';
import { fetchWeatherByCity } from '../services/weatherService.js';

const RECENT_CITIES_KEY = 'skypulse_recent_cities_v1';

function loadRecentCities() {
  try {
    const raw = localStorage.getItem(RECENT_CITIES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((c) => typeof c === 'string').slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function useWeather() {
  const [cityQuery, setCityQuery] = useState(DEFAULT_CITY);
  const [activeCity, setActiveCity] = useState(DEFAULT_CITY);
  const [units, setUnits] = useState('metric');
  const [providerMode, setProviderMode] = useState('auto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recentCities, setRecentCities] = useState(loadRecentCities);

  const loadWeather = useCallback(
    async (targetCity, targetUnits = units, targetProvider = providerMode) => {
      const trimmed = (targetCity || '').trim();
      if (!trimmed) {
        setError('Please enter a city name to search.');
        return;
      }

      setLoading(true);
      setError('');

      try {
        const result = await fetchWeatherByCity({
          city: trimmed,
          units: targetUnits,
          providerMode: targetProvider,
        });
        setWeather(result);
        setActiveCity(result.location.name);
        setCityQuery(result.location.name);

        setRecentCities((prev) => {
          const updated = [
            result.location.name,
            ...prev.filter((item) => item.toLowerCase() !== result.location.name.toLowerCase()),
          ].slice(0, 5);
          try {
            localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(updated));
          } catch {
            // Ignore storage restrictions
          }
          return updated;
        });
      } catch (err) {
        setError(err.message || 'Unable to fetch weather right now. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [units, providerMode]
  );

  useEffect(() => {
    loadWeather(DEFAULT_CITY, 'metric', 'auto');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeUnits = (nextUnits) => {
    if (nextUnits === units) return;
    setUnits(nextUnits);
    loadWeather(activeCity || cityQuery, nextUnits, providerMode);
  };

  const changeProviderMode = (nextMode) => {
    setProviderMode(nextMode);
    loadWeather(activeCity || cityQuery, units, nextMode);
  };

  return {
    cityQuery,
    setCityQuery,
    activeCity,
    units,
    changeUnits,
    providerMode,
    changeProviderMode,
    weather,
    loading,
    error,
    recentCities,
    searchCity: (city) => loadWeather(city, units, providerMode),
    retry: () => loadWeather(cityQuery || activeCity, units, providerMode),
  };
}
