import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ContactModal from './components/ContactModal';
import Toast from './components/Toast';
import CleanPortfolioLayout from './components/layouts/CleanPortfolioLayout';
import { useProfileData } from './hooks/useProfileData';

export default function App() {
  const { profile } = useProfileData();

  // Light Mode active by default for clean Swiss readability
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('personal_theme_v4');
      if (savedTheme) return savedTheme;
    }
    return 'light';
  });

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('personal_theme_v4', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setToast({
        message: 'Đã sao chép liên kết trang cá nhân vào clipboard.',
        type: 'success',
      });
    } catch {
      setToast({
        message: 'Không thể sao chép liên kết, vui lòng copy từ thanh địa chỉ.',
        type: 'error',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAFAFA] dark:bg-[#0B0B0C] text-neutral-900 dark:text-neutral-100 transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenContact={() => setIsContactOpen(true)}
        onShare={handleShare}
        fullName={profile.personal.fullName}
      />

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 py-8 sm:py-12">
        <CleanPortfolioLayout
          profile={profile}
          onOpenContact={() => setIsContactOpen(true)}
          showToast={setToast}
          onShare={handleShare}
        />
      </main>

      <footer className="border-t border-neutral-200 dark:border-[#242428] mt-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <p>
            © {new Date().getFullYear()} {profile.personal.fullName || 'Nguyễn Hoàng Hải Đăng (Lio)'}
          </p>
          <p className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
            TP. Hồ Chí Minh • HUIT • Cập nhật T12/2026
          </p>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        showToast={setToast}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
