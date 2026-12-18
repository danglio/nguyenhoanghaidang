import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import ContactModal from './components/ContactModal';
import FloatingQuickBar from './components/FloatingQuickBar';
import Toast from './components/Toast';
import CleanPortfolioLayout from './components/layouts/CleanPortfolioLayout';
import { useProfileData } from './hooks/useProfileData';

export default function App() {
  const { profile } = useProfileData();

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('personal_theme_v4');
      if (savedTheme) return savedTheme;
    }
    return 'light';
  });

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState(null);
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

  const openContact = (preset = null) => {
    setContactPreset(preset);
    setIsContactOpen(true);
  };

  const handleOrderTemplate = (templateTitle) => {
    openContact({
      purpose: 'Thiết kế Web / Web App',
      message: `Chào Lio, mình rất ưng mẫu "${templateTitle}" trên portfolio của bạn và muốn đặt thiết kế một website theo phong cách tương tự. Nhờ bạn tư vấn thêm nhé!`,
    });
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col justify-between bg-[#F7F4EC] dark:bg-[#11100E] text-[#1C1915] dark:text-[#F4F0E8] transition-colors duration-200">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenContact={() => openContact(null)}
          onShare={handleShare}
          fullName={profile.personal.fullName}
        />

        <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 py-8 sm:py-12">
          <CleanPortfolioLayout
            profile={profile}
            onOpenContact={openContact}
            onOrderTemplate={handleOrderTemplate}
            showToast={setToast}
            onShare={handleShare}
          />
        </main>

        <footer className="border-t border-[#E4DDD0] dark:border-[#2C2823] mt-16 pb-14 sm:pb-0">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B6256] dark:text-[#9E9589]">
            <p>
              © {new Date().getFullYear()} {profile.personal.fullName || 'Nguyen Hoang Hai Dang (Lio)'}
            </p>
            <p className="font-mono text-[11px] text-[#8A7F70] dark:text-[#7E766B]">
              TP. Hồ Chí Minh • HUIT • Cập nhật T12/2026
            </p>
          </div>
        </footer>

        <FloatingQuickBar onOpenContact={() => openContact(null)} />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          showToast={setToast}
          preset={contactPreset}
        />

        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
