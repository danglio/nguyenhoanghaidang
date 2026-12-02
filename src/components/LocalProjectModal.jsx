import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, Cpu, Workflow, Info } from 'lucide-react';

export default function LocalProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose?.();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow || '';
      };
    }
  }, [isOpen]);

  const isTechStackCategorized =
    project?.techStack &&
    !Array.isArray(project.techStack) &&
    typeof project.techStack === 'object';

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="local-project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl my-auto rounded-2xl bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] shadow-2xl overflow-hidden z-10 flex flex-col max-h-[88vh]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-neutral-200 dark:border-[#242428] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                  <span className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-[#1E1E22] text-neutral-700 dark:text-neutral-300">
                    {project.badge || 'Technical Architecture'}
                  </span>
                  {project.status && <span>• {project.status}</span>}
                </div>

                <h2
                  id="local-project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white tracking-tight"
                >
                  {project.title}
                </h2>

                {project.subtitle && (
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng"
                className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar">
              {project.disclaimer && (
                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-[#1A1A1D] border border-neutral-200 dark:border-[#28282E] flex items-start gap-3">
                  <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {project.disclaimer}
                  </p>
                </div>
              )}

              {/* Architecture Steps */}
              {project.architecture && project.architecture.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Workflow className="w-4 h-4 text-neutral-500" />
                    <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                      Kiến trúc &amp; Luồng xử lý
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {project.architecture.map((node, index) => {
                      const isString = typeof node === 'string';
                      const title = isString ? node : node.title || `Bước ${index + 1}`;
                      const desc = isString ? '' : node.desc || '';
                      const tag = !isString && node.tag ? node.tag : null;

                      return (
                        <div
                          key={index}
                          className="p-3.5 rounded-xl bg-[#FAFAFA] dark:bg-[#0F0F11] border border-neutral-200/80 dark:border-[#242428]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white">
                              <span className="font-mono text-neutral-400 mr-2">0{index + 1}</span>
                              {title}
                            </span>
                            {tag && (
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-200/60 dark:bg-[#1E1E22] text-neutral-600 dark:text-neutral-400 shrink-0">
                                {tag}
                              </span>
                            )}
                          </div>
                          {desc && (
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                              {desc}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Features */}
              {project.features && project.features.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-neutral-500" />
                    <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                      Tính năng chính
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feat, index) => {
                      const isString = typeof feat === 'string';
                      const title = isString ? feat : feat.title;
                      const desc = isString ? '' : feat.desc;

                      return (
                        <div
                          key={index}
                          className="p-3.5 rounded-xl bg-[#FAFAFA] dark:bg-[#0F0F11] border border-neutral-200/80 dark:border-[#242428] space-y-1"
                        >
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white">
                            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                            <span>{title}</span>
                          </div>
                          {desc && (
                            <p className="text-[11.5px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                              {desc}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              {project.techStack && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-neutral-500" />
                    <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                      Công nghệ sử dụng
                    </h3>
                  </div>

                  {isTechStackCategorized ? (
                    <div className="space-y-2.5">
                      {Object.entries(project.techStack).map(([category, items]) => (
                        <div
                          key={category}
                          className="p-3.5 rounded-xl bg-[#FAFAFA] dark:bg-[#0F0F11] border border-neutral-200/80 dark:border-[#242428]"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mb-2">
                            {category.replace(/_/g, ' ')}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {(Array.isArray(items) ? items : [items]).map((item, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-md text-xs font-mono bg-white dark:bg-[#1A1A1D] text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-[#2C2C32]"
                              >
                                {typeof item === 'string' ? item : item.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {(Array.isArray(project.techStack) ? project.techStack : []).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-100 dark:bg-[#1A1A1D] text-neutral-700 dark:text-neutral-300"
                        >
                          {typeof tech === 'string' ? tech : tech.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-neutral-200 dark:border-[#242428] flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs sm:text-sm font-semibold hover:opacity-85 transition-opacity cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
