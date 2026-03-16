import { motion } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import SkillCard from './SkillCard';
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle title="Skills" subtitle="Technologies and tools I work with" />

        <div className="skills__grid">
          {skillsData.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <motion.div
                key={index}
                className="skills__category"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: index * 0.04 }}
              >
                <div className="skills__category-header">
                  <div className="skills__category-icon-wrap">
                    <CategoryIcon className="skills__category-icon" size={18} />
                  </div>
                  <div className="skills__category-info">
                    <h3 className="skills__category-title">{category.category}</h3>
                    <span className="skills__category-count">
                      {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                </div>
                <div className="skills__list">
                  {category.skills.map((skill, i) => (
                    <SkillCard key={i} name={skill.name} icon={skill.icon} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
