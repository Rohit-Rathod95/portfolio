import React, { useState, useEffect } from 'react';
import { User, Briefcase, GraduationCap, Target, Rocket, Terminal, MapPin, Mail, Linkedin, Github, Code2, Award, Zap, Cloud } from 'lucide-react';

export default function CommanderProfile() {
  const [isVisible, setIsVisible] = useState(false);
  const [terminalText, setTerminalText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const fullText = "Initializing commander profile...";

  useEffect(() => {
    setIsVisible(true);
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setTerminalText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  const experience = [
    {
      role: "Backend Developer Intern",
      company: "Aylark",
      period: "Present",
      status: "active",
      responsibilities: [
        "Building REST APIs with Node.js & Express",
        "Implementing OTP authentication & JWT security",
        "Database integration (MySQL, MongoDB, PostgreSQL)",
        "Developing GenAI-powered backend services",
        "Working with AWS cloud infrastructure"
      ],
      tech: ["Node.js", "Express", "AWS", "GenAI", "MySQL", "MongoDB"]
    }
  ];

  const education = [
    {
      degree: "B.Tech in Electronics & Communication Engineering",
      institution: "Shri Ramdeobaba College of Engineering and Management",
      location: "Nagpur, Maharashtra",
      period: "2023 - 2027",
      year: "3rd Year",
      status: "ongoing"
    }
  ];

  const focus = [
    { icon: Cloud, label: "AWS & Cloud Architecture", color: "#f59e0b" },
    { icon: Code2, label: "Distributed Systems", color: "#3b82f6" },
    { icon: Terminal, label: "Backend Architecture", color: "#10b981" },
    { icon: Rocket, label: "GSoC 2026 Preparation", color: "#ec4899" }
  ];

  const achievements = [
    { icon: Award, text: "10+ Full-Stack Projects", color: "#3b82f6" },
    { icon: Code2, text: "AWS & GenAI Specialist", color: "#10b981" },
    { icon: Zap, text: "Backend Development Expert", color: "#f59e0b" },
    { icon: Target, text: "Targeting GSoC 2026", color: "#ec4899" }
  ];

  return (
    <div style={{ 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '60px 24px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s ease-out'
    }}>
      {/* Terminal Header */}
      <div style={{
        padding: '16px 24px',
        background: 'rgba(0, 0, 0, 0.6)',
        border: '1px solid rgba(0, 255, 65, 0.3)',
        borderRadius: '8px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '13px',
        color: '#00ff41',
        marginBottom: '32px'
      }}>
        <span style={{ color: '#3b82f6' }}>$</span> {terminalText}
        <span style={{ opacity: showCursor ? 1 : 0 }}>_</span>
      </div>

      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          background: 'rgba(236, 72, 153, 0.1)',
          border: '1px solid rgba(236, 72, 153, 0.3)',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          color: '#ec4899',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '24px'
        }}>
          <User size={16} />
          <span>Mission Commander</span>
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
          [ 🧑‍🚀 COMMANDER ]
        </h1>
      </div>

      {/* Main Profile Card */}
      <div style={{
        background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7))',
        border: '2px solid #3b82f6',
        borderRadius: '16px',
        padding: '40px',
        marginBottom: '40px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)'
      }}>
        {/* Animated Background */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          animation: 'rotate 20s linear infinite',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #3b82f6, #22d3ee)',
              borderRadius: '50%',
              fontSize: '2rem',
              fontWeight: '700',
              color: '#fff',
              boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)'
            }}>
              RR
            </div>
            <div>
              <h2 style={{
                fontSize: '2rem',
                color: '#e2e8f0',
                fontWeight: '700',
                marginBottom: '4px',
                fontFamily: "'JetBrains Mono', monospace"
              }}>
                Rohit Rathod
              </h2>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: '#22d3ee',
                fontWeight: '600',
                letterSpacing: '1px'
              }}>
                <MapPin size={16} />
                Nagpur, Maharashtra, India
              </div>
            </div>
          </div>

          <div style={{
            fontSize: '1.1rem',
            lineHeight: '1.8',
            color: '#94a3b8',
            marginBottom: '24px'
          }}>
            <p style={{ marginBottom: '16px' }}>
              3rd year <span style={{ color: '#22d3ee', fontWeight: '700' }}>Electronics & Communication Engineering</span> student from{' '}
              <span style={{ color: '#22d3ee', fontWeight: '700' }}>Shri Ramdeobaba College of Engineering and Management, Nagpur</span>.
              Currently working as a <span style={{ color: '#10b981', fontWeight: '700' }}>Backend Developer Intern at Aylark</span>.
            </p>

            <p style={{ marginBottom: '16px' }}>
              I specialize in building <span style={{ color: '#3b82f6', fontWeight: '700' }}>scalable backend systems</span>, 
              cloud-native applications, and <span style={{ color: '#3b82f6', fontWeight: '700' }}>GenAI-powered platforms</span>. 
              I enjoy working on system design, APIs, databases, and infrastructure.
            </p>

            <p>
              My current focus is on <span style={{ color: '#f59e0b', fontWeight: '700' }}>AWS, distributed systems, backend architecture</span> and 
              preparing for <span style={{ color: '#ec4899', fontWeight: '700' }}>GSoC 2026</span>.
            </p>
          </div>

          {/* Quick Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginTop: '32px'
          }}>
            {achievements.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: `1px solid ${item.color}40`,
                    borderRadius: '8px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = item.color;
                    e.currentTarget.style.boxShadow = `0 0 20px ${item.color}40`;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${item.color}40`;
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <IconComponent size={24} style={{ color: item.color }} />
                  <span style={{
                    fontSize: '13px',
                    color: '#e2e8f0',
                    fontWeight: '600',
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
        gap: '32px',
        marginBottom: '40px'
      }}>
        {/* Experience Section */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '24px'
          }}>
            <Briefcase size={24} style={{ color: '#10b981' }} />
            <h2 style={{
              fontSize: '1.8rem',
              color: '#22d3ee',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              margin: 0
            }}>
              Experience
            </h2>
          </div>

          {experience.map((exp, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid #1e293b',
                borderRadius: '12px',
                padding: '24px',
                borderLeft: '4px solid #10b981',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#10b981';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.2)';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1e293b';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '12px'
              }}>
                <div>
                  <h3 style={{
                    fontSize: '1.2rem',
                    color: '#e2e8f0',
                    fontWeight: '700',
                    marginBottom: '4px',
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>
                    {exp.role}
                  </h3>
                  <div style={{
                    fontSize: '14px',
                    color: '#22d3ee',
                    fontWeight: '600',
                    marginBottom: '8px'
                  }}>
                    {exp.company}
                  </div>
                </div>
                <div style={{
                  padding: '4px 12px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '12px',
                  fontSize: '11px',
                  color: '#10b981',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {exp.period}
                </div>
              </div>

              <ul style={{
                margin: '16px 0',
                paddingLeft: '20px',
                color: '#94a3b8',
                fontSize: '14px',
                lineHeight: '1.8'
              }}>
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} style={{ marginBottom: '8px' }}>{resp}</li>
                ))}
              </ul>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginTop: '16px'
              }}>
                {exp.tech.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '11px',
                      padding: '5px 12px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '4px',
                      color: '#10b981',
                      fontWeight: '600',
                      fontFamily: "'JetBrains Mono', monospace"
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education Section */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '24px'
          }}>
            <GraduationCap size={24} style={{ color: '#3b82f6' }} />
            <h2 style={{
              fontSize: '1.8rem',
              color: '#22d3ee',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              margin: 0
            }}>
              Education
            </h2>
          </div>

          {education.map((edu, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid #1e293b',
                borderRadius: '12px',
                padding: '24px',
                borderLeft: '4px solid #3b82f6',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.2)';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1e293b';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '12px'
              }}>
                <div>
                  <h3 style={{
                    fontSize: '1.2rem',
                    color: '#e2e8f0',
                    fontWeight: '700',
                    marginBottom: '8px',
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>
                    {edu.degree}
                  </h3>
                  <div style={{
                    fontSize: '14px',
                    color: '#22d3ee',
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    {edu.institution}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    color: '#94a3b8'
                  }}>
                    <MapPin size={14} />
                    {edu.location}
                  </div>
                </div>
                <div style={{
                  padding: '4px 12px',
                  background: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '12px',
                  fontSize: '11px',
                  color: '#3b82f6',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {edu.year}
                </div>
              </div>

              <div style={{
                marginTop: '16px',
                padding: '12px',
                background: 'rgba(59, 130, 246, 0.05)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '6px',
                fontSize: '13px',
                color: '#94a3b8'
              }}>
                📅 {edu.period}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Focus */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(34, 211, 238, 0.1))',
        border: '2px solid #3b82f6',
        borderRadius: '16px',
        padding: '40px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          animation: 'rotate 20s linear infinite',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '24px'
          }}>
            <Target size={24} style={{ color: '#f59e0b' }} />
            <h2 style={{
              fontSize: '1.8rem',
              color: '#22d3ee',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              margin: 0
            }}>
              Current Focus
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px'
          }}>
            {focus.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '20px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: `1px solid ${item.color}40`,
                    borderRadius: '8px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = item.color;
                    e.currentTarget.style.boxShadow = `0 0 20px ${item.color}40`;
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${item.color}40`;
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <IconComponent size={28} style={{ color: item.color }} />
                  <span style={{
                    fontSize: '14px',
                    color: '#e2e8f0',
                    fontWeight: '700',
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}