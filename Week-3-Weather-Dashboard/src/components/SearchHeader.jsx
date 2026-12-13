import { CloudSun, Search } from 'lucide-react';
import { QUICK_CITIES } from '../assets/weatherConstants.js';

export default function SearchHeader({
  cityQuery,
  onCityQueryChange,
  onSearch,
  units,
  onChangeUnits,
  providerMode,
  onChangeProviderMode,
  recentCities,
  loading,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(cityQuery);
  };

  const quickList = recentCities.length > 0 ? recentCities : QUICK_CITIES;

  return (
    <header className="weather-header">
      <div className="header-top">
        <div className="brand">
          <span className="brand-icon">
            <CloudSun size={22} />
          </span>
          <div>
            <h1 className="brand-title">SkyPulse</h1>
            <p className="brand-subtitle">Live Weather &amp; 5-Day Forecast</p>
          </div>
        </div>

        <div className="header-controls">
          <div className="unit-toggle" role="group" aria-label="Temperature units">
            <button
              type="button"
              className={`unit-btn ${units === 'metric' ? 'active' : ''}`}
              onClick={() => onChangeUnits('metric')}
            >
              °C
            </button>
            <button
              type="button"
              className={`unit-btn ${units === 'imperial' ? 'active' : ''}`}
              onClick={() => onChangeUnits('imperial')}
            >
              °F
            </button>
          </div>

          <label className="provider-select-wrap">
            <span className="sr-only">Weather data provider</span>
            <select
              className="provider-select"
              value={providerMode}
              onChange={(event) => onChangeProviderMode(event.target.value)}
              aria-label="Weather API source"
            >
              <option value="auto">Auto (Proxy / Open-Meteo)</option>
              <option value="openweather">OpenWeatherMap Proxy</option>
              <option value="openmeteo">Open-Meteo Live</option>
            </select>
          </label>
        </div>
      </div>

      <form className="search-form" onSubmit={handleSubmit} role="search">
        <div className="search-input-wrap">
          <Search size={18} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search any city (e.g., Mumbai, London, Tokyo)..."
            aria-label="City name"
            value={cityQuery}
            onChange={(event) => onCityQueryChange(event.target.value)}
          />
        </div>
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? 'Searching...' : 'Get Weather'}
        </button>
      </form>

      <div className="quick-cities" aria-label="Quick city shortcuts">
        <span className="quick-label">
          {recentCities.length > 0 ? 'Recent:' : 'Popular:'}
        </span>
        {quickList.map((city) => (
          <button
            key={city}
            type="button"
            className="city-chip"
            onClick={() => onSearch(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </header>
  );
}
