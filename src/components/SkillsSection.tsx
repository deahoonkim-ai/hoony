'use client';

import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiTailwindcss,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import SectionWrapper from './SectionWrapper';
import { skills } from '@/data/content';

const iconMap: Record<string, IconType> = {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiTailwindcss,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent">
        기술 스택
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-lg mx-auto">
        다양한 기술과 도구를 활용하여 프로젝트를 진행합니다
      </p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
      >
        {skills.map((skill) => {
          const Icon = iconMap[skill.icon];
          return (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10 hover:scale-105 transition-all cursor-default"
            >
              {Icon && <Icon className="text-3xl text-primary-400" />}
              <span className="text-sm text-gray-300 font-medium">{skill.name}</span>
              <span className="text-xs text-gray-500">{skill.category}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
