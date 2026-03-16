import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiCalendar } from 'react-icons/fi';
import './ProjectCard.css';

function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.3, ease: 'easeOut', delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="project-card__header">
        <div className="project-card__title-row">
          <h3 className="project-card__title">{project.title}</h3>
          <div className="project-card__links">
            {project.liveLink && project.liveLink !== '#' && (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label="Live demo">
                <FiExternalLink />
              </a>
            )}
            {project.githubLink && project.githubLink !== '#' && (
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FiGithub />
              </a>
            )}
          </div>
        </div>
        <span className="project-card__period">
          <FiCalendar size={14} />
          {project.period}
        </span>
      </div>

      <p className="project-card__description">{project.description}</p>

      <ul className="project-card__highlights">
        {project.highlights.map((item, i) => (
          <li key={i} className="project-card__highlight">{item}</li>
        ))}
      </ul>

      <div className="project-card__tech">
        {project.techStack.map((tech, i) => (
          <span key={i} className="project-card__tag">{tech}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default ProjectCard;
