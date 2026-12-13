import WeatherIcon from './WeatherIcon.jsx';

function formatForecastDay(dateString, index) {
  if (index === 0) return 'Today';
  const [y, m, d] = dateString.split('-').map(Number);
  if (!y || !m || !d) return dateString;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function ForecastGrid({ forecast, units }) {
  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const windUnit = units === 'imperial' ? 'mph' : 'm/s';

  if (!forecast?.length) return null;

  return (
    <section className="forecast-section" aria-label="5-day weather forecast">
      <div className="section-head">
        <h2>5-Day Forecast</h2>
        <span>Daily outlook</span>
      </div>

      <div className="forecast-grid">
        {forecast.map((day, index) => (
          <article key={day.date} className="glass-card forecast-card">
            <div className="forecast-day">{formatForecastDay(day.date, index)}</div>
            <div className="forecast-icon-wrap">
              <WeatherIcon conditionKey={day.conditionKey} size={34} />
            </div>
            <div className="forecast-cond">{day.condition}</div>
            <div className="forecast-temps">
              <span className="temp-high">{day.maxTemp}{tempUnit}</span>
              <span className="temp-low">{day.minTemp}{tempUnit}</span>
            </div>
            <div className="forecast-meta">
              <span>{day.humidity}% hum</span>
              <span>{day.windSpeed} {windUnit}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
