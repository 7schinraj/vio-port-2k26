import { useTheme } from '../context/ThemeContext';
import { useSidebar } from '../context/SidebarContext';
import { FiSun, FiMoon, FiMenu } from 'react-icons/fi';
import './Topbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const { toggleSidebar } = useSidebar();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="topbar">
      <div className="topbar__inner container">
        <a href="#home" className="topbar__logo" onClick={(e) => handleNavClick(e, '#home')}>
          <span className="topbar__logo-text">
            Chin<span className="highlight">raj</span>
          </span>
        </a>

        <nav className="topbar__nav">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="topbar__nav-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          <button
            className="topbar__theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>

          <button
            className="topbar__menu-btn"
            onClick={toggleSidebar}
            aria-label="Open menu"
          >
            <FiMenu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
