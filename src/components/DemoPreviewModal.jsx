import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
  Loader2,
  X,
  Mail,
} from 'lucide-react';

export default function DemoPreviewModal({ project, isOpen, onClose, onOrderTemplate }) {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('desktop'); // desktop | tablet | mobile
  const pushedHistoryRef = useRef(false);

  useEffect(() => {
    if (isOpen && project) {
      setIsLoading(true);
      setViewMode('desktop');
    }
  }, [isOpen, project]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!pushedHistoryRef.current) {
      window.history.pushState({ demoPreviewModal: true }, '');
      pushedHistoryRef.current = true;
    }

    const handlePopState = () => {
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        onClose();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleManualClose();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow || '';
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleManualClose = () => {
    onClose();
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      window.history.back();
    }
  };

  const handleOrderClick = () => {
    const targetProject = project;
    handleManualClose();
    if (onOrderTemplate && targetProject) {
      setTimeout(() => {
        onOrderTemplate(targetProject.title);
      }, 120);
    }
  };

  if (typeof document === 'undefined') return null;

  const viewportFrameClass =
    viewMode === 'mobile'
      ? 'w-[390px] max-w-full md:my-4 md:h-[calc(100%-32px)] md:rounded-2xl md:border md:border-[#DFD7C8] dark:md:border-[#342F28] md:shadow-2xl overflow-hidden'
      : viewMode === 'tablet'
      ? 'w-[768px] max-w-full md:my-4 md:h-[calc(100%-32px)] md:rounded-2xl md:border md:border-[#DFD7C8] dark:md:border-[#342F28] md:shadow-2xl overflow-hidden'
      : 'w-full';

  return createPortal(
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 !m-0 z-[100] flex flex-col bg-[#F7F4EC] dark:bg-[#11100E]"
          role="dialog"
          aria-modal="true"
          aria-label={`Xem trực tiếp ${project.title}`}
        >
          {/* Sticky Top Navigation Bar */}
          <header
            className="h-14 shrink-0 px-3 sm:px-5 bg-[#FCFBF7] dark:bg-[#191714] border-b border-[#E4DDD0] dark:border-[#2C2823] flex items-center justify-between gap-2 sm:gap-4"
            style={{ paddingTop: 'env(safe-area-inset-top)' }}
          >
            {/* Left: Clear Back Button */}
            <button
              type="button"
              onClick={handleManualClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] hover:opacity-85 active:scale-[0.98] transition-all shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>

            {/* Center: Project Title */}
            <div className="min-w-0 flex-1 text-center px-1">
              <div className="text-xs sm:text-sm font-semibold text-[#1C1915] dark:text-[#F4F0E8] truncate">
                {project.title}
              </div>
              <div className="hidden sm:block font-mono text-[10px] text-[#8A7F70] dark:text-[#7E766B] truncate">
                {project.platform}
              </div>
            </div>

            {/* Right: Desktop / Tablet / Mobile Switcher + Order CTA + Open Tab + Close */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div
                className="hidden md:inline-flex items-center p-0.5 rounded-lg bg-[#EFEAE0] dark:bg-[#221F1B] border border-[#E4DDD0] dark:border-[#302B25]"
                role="group"
                aria-label="Chọn kích thước màn hình xem thử"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('desktop')}
                  title="Xem khung Máy tính (100%)"
                  aria-label="Khung máy tính"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === 'desktop'
                      ? 'bg-[#FCFBF7] dark:bg-[#322E28] text-[#1C1915] dark:text-[#F4F0E8] shadow-xs'
                      : 'text-[#7A7063] hover:text-[#1C1915] dark:hover:text-[#F4F0E8]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('tablet')}
                  title="Xem khung Tablet (768px)"
                  aria-label="Khung máy tính bảng"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === 'tablet'
                      ? 'bg-[#FCFBF7] dark:bg-[#322E28] text-[#1C1915] dark:text-[#F4F0E8] shadow-xs'
                      : 'text-[#7A7063] hover:text-[#1C1915] dark:hover:text-[#F4F0E8]'
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('mobile')}
                  title="Xem khung Điện thoại (390px)"
                  aria-label="Khung điện thoại"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === 'mobile'
                      ? 'bg-[#FCFBF7] dark:bg-[#322E28] text-[#1C1915] dark:text-[#F4F0E8] shadow-xs'
                      : 'text-[#7A7063] hover:text-[#1C1915] dark:hover:text-[#F4F0E8]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>

              {onOrderTemplate && (
                <button
                  type="button"
                  onClick={handleOrderClick}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#9A7234] text-[#FCFBF7] dark:bg-[#D4A962] dark:text-[#11100E] hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Đặt làm mẫu này</span>
                </button>
              )}

              <a
                href={project.resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Mở trong tab trình duyệt riêng"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs font-medium bg-[#EFEAE0] dark:bg-[#221F1B] border border-[#E4DDD0] dark:border-[#302B25] text-[#463F37] dark:text-[#D5CEC2] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Tab mới</span>
              </a>

              <button
                type="button"
                onClick={handleManualClose}
                aria-label="Đóng bản xem thử"
                className="hidden sm:inline-flex p-2 rounded-lg text-[#7A7063] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#221F1B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Interactive Demo Viewport */}
          <div className="relative flex-1 w-full bg-[#EFEAE0] dark:bg-[#0D0C0A] flex items-center justify-center overflow-hidden">
            {isLoading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#F7F4EC] dark:bg-[#11100E] text-[#7A7063] dark:text-[#968D81]">
                <Loader2 className="w-5 h-5 animate-spin text-[#9A7234] dark:text-[#D4A962]" />
                <span className="text-xs font-mono">Đang tải bản demo trực tiếp...</span>
              </div>
            )}

            <div className={`h-full transition-all duration-300 bg-white ${viewportFrameClass}`}>
              <iframe
                key={project.resolvedUrl}
                src={project.resolvedUrl}
                title={project.title}
                onLoad={() => setIsLoading(false)}
                className="w-full h-full border-0 bg-white"
                allow="autoplay; clipboard-write; microphone; fullscreen"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
