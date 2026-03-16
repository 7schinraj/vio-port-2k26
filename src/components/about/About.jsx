import { motion } from 'framer-motion';
import { FiCalendar, FiFolder, FiLayers, FiBriefcase, FiMapPin } from 'react-icons/fi';
import { aboutData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import './About.css';

const stats = [
  { value: '2.5+', label: 'Years Experience', icon: FiCalendar },
  { value: '4+', label: 'Projects Built', icon: FiFolder },
  { value: '6+', label: 'Tech Stacks', icon: FiLayers },
];

function About() {
  return (
    <section id="about" className="section-alt">
      <div className="container">
        <SectionTitle title="About" subtitle="A quick overview of my background and experience" />

        <div className="about__stats">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                className="about__stat"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: i * 0.05 }}
              >
                <Icon className="about__stat-icon" size={20} />
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="about__content">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <p className="about__description">{aboutData.description}</p>
          </motion.div>

          <motion.div
            className="about__details"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.06 }}
          >
            <div className="about__detail">
              <FiBriefcase className="about__detail-icon" size={18} />
              <div>
                <span className="about__detail-label">Current Role</span>
                <span className="about__detail-value">{aboutData.currentRole}</span>
                <span className="about__detail-sub">{aboutData.currentCompany}</span>
              </div>
            </div>
            <div className="about__detail">
              <FiMapPin className="about__detail-icon" size={18} />
              <div>
                <span className="about__detail-label">Location</span>
                <span className="about__detail-value">{aboutData.currentLocation}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
