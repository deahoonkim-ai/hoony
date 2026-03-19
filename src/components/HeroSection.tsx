'use client';

import { motion } from 'framer-motion';
import { heroContent } from '@/data/content';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-violet-800 to-blue-900 animate-gradient" />

      {/* Floating shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-2/3 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float-delay" />
        <div className="absolute bottom-1/4 left-1/2 w-48 h-48 bg-violet-500/20 rounded-full blur-3xl animate-float-delay-2" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-3xl"
      >
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-purple-200 mb-4"
        >
          {heroContent.greeting} 👋
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-200 mb-2"
        >
          {heroContent.intro}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent"
        >
          {heroContent.name}
          <span className="block text-3xl md:text-4xl mt-2 font-semibold text-purple-200">
            {heroContent.role}
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-gray-300 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          {heroContent.description}
        </motion.p>

        <motion.a
          variants={itemVariants}
          href="#projects"
          className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold hover:from-primary-600 hover:to-accent-600 transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
        >
          {heroContent.cta}
        </motion.a>
      </motion.div>
    </section>
  );
}
