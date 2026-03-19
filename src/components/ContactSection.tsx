'use client';

import { useState, FormEvent } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import SectionWrapper from './SectionWrapper';
import { siteConfig, contactContent } from '@/data/content';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <SectionWrapper id="contact">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent">
        {contactContent.heading}
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-lg mx-auto">
        {contactContent.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Social links */}
        <div className="flex flex-col justify-center gap-6">
          <h3 className="text-xl font-semibold text-white">소셜 미디어</h3>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 text-gray-300 hover:text-primary-400 transition-colors group"
          >
            <span className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary-500/30 transition-colors">
              <FiMail className="text-xl" />
            </span>
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-gray-300 hover:text-primary-400 transition-colors group"
          >
            <span className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary-500/30 transition-colors">
              <FiGithub className="text-xl" />
            </span>
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-gray-300 hover:text-primary-400 transition-colors group"
          >
            <span className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary-500/30 transition-colors">
              <FiLinkedin className="text-xl" />
            </span>
            LinkedIn
          </a>
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {sent && (
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
              메시지가 전송되었습니다! 감사합니다.
            </div>
          )}
          <input
            type="text"
            placeholder="이름"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-colors"
          />
          <input
            type="email"
            placeholder="이메일"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-colors"
          />
          <textarea
            placeholder="메시지"
            required
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-colors resize-none"
          />
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold hover:from-primary-600 hover:to-accent-600 transition-all hover:scale-[1.02] shadow-lg shadow-purple-500/20"
          >
            보내기
          </button>
        </form>
      </div>
    </SectionWrapper>
  );
}
