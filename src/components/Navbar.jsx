import React, { useState } from 'react';
import { Sun, Moon, Share2, Menu, X } from 'lucide-react';
import { DangLioFullLogo } from './DangLioLogo';

const NAV_ITEMS = [
  { href: '#home', label: 'Giới thiệu' },
  { href: '#projects', label: 'Dự án' },
  { href: '#certificates', label: 'Chứng nhận' },
  { href: '#skills', label: 'Kỹ năng' },
  { href: '#socials', label: 'Kênh & Liên hệ' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onShare,
  onOpenContact,
  fullName = '',
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4EC]/92 dark:bg-[#11100E]/92 backdrop-blur-md border-b border-[#E4DDD0] dark:border-[#2C2823] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="focus:outline-none shrink-0"
          title={fullName || 'Đăng Lio Portfolio'}
        >
          <DangLioFullLogo />
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#6B6256] dark:text-[#A8A095]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap hover:text-[#1C1915] dark:hover:text-[#F4F0E8] transition-colors"
            >
              {item.label}
            </a>
          ))}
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
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] hover:opacity-85 transition-opacity cursor-pointer"
            >
              Hợp tác
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-lg text-[#5B5349] dark:text-[#C5BDB1] hover:bg-[#EFEAE0] dark:hover:bg-[#221F1B] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4DDD0] dark:border-[#2C2823] bg-[#F7F4EC] dark:bg-[#11100E] px-5 py-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#5B5349] dark:text-[#C5BDB1] hover:text-[#1C1915] dark:hover:text-[#F4F0E8]"
            >
              {item.label}
            </a>
          ))}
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
