import React, { useState, useEffect } from 'react';
import { Sun, Moon, Share2, Menu, X } from 'lucide-react';
import { DangLioFullLogo } from './DangLioLogo';

const NAV_ITEMS = [
  { id: 'home', href: '#home', label: 'Giới thiệu' },
  { id: 'projects', href: '#projects', label: 'Dự án' },
  { id: 'certificates', href: '#certificates', label: 'Chứng nhận' },
  { id: 'skills', href: '#skills', label: 'Kỹ năng' },
  { id: 'services', href: '#services', label: 'Dịch vụ' },
  { id: 'socials', href: '#socials', label: 'Liên hệ' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onShare,
  onOpenContact,
  fullName = '',
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);

      // Lightweight ScrollSpy based on viewport offset
      const offset = 150;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4EC]/92 dark:bg-[#11100E]/92 backdrop-blur-md border-b border-[#E4DDD0] dark:border-[#2C2823] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7234] rounded-lg shrink-0"
          title={fullName || 'Đăng Lio Portfolio'}
        >
          <DangLioFullLogo />
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#6B6256] dark:text-[#A8A095]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#1C1915] dark:text-[#F4F0E8] font-semibold'
                    : 'hover:text-[#1C1915] dark:hover:text-[#F4F0E8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#9A7234] dark:bg-[#D4A962]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onShare && (
            <button
              type="button"
              onClick={onShare}
              title="Sao chép liên kết trang"
              aria-label="Sao chép liên kết trang"
              className="p-2 rounded-lg text-[#6B6256] dark:text-[#A8A095] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#221F1B] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Chuyển sang giao diện Sáng ấm' : 'Chuyển sang giao diện Tối ấm'}
            aria-label="Chuyển đổi giao diện Sáng/Tối"
            className="p-2 rounded-lg text-[#6B6256] dark:text-[#A8A095] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#221F1B] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#D4A962]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {onOpenContact && (
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] hover:opacity-85 active:scale-[0.98] transition-all cursor-pointer"
            >
              Hợp tác
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-[#5B5349] dark:text-[#C5BDB1] hover:bg-[#EFEAE0] dark:hover:bg-[#221F1B] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Subtle 2px warm brass reading progress bar */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#9A7234] dark:bg-[#D4A962] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4DDD0] dark:border-[#2C2823] bg-[#F7F4EC] dark:bg-[#11100E] px-5 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#9A7234] dark:text-[#D4A962]'
                    : 'font-medium text-[#5B5349] dark:text-[#C5BDB1] hover:text-[#1C1915] dark:hover:text-[#F4F0E8]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {onOpenContact && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full mt-2 py-2.5 rounded-lg text-xs font-semibold bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E]"
            >
              Gửi lời mời hợp tác
            </button>
          )}
        </div>
      )}
    </header>
  );
}
