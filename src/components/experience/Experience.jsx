import { experienceData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import TimelineItem from './TimelineItem';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          title="Experience"
          subtitle="My professional journey and contributions"
        />

        <div className="experience__timeline">
          {experienceData.map((exp, index) => (
            <TimelineItem key={index} data={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
