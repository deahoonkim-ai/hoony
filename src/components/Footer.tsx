import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { siteConfig } from '@/data/content';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          &copy; 2026 {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-gray-500 hover:text-primary-400 transition-colors"
          >
            <FiMail className="text-lg" />
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary-400 transition-colors"
          >
            <FiGithub className="text-lg" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary-400 transition-colors"
          >
            <FiLinkedin className="text-lg" />
          </a>
        </div>
      </div>
    </footer>
  );
}
