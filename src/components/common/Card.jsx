import { motion } from 'framer-motion';
import './Card.css';

function Card({ children, className = '', hover = true, delay = 0 }) {
  return (
    <motion.div
      className={`card ${hover ? 'card--hover' : ''} ${className}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.3, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
}

export default Card;
