'use client';

import SectionWrapper from './SectionWrapper';
import ProjectCard from './ProjectCard';
import { projects } from '@/data/content';

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent">
        프로젝트
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-lg mx-auto">
        주요 프로젝트를 소개합니다
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
