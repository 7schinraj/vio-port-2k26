import { motion } from 'framer-motion';
import { educationData } from '../../data/portfolioData';
import { FiMapPin, FiCalendar } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle';
import './Education.css';

function Education() {
  return (
    <section id="education" className="section-alt">
      <div className="container">
        <SectionTitle
          title="Education"
          subtitle="My academic background and qualifications"
        />

        <div className="education__grid">
          {educationData.map((edu, index) => (
            <motion.article
              key={`${edu.degree}-${edu.period}`}
              className="education__card"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, ease: 'easeOut', delay: index * 0.05 }}
            >
              <h3 className="education__degree">{edu.degree}</h3>
              <p className="education__institution">{edu.institution}</p>
              <div className="education__meta">
                <span><FiMapPin size={14} /> {edu.location}</span>
                <span><FiCalendar size={14} /> {edu.period}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
