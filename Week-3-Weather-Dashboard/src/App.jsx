import { WEATHER_THEMES } from './assets/weatherConstants.js';
import { useWeather } from './hooks/useWeather.js';
import SearchHeader from './components/SearchHeader.jsx';
import CurrentWeatherCard from './components/CurrentWeatherCard.jsx';
import WeatherDetailsGrid from './components/WeatherDetailsGrid.jsx';
import ForecastGrid from './components/ForecastGrid.jsx';
import { ErrorBanner, LoadingSkeleton } from './components/StatusStates.jsx';

export default function App() {
  const {
    cityQuery,
    setCityQuery,
    units,
    changeUnits,
    providerMode,
    changeProviderMode,
    weather,
    loading,
    error,
    recentCities,
    searchCity,
    retry,
  } = useWeather();

  const conditionKey = weather?.current?.conditionKey || 'clear';
  const activeTheme = WEATHER_THEMES[conditionKey] || WEATHER_THEMES.clear;

  return (
    <div
      className="weather-shell"
      style={{ background: activeTheme.gradient }}
    >
      <div className="weather-container">
        <SearchHeader
          cityQuery={cityQuery}
          onCityQueryChange={setCityQuery}
          onSearch={searchCity}
          units={units}
          onChangeUnits={changeUnits}
          providerMode={providerMode}
          onChangeProviderMode={changeProviderMode}
          recentCities={recentCities}
          loading={loading}
        />

        {error && <ErrorBanner message={error} onRetry={retry} />}

        {loading && !weather ? (
          <LoadingSkeleton />
        ) : weather ? (
          <main className={`dashboard-main ${loading ? 'is-refreshing' : ''}`}>
            <CurrentWeatherCard weather={weather} />
            <WeatherDetailsGrid weather={weather} />
            <ForecastGrid forecast={weather.forecast} units={weather.units} />
          </main>
        ) : (
          <section className="glass-card empty-fallback">
            <h2>Search a city to view live weather</h2>
            <p>
              Enter any city above or click a popular destination to inspect current conditions and a 5-day forecast.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
