import { Link, useLocation } from "react-router-dom";
import { Home, User, Cpu, Rocket, Radio, Terminal } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", label: "Home", icon: Home, code: "HOME" },
    { path: "/about", label: "Commander", icon: User, code: "CMD" },
    { path: "/skills", label: "Systems", icon: Cpu, code: "SYS" },
    { path: "/projects", label: "Missions", icon: Rocket, code: "MSN" },
    { path: "/contact", label: "Comms", icon: Radio, code: "COM" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="logo">
        <Terminal className="logo-icon" size={20} />
        <span className="logo-text">ROHIT_RATHOD</span>
        <span className="logo-status">[ACTIVE]</span>
      </div>
      
      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActive ? "active" : ""}`}
            >
              <Icon className="nav-icon" size={16} />
              <span className="nav-label">{item.label}</span>
              <span className="nav-code">{item.code}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}