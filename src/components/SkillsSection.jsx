import React from 'react';
import { Cpu, Code, Film } from 'lucide-react';

const DEFAULT_CATEGORIES = [
  {
    id: 'cat-tech',
    title: 'Web App, PWA & Native App',
    icon: Code,
    skills: [
      'React 18, TypeScript, Vite & Tailwind CSS',
      'Progressive Web Apps (PWA) & Vercel / GitHub Pages',
      'Thiết kế UI/UX sạch & Micro-interactions',
      'Native macOS App (SwiftUI & AppKit — DynamicMac)',
    ],
  },
  {
    id: 'cat-ai',
    title: 'AI & Tự Động Hóa Thực Chiến',
    icon: Cpu,
    skills: [
      'Gemini Vision OCR & Multimodal AI Pipelines',
      'Whisper STT & Voice Cloning (OmniVoice)',
      'Social Auto Poster (Playwright + SQLite)',
      'Kiến trúc Multi-Agent & Custom AI Workflows',
    ],
  },
  {
    id: 'cat-content',
    title: 'Nội Dung AI & Video Production',
    icon: Film,
    skills: [
      'LioDesk AI VN — Video công nghệ & model AI 3D',
      'Digital Storytelling & Kịch bản đa nền tảng',
      'Biên tập video 4K, YouTube Shorts & TikTok',
      'Xử lý âm thanh Studio & Voice Synthesis',
    ],
  },
];

export default function SkillsSection({ skillCategories = null }) {
  const categories =
    skillCategories && skillCategories.length > 0
      ? skillCategories.map((c) => ({
          ...c,
          icon: c.icon === 'Film' ? Film : c.icon === 'Code' ? Code : Cpu,
        }))
      : DEFAULT_CATEGORIES;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
      {categories.map((cat, idx) => {
        const IconComponent = cat.icon || Code;
        return (
          <div
            key={cat.id || idx}
            className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-neutral-100 dark:border-[#1E1E22]">
              <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-[#1E1E22] border border-neutral-200/80 dark:border-[#2C2C32] flex items-center justify-center text-neutral-700 dark:text-neutral-300 shrink-0">
                <IconComponent className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-neutral-950 dark:text-white leading-snug">
                {cat.title}
              </h3>
            </div>

            <ul className="space-y-2.5">
              {cat.skills.map((skill, sIdx) => (
                <li
                  key={sIdx}
                  className="flex items-start gap-2.5 text-[13px] text-neutral-600 dark:text-neutral-300 leading-snug"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600 shrink-0 mt-1.5" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
