import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '김대훈 | 포트폴리오',
  description:
    '김대훈의 개인 포트폴리오 웹사이트입니다. 풀스택 개발자로서의 프로젝트와 기술 스택을 소개합니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
