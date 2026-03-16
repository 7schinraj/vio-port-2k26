import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import Button from '../common/Button';
import ResumePreview from '../common/ResumePreview';
import resumePdf from '../../assets/CHINRAJ.P.pdf';
import './Hero.css';

const AVATAR_URL = 'https://chinraj-dev.vercel.app/assets/e79e1f3fae71c8283db692fe0104b99df341df9e-2NuGjZjl.png';

const roles = [
  'Full Stack Developer',
  'Python Developer',
  'AI Engineer',
  'React Developer',
  'API Architect',
];

const heroMetrics = [
  { label: 'Experience', value: '2.5+ Years' },
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Core Stack', value: 'React + Python' },
];

function useTypewriter(words) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const getTypeDelay = useCallback((char, pos) => {
    // First letter - slight hesitation like picking up a pen
    if (pos === 0) return 250;
    // After a space - small natural pause like lifting hand between words
    if (char === ' ') return 180;
    // Capital letters - slightly slower, like writing with intention
    if (char === char.toUpperCase() && char !== char.toLowerCase()) return 200;
    // Random human variation: base 140ms +/- 40ms jitter
    return 140 + Math.floor(Math.random() * 80) - 40;
  }, []);

  const getDeleteDelay = useCallback((pos, total) => {
    // Start erasing slow, accelerate as it goes
    const progress = 1 - (pos / total);
    return 40 + Math.floor((1 - progress) * 50);
  }, []);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        const nextChar = currentWord[text.length];
        const delay = getTypeDelay(nextChar, text.length, currentWord.length);
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, delay);
      } else {
        // Finished typing - pause to let user read
        timeout = setTimeout(() => setIsDeleting(true), 2400);
      }
    } else {
      if (text.length > 0) {
        const delay = getDeleteDelay(text.length, currentWord.length);
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, delay);
      } else {
        // Finished deleting - pause before next word
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }, 700);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, wordIndex, isDeleting, words, getTypeDelay, getDeleteDelay]);

  return text;
}

function Hero() {
  const typedRole = useTypewriter(roles);
  const [showResume, setShowResume] = useState(false);

  return (
    <section id="home" className="hero">
      <div className="container hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            Available for opportunities
          </span>

          <h1 className="hero__name">
            {personalInfo.name}
          </h1>

          <div className="hero__title">
            <span className="hero__title-static">I'm a </span>
            <span className="hero__title-typed highlight">{typedRole}</span>
            <span className="hero__cursor" />
          </div>

          <p className="hero__subtitle">
            Full-stack engineer focused on hiring-ready outcomes: scalable products,
            reliable APIs, and AI integrations that improve delivery speed and user experience.
          </p>

          <div className="hero__actions">
            <Button
              variant="primary"
              href="#projects"
              icon={<FiArrowRight />}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              icon={<FiEye />}
              onClick={() => setShowResume(true)}
            >
              Resume
            </Button>
            <a href={personalInfo.linkedin} className="hero__social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={18} />
            </a>
            <a href={personalInfo.github} className="hero__social-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub size={18} />
            </a>
          </div>

          <div className="hero__stats" aria-label="Professional highlights">
            {heroMetrics.map((item, i) => (
              <span key={item.label} className="hero__stat">
                {i > 0 && <span className="hero__stat-dot" />}
                <span className="hero__stat-value">{item.value}</span>
                <span className="hero__stat-label">{item.label}</span>
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <div className="hero__avatar">
            <img src={AVATAR_URL} alt={`${personalInfo.name} - Developer`} className="hero__avatar-img" />
          </div>
          <div className="hero__avatar-ring" />
        </motion.div>
      </div>

      <ResumePreview show={showResume} onClose={() => setShowResume(false)} pdfUrl={resumePdf} />
    </section>
  );
}

export default Hero;
