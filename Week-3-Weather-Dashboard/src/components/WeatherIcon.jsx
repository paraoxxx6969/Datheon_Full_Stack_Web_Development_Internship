import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  Snowflake,
  Sun,
} from 'lucide-react';

export default function WeatherIcon({ conditionKey = 'clear', size = 40, className = '' }) {
  switch (conditionKey) {
    case 'clear':
      return <Sun size={size} className={className} style={{ color: '#FBBF24' }} aria-hidden="true" />;
    case 'rain':
      return <CloudRain size={size} className={className} style={{ color: '#60A5FA' }} aria-hidden="true" />;
    case 'thunderstorm':
      return <CloudLightning size={size} className={className} style={{ color: '#C084FC' }} aria-hidden="true" />;
    case 'snow':
      return <Snowflake size={size} className={className} style={{ color: '#E0F2FE' }} aria-hidden="true" />;
    case 'mist':
      return <CloudFog size={size} className={className} style={{ color: '#CBD5E1' }} aria-hidden="true" />;
    case 'clouds':
    default:
      return <Cloud size={size} className={className} style={{ color: '#E2E8F0' }} aria-hidden="true" />;
  }
}
