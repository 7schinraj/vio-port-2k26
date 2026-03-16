import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">
            Chin<span className="highlight">raj</span> P
          </span>
          <p className="footer__tagline">Full Stack Developer (AI-Powered)</p>
        </div>

        <div className="footer__social">
          <a href={`mailto:${personalInfo.email}`} className="footer__social-link" aria-label="Email">
            <FiMail size={18} />
          </a>
          <a href={personalInfo.linkedin} className="footer__social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={18} />
          </a>
          <a href={personalInfo.github} className="footer__social-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub size={18} />
          </a>
        </div>

        <p className="footer__copy">
          &copy; {currentYear} Chinraj P. Built with <FiHeart size={14} className="footer__heart" /> and React
        </p>
      </div>
    </footer>
  );
}

export default Footer;
