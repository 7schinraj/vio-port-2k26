import { motion } from 'framer-motion';
import './TimelineItem.css';

function TimelineItem({ data, index }) {
  return (
    <motion.div
      className="timeline-item"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, ease: 'easeOut', delay: index * 0.06 }}
    >
      <div className="timeline-item__dot" />
      <div className="timeline-item__content">
        <div className="timeline-item__header">
          <h3 className="timeline-item__role">{data.role || data.degree}</h3>
          <span className="timeline-item__period">{data.period}</span>
        </div>
        <p className="timeline-item__company">
          {data.company || data.institution}
          {data.location && <span className="timeline-item__location"> — {data.location}</span>}
        </p>
        {data.description && (
          <p className="timeline-item__description">{data.description}</p>
        )}
        {data.highlights && (
          <ul className="timeline-item__highlights">
            {data.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default TimelineItem;
