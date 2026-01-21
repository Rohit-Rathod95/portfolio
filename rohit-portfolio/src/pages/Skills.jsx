import React, { useState, useEffect } from 'react';
import { Cpu, Database, Cloud, Code, Terminal, Layers, Zap, Server, Lock, Globe } from 'lucide-react';

export default function SystemsControl() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      color: "#3b82f6",
      skills: [
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 70 }
      ]
    },
    {
      title: "Backend",
      icon: Server,
      color: "#10b981",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 88 },
        { name: "Spring Boot", level: 65 },
        { name: "REST APIs", level: 90 },
        { name: "JWT Authentication", level: 85 }
      ]
    },
    {
      title: "Frontend",
      icon: Globe,
      color: "#22d3ee",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Bootstrap", level: 80 },
        { name: "HTML/CSS", level: 92 }
      ]
    },
    {
      title: "Databases",
      icon: Database,
      color: "#f59e0b",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "Firebase", level: 90 },
        { name: "Redis", level: 70 },
        { name: "Supabase", level: 80 }
      ]
    },
    {
      title: "Cloud & Tools",
      icon: Cloud,
      color: "#8b5cf6",
      skills: [
        { name: "AWS EC2", level: 80 },
        { name: "AWS S3", level: 85 },
        { name: "AWS Lambda", level: 82 },
        { name: "AWS Bedrock", level: 88 },
        { name: "Git/GitHub", level: 92 },
        { name: "Linux", level: 85 }
      ]
    },
    {
      title: "Core Concepts",
      icon: Cpu,
      color: "#ec4899",
      skills: [
        { name: "System Design", level: 80 },
        { name: "Backend Architecture", level: 85 },
        { name: "Authentication", level: 88 },
        { name: "Caching", level: 82 },
        { name: "Scalability", level: 78 }
      ]
    }
  ];

  const techStack = {
    "AI/LLM": ["AWS Bedrock", "Claude AI", "Google Gemini", "ML Kit", "OpenAI GPT"],
    "Cloud": ["AWS Lambda", "AWS S3", "AWS EC2", "AWS Polly", "API Gateway", "Firebase"],
    "Backend": ["Node.js", "Express.js", "Spring Boot", "JWT", "REST APIs", "WebSockets"],
    "Frontend": ["React", "Next.js", "React Native", "Tailwind", "Vite", "Chart.js"],
    "Database": ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Redis", "Supabase"],
    "Tools": ["Git", "GitHub", "Linux", "Docker", "Postman", "VS Code"]
  };

  return (
    <div style={{ 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '60px 24px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s ease-out'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          color: '#10b981',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '24px'
        }}>
          <Cpu size={16} />
          <span>System Architecture</span>
        </div>

        <h1 style={{
          fontSize: '3rem',
          color: '#3b82f6',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '16px',
          textShadow: '0 0 20px rgba(59, 130, 246, 0.4)',
          fontFamily: "'JetBrains Mono', monospace"
        }}>
          [ 🧠 SYSTEMS ]
        </h1>

        <p style={{
          color: '#94a3b8',
          fontSize: '1.1rem',
          maxWidth: '700px',
          lineHeight: '1.8',
          marginBottom: '32px'
        }}>
          Technical capabilities across <span style={{ color: '#22d3ee', fontWeight: '700' }}>full-stack development</span>, <span style={{ color: '#22d3ee', fontWeight: '700' }}>cloud infrastructure</span>, and <span style={{ color: '#22d3ee', fontWeight: '700' }}>backend systems</span>. Proficiency levels calibrated through production implementations.
        </p>
      </div>

      {/* Proficiency Matrix */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
        gap: '24px',
        marginBottom: '60px'
      }}>
        {skillCategories.map((category, idx) => {
          const IconComponent = category.icon;
          return (
            <div
              key={idx}
              style={{
                background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7))',
                border: '1px solid #1e293b',
                borderRadius: '12px',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s ease',
                backdropFilter: 'blur(10px)',
                animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s backwards`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = category.color;
                e.currentTarget.style.boxShadow = `0 8px 32px ${category.color}40`;
                setActiveCategory(idx);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1e293b';
                e.currentTarget.style.boxShadow = 'none';
                setActiveCategory(null);
              }}
            >
              {/* Top Border */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '3px',
                background: `linear-gradient(90deg, ${category.color}, transparent)`,
                opacity: activeCategory === idx ? 1 : 0.5,
                transition: 'opacity 0.3s ease'
              }} />

              {/* Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '24px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: `${category.color}20`,
                  border: `1px solid ${category.color}`,
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  transform: activeCategory === idx ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
                  boxShadow: activeCategory === idx ? `0 0 20px ${category.color}60` : 'none'
                }}>
                  <IconComponent size={24} style={{ color: category.color }} />
                </div>
                <h2 style={{
                  fontSize: '1.3rem',
                  color: '#e2e8f0',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                  margin: 0
                }}>
                  {category.title}
                </h2>
              </div>

              {/* Skills with Progress Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '8px'
                    }}>
                      <span style={{
                        fontSize: '13px',
                        color: '#e2e8f0',
                        fontWeight: '600',
                        letterSpacing: '0.5px',
                        fontFamily: "'JetBrains Mono', monospace"
                      }}>
                        {skill.name}
                      </span>
                      <span style={{
                        fontSize: '12px',
                        color: category.color,
                        fontWeight: '700',
                        fontFamily: "'JetBrains Mono', monospace"
                      }}>
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div style={{
                      width: '100%',
                      height: '8px',
                      background: 'rgba(30, 41, 59, 0.8)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      position: 'relative'
                    }}>
                      <div style={{
                        width: `${skill.level}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${category.color}, ${category.color}cc)`,
                        borderRadius: '4px',
                        position: 'relative',
                        transition: 'width 1s ease-out',
                        boxShadow: `0 0 10px ${category.color}80`
                      }}>
                        {/* Animated Glow */}
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          right: 0,
                          width: '20px',
                          height: '100%',
                          background: `linear-gradient(90deg, transparent, ${category.color})`,
                          animation: 'pulse 2s ease-in-out infinite'
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tech Stack Grid */}
      <div style={{ marginTop: '60px' }}>
        <h2 style={{
          fontSize: '2rem',
          color: '#22d3ee',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '32px',
          fontFamily: "'JetBrains Mono', monospace",
          textAlign: 'center'
        }}>
          <span style={{ color: '#3b82f6' }}>[ </span>
          Technology Arsenal
          <span style={{ color: '#3b82f6' }}> ]</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {Object.entries(techStack).map(([category, techs], idx) => (
            <div
              key={idx}
              style={{
                padding: '24px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid #1e293b',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s backwards`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6';
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.9)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1e293b';
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.6)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                fontSize: '12px',
                color: '#22d3ee',
                fontWeight: '700',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '16px',
                fontFamily: "'JetBrains Mono', monospace",
                paddingBottom: '12px',
                borderBottom: '1px solid #1e293b'
              }}>
                {category}
              </div>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                {techs.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    style={{
                      fontSize: '11px',
                      padding: '6px 12px',
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '4px',
                      color: '#3b82f6',
                      fontWeight: '600',
                      letterSpacing: '0.5px',
                      fontFamily: "'JetBrains Mono', monospace",
                      transition: 'all 0.3s ease',
                      cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(59, 130, 246, 0.2)';
                      e.target.style.borderColor = '#3b82f6';
                      e.target.style.boxShadow = '0 0 10px rgba(59, 130, 246, 0.4)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                      e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                      e.target.style.boxShadow = 'none';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Status Terminal */}
      <div style={{
        marginTop: '60px',
        padding: '32px',
        background: 'rgba(0, 0, 0, 0.6)',
        border: '1px solid rgba(0, 255, 65, 0.3)',
        borderRadius: '8px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '12px',
        color: '#00ff41',
        lineHeight: '1.8'
      }}>
        <div style={{ marginBottom: '12px', color: '#3b82f6' }}>
          $ system_status --check
        </div>
        <div style={{ paddingLeft: '20px' }}>
          <div>✓ Programming Languages: <span style={{ color: '#10b981' }}>OPERATIONAL</span></div>
          <div>✓ Backend Systems: <span style={{ color: '#10b981' }}>OPERATIONAL</span></div>
          <div>✓ Frontend Frameworks: <span style={{ color: '#10b981' }}>OPERATIONAL</span></div>
          <div>✓ Database Connections: <span style={{ color: '#10b981' }}>OPERATIONAL</span></div>
          <div>✓ Cloud Services: <span style={{ color: '#10b981' }}>OPERATIONAL</span></div>
          <div>✓ Core Architecture: <span style={{ color: '#10b981' }}>OPERATIONAL</span></div>
          <div style={{ marginTop: '12px', color: '#22d3ee' }}>
            → All systems ready for mission deployment
          </div>
        </div>
      </div>
    </div>
  );
}