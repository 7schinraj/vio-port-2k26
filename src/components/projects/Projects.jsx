import { projectsData } from '../../data/portfolioData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import SectionTitle from '../common/SectionTitle';
import ProjectCard from './ProjectCard';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="section-alt">
      <div className="container">
        <SectionTitle
          title="Projects"
          subtitle="Some of the projects I've built and contributed to"
        />

        <Swiper
          className="projects__swiper"
          modules={[Navigation, Pagination, Autoplay, A11y]}
          navigation
          a11y={{
            prevSlideMessage: 'Previous project',
            nextSlideMessage: 'Next project',
            paginationBulletMessage: 'Go to project {{index}}',
          }}
          pagination={{ clickable: true }}
          loop
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          speed={700}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1 },
            940: { slidesPerView: 2 },
          }}
        >
          {projectsData.map((project, index) => (
            <SwiperSlide key={project.title}>
              <ProjectCard project={project} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Projects;
