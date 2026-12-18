import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUp } from 'lucide-react';
import { ZaloIcon } from './SocialIcons';

export default function FloatingQuickBar({ onOpenContact }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.2 }}
          aria-label="Liên hệ nhanh"
          className="fixed right-4 sm:right-6 z-40 flex items-center gap-1.5 p-1.5 rounded-full bg-[#FCFBF7]/95 dark:bg-[#191714]/95 backdrop-blur-md border border-[#DFD7C8] dark:border-[#342F28] shadow-lg shadow-black/10 dark:shadow-black/40"
          style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
        >
          <a
            href="https://zalo.me/0862231322"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nhắn tin Zalo trực tiếp"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#1C1915] dark:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#26231E] transition-colors"
          >
            <ZaloIcon className="w-4 h-4 shrink-0" />
            <span>Zalo</span>
          </a>

          {onOpenContact && (
            <button
              type="button"
              onClick={onOpenContact}
              aria-label="Mở form hợp tác"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] hover:opacity-85 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Hợp tác</span>
            </button>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            title="Lên đầu trang"
            aria-label="Cuộn lên đầu trang"
            className="p-2 rounded-full text-[#6B6256] dark:text-[#A8A095] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#26231E] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
