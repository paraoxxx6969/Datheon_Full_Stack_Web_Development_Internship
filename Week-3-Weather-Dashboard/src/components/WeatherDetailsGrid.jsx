import { Droplets, Gauge, Thermometer, Wind } from 'lucide-react';

export default function WeatherDetailsGrid({ weather }) {
  const { current, units } = weather;
  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const windUnit = units === 'imperial' ? 'mph' : 'm/s';

  const metrics = [
    {
      label: 'Humidity',
      value: `${current.humidity}%`,
      hint: current.humidity > 70 ? 'Humid air' : current.humidity < 35 ? 'Dry air' : 'Comfortable',
      icon: Droplets,
    },
    {
      label: 'Wind Speed',
      value: `${current.windSpeed} ${windUnit}`,
      hint: current.windSpeed > 10 ? 'Breezy conditions' : 'Calm to light wind',
      icon: Wind,
    },
    {
      label: 'Atmospheric Pressure',
      value: `${current.pressure} hPa`,
      hint: current.pressure >= 1013 ? 'High / stable pressure' : 'Low pressure system',
      icon: Gauge,
    },
    {
      label: 'Feels Like',
      value: `${current.feelsLike}${tempUnit}`,
      hint: `Range ${current.tempMin}${tempUnit} – ${current.tempMax}${tempUnit}`,
      icon: Thermometer,
    },
  ];

  return (
    <section className="details-grid" aria-label="Atmospheric metrics">
      {metrics.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="glass-card metric-card">
            <div className="metric-head">
              <span className="metric-label">{item.label}</span>
              <Icon size={18} className="metric-icon" />
            </div>
            <div className="metric-value">{item.value}</div>
            <div className="metric-hint">{item.hint}</div>
          </div>
        );
      })}
    </section>
  );
}
