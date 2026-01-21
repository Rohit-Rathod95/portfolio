import { Github, Linkedin, Mail, Terminal, Activity } from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer() {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setUptime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const socialLinks = [
    { 
      icon: Github, 
      url: "https://github.com/Rohit-Rathod95", 
      label: "GITHUB",
      color: "#fff"
    },
    { 
      icon: Linkedin, 
      url: "https://www.linkedin.com/in/rohit-rathod-31400a292", 
      label: "LINKEDIN",
      color: "#0077b5"
    },
    { 
      icon: Mail, 
      url: "mailto:rohit2703rathod@gmail.com", 
      label: "EMAIL",
      color: "#ea4335"
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* System Info */}
        <div className="footer-section">
          <div className="footer-label">
            <Terminal size={14} />
            SYSTEM INFO
          </div>
          <div className="footer-stats">
            <div className="stat-item">
              <span className="stat-label">UPTIME:</span>
              <span className="stat-value">{formatUptime(uptime)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">STATUS:</span>
              <span className="stat-value online">OPERATIONAL</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">VERSION:</span>
              <span className="stat-value">v2.0.{new Date().getFullYear()}</span>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <div className="footer-label">
            <Activity size={14} />
            COMMUNICATION CHANNELS
          </div>
          <div className="social-links">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  style={{ '--link-color': link.color }}
                >
                  <Icon size={18} />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-section">
          <div className="footer-label">
            MISSION CONTROL
          </div>
          <div className="copyright">
            <p className="terminal-text">
              &gt; © {new Date().getFullYear()} ROHIT_RATHOD
            </p>
            <p className="terminal-text">
              &gt; BUILT_WITH: REACT + VITE
            </p>
            <p className="terminal-text">
              &gt; POWERED_BY: ☕ + 💻
            </p>
          </div>
        </div>
      </div>

      {/* Transmission End Bar */}
      <div className="transmission-end">
        <span className="transmission-signal">▂▃▅▇█▇▅▃▂</span>
        <span className="transmission-text">[ END OF TRANSMISSION ]</span>
        <span className="transmission-signal">▂▃▅▇█▇▅▃▂</span>
      </div>
    </footer>
  );
}