export const siteConfig = {
  name: '김대훈',
  nameEn: 'Kim Daehoon',
  title: '풀스택 개발자',
  email: 'daehoon.kim@example.com',
  github: 'https://github.com/deahoonkim-ai',
  linkedin: 'https://linkedin.com/in/daehoonkim',
};

export const heroContent = {
  greeting: '안녕하세요',
  intro: '창의적인 웹 경험을 만드는',
  name: '김대훈',
  role: '풀스택 개발자',
  description:
    '사용자 중심의 인터랙티브한 웹 애플리케이션을 개발합니다. 새로운 기술을 배우고 적용하는 것을 좋아하며, 깔끔한 코드와 아름다운 UI를 추구합니다.',
  cta: '프로젝트 보기',
};

export const skills = [
  { name: 'React', icon: 'SiReact', category: 'Frontend' },
  { name: 'Next.js', icon: 'SiNextdotjs', category: 'Frontend' },
  { name: 'TypeScript', icon: 'SiTypescript', category: 'Language' },
  { name: 'JavaScript', icon: 'SiJavascript', category: 'Language' },
  { name: 'Node.js', icon: 'SiNodedotjs', category: 'Backend' },
  { name: 'Python', icon: 'SiPython', category: 'Language' },
  { name: 'PostgreSQL', icon: 'SiPostgresql', category: 'Database' },
  { name: 'Docker', icon: 'SiDocker', category: 'DevOps' },
  { name: 'Git', icon: 'SiGit', category: 'Tool' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'Frontend' },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    title: 'AI 챗봇 플랫폼',
    description:
      '자연어 처리 기반의 지능형 챗봇 플랫폼입니다. 실시간 대화, 감정 분석, 다국어 지원 기능을 포함합니다.',
    tech: ['React', 'Node.js', 'Python', 'MongoDB'],
    github: '#',
    demo: '#',
  },
  {
    title: '실시간 협업 도구',
    description:
      '팀원들과 실시간으로 문서를 편집하고 공유할 수 있는 협업 플랫폼입니다. WebSocket 기반의 실시간 동기화를 지원합니다.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSocket'],
    github: '#',
    demo: '#',
  },
  {
    title: 'E-커머스 대시보드',
    description:
      '판매 데이터를 시각화하고 재고를 관리하는 관리자 대시보드입니다. 차트와 통계 기능을 제공합니다.',
    tech: ['React', 'Tailwind CSS', 'Express', 'MySQL'],
    github: '#',
    demo: '#',
  },
];

export const contactContent = {
  heading: '연락하기',
  description:
    '프로젝트 협업이나 문의사항이 있으시면 편하게 연락해주세요. 빠른 시일 내에 답변 드리겠습니다.',
};

export const navLinks = [
  { label: '홈', href: '#hero' },
  { label: '기술', href: '#skills' },
  { label: '프로젝트', href: '#projects' },
  { label: '블로그', href: '/blog' },
  { label: '연락처', href: '#contact' },
];
