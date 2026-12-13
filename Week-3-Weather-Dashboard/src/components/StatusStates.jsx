import { AlertTriangle, RefreshCw } from 'lucide-react';

export function LoadingSkeleton() {
  return (
    <div className="skeleton-stack" aria-busy="true" aria-label="Loading weather data">
      <div className="glass-card skeleton-hero" />
      <div className="details-grid">
        <div className="glass-card skeleton-box" />
        <div className="glass-card skeleton-box" />
        <div className="glass-card skeleton-box" />
        <div className="glass-card skeleton-box" />
      </div>
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <div className="error-content">
        <AlertTriangle size={20} className="error-icon" />
        <div>
          <strong>Unable to update forecast</strong>
          <p>{message}</p>
        </div>
      </div>
      <button type="button" className="retry-btn" onClick={onRetry}>
        <RefreshCw size={15} />
        Retry
      </button>
    </div>
  );
}
