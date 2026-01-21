import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Send, MessageSquare, ExternalLink, Zap } from 'lucide-react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [terminalText, setTerminalText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  const fullText = "Establishing communication channels...";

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

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "rohit2703rathod@gmail.com",
      link: "mailto:rohit2703rathod@gmail.com",
      color: "#f59e0b",
      description: "Drop me an email anytime"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/rohit-rathod",
      link: "https://www.linkedin.com/in/rohit-rathod-31400a292/",
      color: "#3b82f6",
      description: "Let's connect professionally"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Rohit-Rathod95",
      link: "https://github.com/Rohit-Rathod95",
      color: "#10b981",
      description: "Check out my code"
    }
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
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          background: 'rgba(59, 130, 246, 0.1)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          color: '#3b82f6',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '24px'
        }}>
          <MessageSquare size={16} />
          <span>Communication Protocol</span>
        </div>

        <h1 style={{
          fontSize: '3rem',
          color: '#22d3ee',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '16px',
          textShadow: '0 0 20px rgba(34, 211, 238, 0.4)',
          fontFamily: "'JetBrains Mono', monospace"
        }}>
          [ 📡 CONTACT ]
        </h1>

        <p style={{
          fontSize: '1.1rem',
          color: '#94a3b8',
          maxWidth: '600px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          If you'd like to <span style={{ color: '#22d3ee', fontWeight: '700' }}>connect</span> or{' '}
          <span style={{ color: '#10b981', fontWeight: '700' }}>collaborate</span>, feel free to reach out through any of these channels:
        </p>
      </div>

      {/* Contact Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        {contactMethods.map((method, idx) => {
          const IconComponent = method.icon;
          const isHovered = hoveredCard === idx;
          
          return (
            <a
              key={idx}
              href={method.link}
              target={method.label !== 'Email' ? '_blank' : undefined}
              rel={method.label !== 'Email' ? 'noopener noreferrer' : undefined}
              style={{
                textDecoration: 'none',
                display: 'block'
              }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: `2px solid ${isHovered ? method.color : 'rgba(30, 41, 59, 0.5)'}`,
                borderRadius: '16px',
                padding: '32px',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                height: '100%',
                transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: isHovered ? `0 12px 40px ${method.color}40` : 'none'
              }}>
                {/* Animated Background Glow */}
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: `radial-gradient(circle, ${method.color}15 0%, transparent 70%)`,
                  opacity: isHovered ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  pointerEvents: 'none'
                }} />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* Icon */}
                  <div style={{
                    width: '64px',
                    height: '64px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `${method.color}20`,
                    border: `2px solid ${method.color}`,
                    borderRadius: '12px',
                    marginBottom: '20px',
                    transition: 'all 0.3s ease',
                    transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)'
                  }}>
                    <IconComponent size={32} style={{ color: method.color }} />
                  </div>

                  {/* Label */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '8px'
                  }}>
                    <h3 style={{
                      fontSize: '1.3rem',
                      color: '#e2e8f0',
                      fontWeight: '700',
                      margin: 0,
                      fontFamily: "'JetBrains Mono', monospace"
                    }}>
                      {method.label}
                    </h3>
                    {method.label !== 'Email' && (
                      <ExternalLink 
                        size={16} 
                        style={{ 
                          color: method.color,
                          opacity: isHovered ? 1 : 0.5,
                          transition: 'opacity 0.3s ease'
                        }} 
                      />
                    )}
                  </div>

                  {/* Description */}
                  <p style={{
                    fontSize: '13px',
                    color: '#64748b',
                    marginBottom: '16px',
                    fontStyle: 'italic'
                  }}>
                    {method.description}
                  </p>

                  {/* Value */}
                  <div style={{
                    padding: '12px 16px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    border: `1px solid ${method.color}30`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: method.color,
                    fontWeight: '600',
                    fontFamily: "'JetBrains Mono', monospace",
                    wordBreak: 'break-all'
                  }}>
                    {method.value}
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Call to Action Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(236, 72, 153, 0.1))',
        border: '2px solid #3b82f6',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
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
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '56px',
            height: '56px',
            background: 'linear-gradient(135deg, #3b82f6, #ec4899)',
            borderRadius: '50%',
            marginBottom: '16px',
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)'
          }}>
            <Send size={28} style={{ color: '#fff' }} />
          </div>

          <h2 style={{
            fontSize: '1.8rem',
            color: '#e2e8f0',
            fontWeight: '700',
            marginBottom: '12px',
            fontFamily: "'JetBrains Mono', monospace"
          }}>
            Let's Build Something Amazing
          </h2>

          <p style={{
            fontSize: '1rem',
            color: '#94a3b8',
            maxWidth: '600px',
            margin: '0 auto 24px',
            lineHeight: '1.6'
          }}>
            Whether it's a project collaboration, a job opportunity, or just a tech chat —{' '}
            <span style={{ color: '#22d3ee', fontWeight: '700' }}>I'm always open to connect!</span>
          </p>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '20px',
              fontSize: '12px',
              color: '#10b981',
              fontWeight: '600'
            }}>
              <Zap size={14} />
              <span>Quick Responder</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '20px',
              fontSize: '12px',
              color: '#3b82f6',
              fontWeight: '600'
            }}>
              <MessageSquare size={14} />
              <span>Open to Opportunities</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add rotation animation */}
      <style>{`
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}