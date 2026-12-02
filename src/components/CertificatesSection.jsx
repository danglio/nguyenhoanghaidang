import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Eye,
  ExternalLink,
  X,
  CheckCircle2,
} from 'lucide-react';

export const CERTIFICATES = [
  {
    id: 'fpt-ai',
    title: 'Ứng Dụng Trí Tuệ Nhân Tạo (AI) Trong Tạo Ảnh & Video',
    issuer: 'Đại Học FPT (FPT University)',
    program: 'FPT Education Vì Cộng Đồng',
    recipient: 'Nguyễn Hoàng Hải Đăng',
    date: '06/12/2025',
    thumbnail: 'certificates/cert_fpt_ai.png',
    pdfFile: 'certificates/chungchi_1764977787643.pdf',
    fileName: 'ChungChi_AI_FPT_NguyenHoangHaiDang.pdf',
    description:
      'Hoàn thành chương trình đào tạo ứng dụng Generative AI trong sản xuất hình ảnh, thiết kế mỹ thuật và dàn dựng video kỹ thuật số.',
    skills: ['Generative AI', 'AI Video Synthesis', 'Prompt Engineering'],
  },
  {
    id: 'mci-powerbi',
    title: 'Analyzing and Visualizing Data on Power BI',
    issuer: 'MCI Academy',
    program: 'Nurturing a Digital Vietnam (MCI Việt Nam)',
    recipient: 'Nguyen Hoang Hai Dang',
    date: '08/2025',
    thumbnail: 'certificates/cert_power_bi.png',
    pdfFile: 'certificates/Certificate_Nguyen_Hoang_Hai_Dang_2025.pdf',
    fileName: 'Certificate_PowerBI_NguyenHoangHaiDang_2025.pdf',
    description:
      'Hoàn thành khóa học chuyên môn về phân tích dữ liệu, mô hình hóa và thiết kế Dashboard báo cáo kinh doanh trực quan trên Microsoft Power BI.',
    skills: ['Power BI', 'Data Modeling', 'Business Analytics'],
  },
];

export default function CertificatesSection({ showToast }) {
  const baseUrl = import.meta.env.BASE_URL;
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const handleDownload = (cert) => {
    showToast?.({
      message: `Đang tải tệp PDF: ${cert.title}`,
      type: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400 mb-1.5">
            02 / Chứng nhận chuyên môn
          </p>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-neutral-950 dark:text-white">
            Chứng Chỉ Đã Xác Thực
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          FPT University &amp; MCI Academy • Có sẵn bản PDF gốc
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CERTIFICATES.map((cert) => {
          const thumbUrl = `${baseUrl}${cert.thumbnail}`;
          const pdfUrl = `${baseUrl}${cert.pdfFile}`;

          return (
            <article
              key={cert.id}
              className="surface-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Xem chứng chỉ ${cert.title}`}
                  className="block w-full relative aspect-[16/10] bg-neutral-100 dark:bg-[#1A1A1D] border-b border-neutral-200 dark:border-[#242428] overflow-hidden cursor-pointer text-left"
                >
                  <img
                    src={thumbUrl}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-neutral-950 text-xs font-semibold shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Xem bản lớn</span>
                    </span>
                  </span>
                </button>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                      {cert.issuer}
                    </span>
                    <span>{cert.date}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-neutral-100 dark:bg-[#1A1A1D] text-neutral-600 dark:text-neutral-400 border border-neutral-200/70 dark:border-[#28282E]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-neutral-100 dark:border-[#1E1E22] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 dark:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem chi tiết</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={pdfUrl}
                    download={cert.fileName}
                    onClick={() => handleDownload(cert)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải PDF</span>
                  </a>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Mở PDF trong tab mới"
                    className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#131315] rounded-2xl border border-neutral-200 dark:border-[#242428] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-neutral-200 dark:border-[#242428] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-bold text-neutral-950 dark:text-white truncate">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                    {selectedCert.issuer} • {selectedCert.date}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`${baseUrl}${selectedCert.pdfFile}`}
                    download={selectedCert.fileName}
                    onClick={() => handleDownload(selectedCert)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold hover:opacity-85 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Tải PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Đóng"
                    className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-6 bg-neutral-100 dark:bg-[#0B0B0C] flex items-center justify-center">
                <img
                  src={`${baseUrl}${selectedCert.thumbnail}`}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[66vh] rounded-lg object-contain border border-neutral-200 dark:border-[#242428] shadow-lg"
                />
              </div>

              <div className="px-5 py-3.5 border-t border-neutral-200 dark:border-[#242428] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Người nhận: <strong className="text-neutral-800 dark:text-neutral-200">{selectedCert.recipient}</strong>
                </span>
                <a
                  href={`${baseUrl}${selectedCert.pdfFile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-neutral-800 dark:text-neutral-200 hover:underline inline-flex items-center gap-1"
                >
                  <span>Mở file PDF gốc</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
