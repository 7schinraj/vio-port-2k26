import { useSidebar } from '../context/SidebarContext';
import { useTheme } from '../context/ThemeContext';
import { FiX, FiSun, FiMoon, FiHome, FiUser, FiCode, FiFolder, FiBriefcase, FiMail } from 'react-icons/fi';
import './Sidebar.css';

const navLinks = [
  { label: 'Home', href: '#home', icon: <FiHome /> },
  { label: 'About', href: '#about', icon: <FiUser /> },
  { label: 'Skills', href: '#skills', icon: <FiCode /> },
  { label: 'Projects', href: '#projects', icon: <FiFolder /> },
  { label: 'Experience', href: '#experience', icon: <FiBriefcase /> },
  { label: 'Contact', href: '#contact', icon: <FiMail /> },
];

function Sidebar() {
  const { isOpen, closeSidebar } = useSidebar();
  const { theme, toggleTheme } = useTheme();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    closeSidebar();
    const element = document.querySelector(href);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'sidebar-overlay--active' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__header">
          <span className="sidebar__logo">
            Chin<span className="highlight">raj</span>
          </span>
          <button className="sidebar__close" onClick={closeSidebar} aria-label="Close menu">
            <FiX size={22} />
          </button>
        </div>

        <nav className="sidebar__nav">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="sidebar__nav-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              <span className="sidebar__nav-icon">{link.icon}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="sidebar__footer">
          <button className="sidebar__theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
