import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import resumePdf from '../../assets/CHINRAJ.P.pdf';
import './WelcomePopup.css';

const STORAGE_KEY = 'portfolio_welcomed';

function WelcomePopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => {
      setShow(true);
      localStorage.setItem(STORAGE_KEY, 'true');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setShow(false);

  const handleExplore = () => {
    setShow(false);
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="welcome-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
        >
          <motion.div
            className="welcome-popup"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="welcome-popup__close" onClick={handleClose} aria-label="Close">
              <FiX size={18} />
            </button>

            <div className="welcome-popup__glow" />

            <div className="welcome-popup__header">
              <span className="welcome-popup__wave">👋</span>
              <h2 className="welcome-popup__title">Welcome!</h2>
            </div>

            <p className="welcome-popup__message">
              Hi, I'm <strong>{personalInfo.name}</strong> — a {personalInfo.title} with 2.5+ years
              of experience building scalable products, APIs, and AI-powered solutions.
            </p>

            <p className="welcome-popup__sub">
              Feel free to explore my work, download my resume, or reach out directly.
            </p>

            <div className="welcome-popup__actions">
              <button className="welcome-popup__btn welcome-popup__btn--primary" onClick={handleExplore}>
                Explore Portfolio <FiArrowRight size={16} />
              </button>
              <a
                className="welcome-popup__btn welcome-popup__btn--outline"
                href={resumePdf}
                download="CHINRAJ_P_Resume.pdf"
              >
                <FiDownload size={16} /> Resume
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default WelcomePopup;
