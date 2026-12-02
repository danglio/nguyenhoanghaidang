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
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/90 dark:bg-[#0B0B0C]/90 backdrop-blur-md border-b border-neutral-200/90 dark:border-[#242428] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="focus:outline-none shrink-0"
          title={fullName || 'Đăng Lio Portfolio'}
        >
          <DangLioFullLogo />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-neutral-600 dark:text-neutral-400"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onShare && (
            <button
              type="button"
              onClick={onShare}
              title="Sao chép liên kết trang"
              aria-label="Sao chép liên kết trang"
              className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-800/70 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
            aria-label="Chuyển đổi giao diện Sáng/Tối"
            className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-800/70 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {onOpenContact && (
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-85 transition-opacity cursor-pointer"
            >
              Hợp tác
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/70 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 dark:border-[#242428] bg-[#FAFAFA] dark:bg-[#0B0B0C] px-5 py-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white"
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
              className="w-full mt-2 py-2.5 rounded-lg text-xs font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950"
            >
              Gửi lời mời hợp tác
            </button>
          )}
        </div>
      )}
    </header>
  );
}
