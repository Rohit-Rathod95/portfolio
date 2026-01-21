import { useState, useEffect } from "react";
import { 
  Rocket, 
  Code, 
  Cloud, 
  Cpu, 
  Database, 
  ArrowRight, 
  Download,
  Zap,
  Target,
  Radio
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [currentRole, setCurrentRole] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const roles = [
    "Backend Engineer",
    "Cloud Architect", 
    "GenAI Developer",
    "System Designer"
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Experience", value: "1+ Years", icon: Zap },
    { label: "Projects", value: "10+", icon: Rocket },
    { label: "Tech Stack", value: "15+", icon: Code },
    { label: "Commits", value: "200+", icon: Target }
  ];

  const highlights = [
    {
      icon: Code,
      title: "Backend Architecture",
      description: "Building scalable RESTful APIs with Node.js & Express.js",
      color: "#3b82f6"
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "AWS serverless architecture with Lambda & API Gateway",
      color: "#22d3ee"
    },
    {
      icon: Cpu,
      title: "GenAI Integration",
      description: "RAG pipelines & LLM optimization with AWS Bedrock",
      color: "#10b981"
    },
    {
      icon: Database,
      title: "Database Design",
      description: "MySQL, PostgreSQL, MongoDB & Redis optimization",
      color: "#f59e0b"
    }
  ];

  return (
    <div className="page">
      {/* Hero Section */}
      <div className={`hero-section ${isVisible ? 'visible' : ''}`}>
        {/* Status Badge */}
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>Available for Opportunities</span>
        </div>

        {/* Main Title */}
        <div className="hero-content">
          <div className="title-wrapper">
            <h1 className="hero-title">
              <span className="greeting">SYSTEM_ARCHITECT</span>
              <span className="name">ROHIT RATHOD</span>
            </h1>
          </div>

          {/* Animated Role */}
          <div className="role-display">
            <span className="role-prefix">&gt;_</span>
            <span className="role-text">{roles[currentRole]}</span>
            <span className="cursor-blink">|</span>
          </div>

          {/* Description */}
          <p className="hero-description">
            Building scalable backend systems, cloud-native applications, and GenAI-powered platforms.
            Currently crafting robust APIs and distributed systems at <span className="highlight">Aylark</span>.
          </p>

          {/* CTA Buttons */}
          <div className="cta-buttons">
            <Link to="/projects" className="btn btn-primary">
              <Rocket size={18} />
              View Missions
              <ArrowRight size={18} />
            </Link>
            <a 
              href="/Resume_RohitRathod.pdf" 
              download 
              className="btn btn-secondary"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="stat-card">
                <Icon className="stat-icon" size={24} />
                <div className="stat-info">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Highlights Section */}
      <div className="highlights-section">
        <h2 className="section-title">
          <span className="title-bracket">[</span>
          CORE SYSTEMS
          <span className="title-bracket">]</span>
        </h2>
        
        <div className="highlights-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="highlight-card" style={{ '--icon-color': item.color }}>
                <div className="highlight-icon">
                  <Icon size={28} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Focus - Active Projects */}
      <div className="focus-section">
        <div className="focus-card">
          <div className="focus-header">
            <Radio size={20} />
            <span>ACTIVE TRANSMISSION</span>
          </div>
          <h3>Building Production-Grade Systems</h3>
          <p>
            Architecting scalable backend infrastructures and GenAI applications for real-world impact. 
            Specializing in high-performance APIs, serverless architectures, and intelligent automation systems 
            that process millions of requests efficiently.
          </p>
          <div className="focus-tags">
            <span className="focus-tag">Microservices</span>
            <span className="focus-tag">AWS Cloud</span>
            <span className="focus-tag">GenAI/RAG</span>
            <span className="focus-tag">System Design</span>
          </div>
        </div>
      </div>
    </div>
  );
}