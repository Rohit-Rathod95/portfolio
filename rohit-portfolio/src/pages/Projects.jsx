import React, { useState, useEffect } from 'react';
import { Rocket, Filter, Search, ExternalLink, Cpu, Database, Cloud, Code, Target, CheckCircle, Clock } from 'lucide-react';

export default function MissionsControl() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
      {
  title: "Smart Student Life Assistant",
  missionCode: "MISSION-001",
  link: "https://github.com/Rohit-Rathod95/smart-student-assistant",
  description: "An AI-first mobile assistant for students that converts handwritten notes into structured study material, intelligently parses timetables, auto-plans daily schedules, and tracks execution using Gemini AI and on-device OCR.",
  status: "done",
  techStack: [
    "Expo React Native",
    "TypeScript",
    "Google ML Kit",
    "Gemini 2.5 Flash",
    "Firebase Authentication",
    "AsyncStorage",
    "Expo Router"
  ],
  category: "Mobile App",
  impact: "Personal AI Assistant for Students"
},
    { 
      title: "UrbanFix",
      missionCode: "MISSION-002",
      link: "https://github.com/mitesh-wani/Build.exe_NextGen",
      description: "AI-powered civic issue reporting with AWS Bedrock for fake detection & duplicate filtering",
      status: "done",
      techStack: ["React Native", "Firebase", "AWS Bedrock", "Claude Haiku", "Google Maps"],
      category: "Mobile App",
      impact: "Smart City Infrastructure"
    },
    { 
      title: "MediTrack",
      missionCode: "MISSION-003",
      link: "https://github.com/Rohit-Rathod95/meditrack-ai",
      description: "AI medication adherence platform with behavioral risk scoring & caregiver alerts",
      status: "done",
      techStack: ["React", "Next.js", "Firebase", "ML Kit", "Chart.js", "FCM"],
      category: "Healthcare",
      impact: "Patient Care Intelligence"
    },
    { 
      title: "TrustLens",
      missionCode: "MISSION-004",
      link: "https://github.com/Rohit-Rathod95/TrustLens",
      description: "GenAI financial document analyzer using AWS Bedrock for risk scoring & clause detection",
      status: "done",
      techStack: ["React", "Vite", "AWS Lambda", "AWS Bedrock", "Claude Sonnet", "API Gateway"],
      category: "FinTech",
      impact: "Financial Risk Analysis"
    },
    { 
      title: "VidyaVani",
      missionCode: "MISSION-005",
      link: "https://github.com/Rohit-Rathod95/VidyaVani",
      description: "Voice-first AI teaching assistant with 9 Indian languages & AWS Polly narration",
      status: "done",
      techStack: ["React", "Node.js", "AWS Bedrock", "AWS Polly", "Deepgram", "Tailwind"],
      category: "EdTech",
      impact: "Educational Accessibility"
    },
    { 
      title: "Campus Connect",
      missionCode: "MISSION-006",
      link: "https://github.com/Rohit-Rathod95/Campus_Connect",
      description: "Full-stack student accommodation platform with JWT auth & interactive maps",
      status: "done",
      techStack: ["React", "Node.js", "Express", "MySQL", "JWT", "Leaflet.js"],
      category: "Web App",
      impact: "Student Housing Solutions"
    },
    { 
      title: "QR Attendance System",
      missionCode: "MISSION-007",
      link: "https://github.com/Rohit-Rathod95/qr-attendance-system",
      description: "Dynamic time-sensitive QR-based attendance & facility authentication system",
      status: "done",
      techStack: ["React", "Vite", "Node.js", "Express", "MySQL", "JWT", "QR Code"],
      category: "EdTech",
      impact: "Campus Security & Tracking"
    },
    { 
      title: "Doubt Solving Chatbot",
      missionCode: "MISSION-008",
      link: "https://github.com/Rohit-Rathod95/Doubt-Solving-ChatBot",
      description: "AI-powered JEE/NEET doubt solver with step-by-step solutions using Google Gemini",
      status: "done",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Google Gemini", "KaTeX"],
      category: "EdTech",
      impact: "Exam Preparation Assistant"
    },
    { 
      title: "Document Similarity Checker",
      missionCode: "MISSION-009",
      link: "https://github.com/Rohit-Rathod95/Document-checker",
      description: "OCR-based document comparison tool using Tesseract & NLP similarity algorithms",
      status: "done",
      techStack: ["Node.js", "Express", "Tesseract.js", "pdf-poppler", "Natural NLP", "Multer"],
      category: "AI/ML",
      impact: "Document Analysis & Scoring"
    },
    { 
      title: "StreetServe",
      missionCode: "MISSION-010",
      link: "https://github.com/Rohit-Rathod95/StreetServe",
      description: "Real-time pre-ordering platform for street vendors with Firebase & instant alerts",
      status: "progress",
      techStack: ["React", "Firebase", "Firestore", "Real-time DB", "FCM"],
      category: "Web App",
      impact: "Street Food Digitization"
    },
    { 
      title: "HireFlow-AI",
      missionCode: "MISSION-011",
      link: "https://github.com/Rohit-Rathod95/Hireflow-AI",
      description: "AI-powered ATS with resume parsing, explainable matching & AWS-native architecture",
      status: "progress",
      techStack: ["React", "AWS Lambda", "AWS S3", "NLP", "Resume Parser", "API Gateway"],
      category: "AI/ML",
      impact: "Recruitment Intelligence"
    },
  ];

  const categories = ['all', 'AI/ML', 'EdTech', 'Healthcare', 'FinTech', 'Web App','Mobile App'];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: projects.length,
    completed: projects.filter(p => p.status === 'done').length,
    active: projects.filter(p => p.status === 'progress').length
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
      {/* Header Section */}
      <div style={{ marginBottom: '48px' }}>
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
          <Rocket size={16} />
          <span>Mission Archive</span>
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
          [ 🛰 MISSIONS ]
        </h1>

        <p style={{
          color: '#94a3b8',
          fontSize: '1.1rem',
          maxWidth: '700px',
          lineHeight: '1.8',
          marginBottom: '32px'
        }}>
          Full-stack projects spanning <span style={{ color: '#22d3ee', fontWeight: '700' }}>AI/ML</span>, <span style={{ color: '#22d3ee', fontWeight: '700' }}>cloud infrastructure</span>, and <span style={{ color: '#22d3ee', fontWeight: '700' }}>backend systems</span>. Each mission showcases end-to-end development from concept to implementation.
        </p>

        {/* Stats Dashboard */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '16px',
          marginBottom: '40px'
        }}>
          <div style={{
            padding: '20px',
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid #1e293b',
            borderRadius: '8px',
            borderLeft: '3px solid #3b82f6'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#3b82f6', fontFamily: "'JetBrains Mono', monospace" }}>
              {stats.total}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Total Missions
            </div>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid #1e293b',
            borderRadius: '8px',
            borderLeft: '3px solid #10b981'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981', fontFamily: "'JetBrains Mono', monospace" }}>
              {stats.completed}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Completed
            </div>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid #1e293b',
            borderRadius: '8px',
            borderLeft: '3px solid #facc15'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#facc15', fontFamily: "'JetBrains Mono', monospace" }}>
              {stats.active}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>
              In Progress
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          {/* Search */}
          <div style={{ 
            flex: '1 1 300px',
            position: 'relative'
          }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#3b82f6',
              pointerEvents: 'none'
            }} />
            <input
              type="text"
              placeholder="Search missions, tech stack..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px 12px 44px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid #1e293b',
                borderRadius: '6px',
                color: '#e2e8f0',
                fontSize: '14px',
                fontFamily: "'JetBrains Mono', monospace",
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
                e.target.style.boxShadow = '0 0 15px rgba(59, 130, 246, 0.3)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#1e293b';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Filter Buttons */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <Filter size={18} style={{ color: '#22d3ee', marginRight: '4px' }} />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '10px 18px',
                  background: filter === cat ? 'rgba(59, 130, 246, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                  border: `1px solid ${filter === cat ? '#3b82f6' : '#1e293b'}`,
                  borderRadius: '6px',
                  color: filter === cat ? '#3b82f6' : '#94a3b8',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace",
                  transition: 'all 0.3s ease',
                  boxShadow: filter === cat ? '0 0 20px rgba(59, 130, 246, 0.3)' : 'none'
                }}
                onMouseEnter={(e) => {
                  if (filter !== cat) {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.color = '#3b82f6';
                    e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (filter !== cat) {
                    e.target.style.borderColor = '#1e293b';
                    e.target.style.color = '#94a3b8';
                    e.target.style.background = 'rgba(15, 23, 42, 0.6)';
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
        gap: '24px'
      }}>
        {filteredProjects.map((project, i) => (
          <div
            key={i}
            style={{
              background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7))',
              border: '1px solid #1e293b',
              borderRadius: '12px',
              padding: '24px',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.4s ease',
              backdropFilter: 'blur(10px)',
              animation: `fadeInUp 0.6s ease-out ${i * 0.1}s backwards`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#3b82f6';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(59, 130, 246, 0.3), inset 0 0 40px rgba(59, 130, 246, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1e293b';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Top Border Animation */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '2px',
              background: 'linear-gradient(90deg, #3b82f6, #22d3ee)',
              transform: 'scaleX(0)',
              transformOrigin: 'left',
              transition: 'transform 0.4s ease'
            }} />

            {/* Mission Code */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <span style={{
                fontSize: '10px',
                color: '#22d3ee',
                fontWeight: '700',
                letterSpacing: '1.5px',
                fontFamily: "'JetBrains Mono', monospace"
              }}>
                {project.missionCode}
              </span>

              {/* Status Badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: '20px',
                border: `1px solid ${project.status === 'done' ? '#22c55e' : '#facc15'}`,
                background: project.status === 'done' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(250, 204, 21, 0.1)',
                fontSize: '10px',
                fontWeight: '600',
                color: project.status === 'done' ? '#22c55e' : '#facc15',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {project.status === 'done' ? <CheckCircle size={12} /> : <Clock size={12} />}
                {project.status === 'done' ? 'Completed' : 'In Progress'}
              </div>
            </div>

            {/* Title & Category */}
            <div style={{ marginBottom: '12px' }}>
              <h3 style={{
                fontSize: '20px',
                color: '#e2e8f0',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '6px',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '700'
              }}>
                {project.title}
              </h3>
              <div style={{
                display: 'inline-block',
                padding: '4px 10px',
                background: 'rgba(34, 211, 238, 0.1)',
                border: '1px solid rgba(34, 211, 238, 0.3)',
                borderRadius: '4px',
                fontSize: '10px',
                color: '#22d3ee',
                fontWeight: '600',
                letterSpacing: '1px'
              }}>
                {project.category}
              </div>
            </div>

            {/* Description */}
            <p style={{
              color: '#94a3b8',
              fontSize: '13px',
              lineHeight: '1.6',
              marginBottom: '16px',
              minHeight: '60px'
            }}>
              {project.description}
            </p>

            {/* Impact Badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              background: 'rgba(16, 185, 129, 0.05)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '6px',
              marginBottom: '16px'
            }}>
              <Target size={14} style={{ color: '#10b981' }} />
              <span style={{
                fontSize: '11px',
                color: '#10b981',
                fontWeight: '600',
                letterSpacing: '0.5px'
              }}>
                {project.impact}
              </span>
            </div>

            {/* Tech Stack */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '10px',
                color: '#22d3ee',
                fontWeight: '700',
                letterSpacing: '1.5px',
                marginBottom: '10px',
                textTransform: 'uppercase',
                fontFamily: "'JetBrains Mono', monospace"
              }}>
                Tech Stack:
              </div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '11px',
                      padding: '5px 12px',
                      borderRadius: '4px',
                      border: '1px solid #1e293b',
                      color: '#22d3ee',
                      background: 'rgba(34, 211, 238, 0.05)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      transition: 'all 0.3s ease',
                      fontFamily: "'JetBrains Mono', monospace"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#22d3ee';
                      e.target.style.background = 'rgba(34, 211, 238, 0.15)';
                      e.target.style.boxShadow = '0 0 10px rgba(34, 211, 238, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = '#1e293b';
                      e.target.style.background = 'rgba(34, 211, 238, 0.05)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: '#3b82f6',
                border: '2px solid #3b82f6',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '12px',
                fontWeight: '600',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontFamily: "'JetBrains Mono', monospace",
                transition: 'all 0.3s ease',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#22d3ee';
                e.target.style.borderColor = '#22d3ee';
                e.target.style.boxShadow = '0 0 30px rgba(34, 211, 238, 0.6)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#3b82f6';
                e.target.style.borderColor = '#3b82f6';
                e.target.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.4)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <Code size={16} />
              View Source
              <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredProjects.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          color: '#94a3b8'
        }}>
          <Rocket size={48} style={{ color: '#3b82f6', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.5rem', color: '#e2e8f0', marginBottom: '8px' }}>
            No Missions Found
          </h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}