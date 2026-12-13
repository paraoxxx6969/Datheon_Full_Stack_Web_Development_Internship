import { MapPin } from 'lucide-react';
import WeatherIcon from './WeatherIcon.jsx';

export default function CurrentWeatherCard({ weather }) {
  const { location, current, units, provider } = weather;
  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const observedTime = new Date(current.observedAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <section className="glass-card current-card" aria-label="Current weather">
      <div className="current-main">
        <div className="location-row">
          <div className="location-pill">
            <MapPin size={15} />
            <span>
              {location.name}
              {location.country ? `, ${location.country}` : ''}
            </span>
          </div>
          <span className="provider-badge">Live via {provider}</span>
        </div>

        <div className="temp-row">
          <div className="temp-display">
            {current.temp}
            <span className="temp-unit">{tempUnit}</span>
          </div>

          <div className="condition-block">
            <WeatherIcon conditionKey={current.conditionKey} size={58} />
            <div>
              <div className="condition-main">{current.condition}</div>
              <div className="condition-desc">{current.description}</div>
            </div>
          </div>
        </div>

        <div className="current-footer">
          <span>
            Feels like <strong>{current.feelsLike}{tempUnit}</strong>
          </span>
          <span>·</span>
          <span>
            H: <strong>{current.tempMax}{tempUnit}</strong> / L: <strong>{current.tempMin}{tempUnit}</strong>
          </span>
          <span>·</span>
          <span>Updated {observedTime}</span>
        </div>
      </div>
    </section>
  );
}
