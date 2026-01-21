import { useState, useEffect } from 'react';
import '../styles/SystemStatus.css';

export default function SystemStatus({ time }) {
  const [ping, setPing] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 20) + 10);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  return (
    <div className="system-status">
      <div className="status-item">
        <span className="status-label">SYSTEM</span>
        <span className="status-value online">ONLINE</span>
      </div>
      <div className="status-item">
        <span className="status-label">TIME</span>
        <span className="status-value">{formatTime(time)}</span>
      </div>
      <div className="status-item">
        <span className="status-label">DATE</span>
        <span className="status-value">{formatDate(time)}</span>
      </div>
      <div className="status-item">
        <span className="status-label">PING</span>
        <span className="status-value">{ping}ms</span>
      </div>
    </div>
  );
}