import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

export default function ProfilePhotoFrame({ personal, className = '' }) {
  const avatarUrl = personal?.avatarUrl || `${import.meta.env.BASE_URL}avatar.jpg`;
  const fullName = personal?.fullName || 'Nguyễn Hoàng Hải Đăng (Lio)';
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isZoomOpen]);

  return (
    <>
      <div className={`group relative select-none ${className}`}>
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          aria-label="Phóng to ảnh chân dung"
          className="block w-full aspect-[4/5] rounded-xl overflow-hidden border border-neutral-200 dark:border-[#242428] bg-neutral-900 shadow-sm hover:border-neutral-300 dark:hover:border-[#3A3A40] transition-all cursor-pointer relative focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
        >
          <img
            src={avatarUrl}
            alt={fullName}
            className="w-full h-full object-cover object-[50%_44%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-black/55 backdrop-blur-sm text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </button>

        <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
          <span>TP. Hồ Chí Minh</span>
          <span>2026</span>
        </div>
      </div>

      <AnimatePresence>
        {isZoomOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-w-md w-full rounded-2xl p-3 bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] shadow-2xl"
            >
              <div className="flex items-center justify-between pb-2.5 px-1">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">{fullName}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Chân dung • 2026</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  aria-label="Đóng ảnh"
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden aspect-[4/5] bg-neutral-950">
                <img
                  src={avatarUrl}
                  alt={fullName}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
