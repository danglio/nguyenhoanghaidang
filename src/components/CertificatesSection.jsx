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
    id: 'google-gemini-student',
    title: 'Gemini Certified Student (University)',
    issuer: 'Google for Education',
    program: 'Google AI Qualification',
    recipient: 'Nguyen Hoang Hai Dang',
    date: '18/12/2026',
    validThrough: '18/12/2029',
    thumbnail: 'certificates/cert_google_gemini.webp',
    pdfFile: 'certificates/Certificate_Gemini_Certified_Student_2026.pdf',
    fileName: 'Gemini_Certified_Student_NguyenHoangHaiDang_2026.pdf',
    description:
      'Chứng nhận năng lực chính thức từ Google for Education xác thực kiến thức, kỹ năng và năng lực ứng dụng Google AI (Gemini) trong học tập và công việc.',
    skills: ['Google AI', 'Gemini', 'AI Competency'],
  },
  {
    id: 'fpt-ai',
    title: 'Ứng Dụng Trí Tuệ Nhân Tạo (AI) Trong Tạo Ảnh & Video',
    issuer: 'Đại Học FPT (FPT University)',
    program: 'FPT Education Vì Cộng Đồng',
    recipient: 'Nguyễn Hoàng Hải Đăng',
    date: '06/12/2025',
    thumbnail: 'certificates/cert_fpt_ai.webp',
    pdfFile: 'certificates/chungchi_1764977787643.pdf',
    fileName: 'ChungChi_AI_FPT_NguyenHoangHaiDang.pdf',
    description:
      'Hoàn thành chương trình đào tạo ứng dụng Generative AI trong sản xuất hình ảnh, thiết kế mỹ thuật và dàn dựng video kỹ thuật số.',
    skills: ['Generative AI', 'AI Video', 'Prompting'],
  },
  {
    id: 'mci-powerbi',
    title: 'Analyzing and Visualizing Data on Power BI',
    issuer: 'MCI Academy',
    program: 'Nurturing a Digital Vietnam (MCI Việt Nam)',
    recipient: 'Nguyen Hoang Hai Dang',
    date: '08/2025',
    thumbnail: 'certificates/cert_power_bi.webp',
    pdfFile: 'certificates/Certificate_Nguyen_Hoang_Hai_Dang_2025.pdf',
    fileName: 'Certificate_PowerBI_NguyenHoangHaiDang_2025.pdf',
    description:
      'Hoàn thành khóa học chuyên môn về phân tích dữ liệu, mô hình hóa và thiết kế Dashboard báo cáo kinh doanh trực quan trên Microsoft Power BI.',
    skills: ['Power BI', 'Data Modeling', 'Analytics'],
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
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A7234] dark:text-[#D4A962] mb-1.5">
            02 / Chứng nhận chuyên môn
          </p>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1C1915] dark:text-[#F4F0E8]">
            Chứng Chỉ Đã Xác Thực
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#7A7063] dark:text-[#968D81]">
          Google for Education, FPT University &amp; MCI Academy • Có sẵn bản PDF gốc
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                  className="block w-full relative aspect-[4/3] bg-[#EFEAE0] dark:bg-[#221F1B] border-b border-[#E4DDD0] dark:border-[#2C2823] overflow-hidden cursor-pointer text-left"
                >
                  <img
                    src={thumbUrl}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FCFBF7] text-[#1C1915] text-xs font-semibold shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Xem bản lớn</span>
                    </span>
                  </span>
                </button>

                {/* Content */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#7A7063] dark:text-[#968D81]">
                    <span className="font-medium text-[#463F37] dark:text-[#D5CEC2] truncate">
                      {cert.issuer}
                    </span>
                    <span className="shrink-0">{cert.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#1C1915] dark:text-[#F4F0E8] leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-[13px] text-[#5B5349] dark:text-[#A8A095] leading-relaxed">
                    {cert.description}
                  </p>

                  {cert.validThrough && (
                    <p className="font-mono text-[11px] text-[#9A7234] dark:text-[#D4A962]">
                      Hiệu lực đến {cert.validThrough}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#F2EDE3] dark:bg-[#221F1B] text-[#665D51] dark:text-[#ABA296] border border-[#E6DFD2] dark:border-[#302B25]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-5 pb-4 pt-3 border-t border-[#EFEAE0] dark:border-[#24211D] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1915] dark:text-[#F4F0E8] hover:text-[#9A7234] dark:hover:text-[#D4A962] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem chi tiết</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={pdfUrl}
                    download={cert.fileName}
                    onClick={() => handleDownload(cert)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#6B6256] dark:text-[#9E9589] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải PDF</span>
                  </a>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Mở PDF trong tab mới"
                    className="text-[#8A7F70] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] transition-colors"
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
              className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-[#FCFBF7] dark:bg-[#191714] rounded-2xl border border-[#E4DDD0] dark:border-[#2C2823] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-[#E4DDD0] dark:border-[#2C2823] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-bold text-[#1C1915] dark:text-[#F4F0E8] truncate">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-[#7A7063] dark:text-[#968D81] truncate">
                    {selectedCert.issuer} • Cấp ngày {selectedCert.date}
                    {selectedCert.validThrough ? ` • Hiệu lực đến ${selectedCert.validThrough}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`${baseUrl}${selectedCert.pdfFile}`}
                    download={selectedCert.fileName}
                    onClick={() => handleDownload(selectedCert)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] text-xs font-semibold hover:opacity-85 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Tải PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Đóng"
                    className="p-2 rounded-lg text-[#7A7063] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#24211D] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#F2EDE3] dark:bg-[#11100E] flex items-center justify-center">
                <img
                  src={`${baseUrl}${selectedCert.thumbnail}`}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[66vh] rounded-lg object-contain border border-[#E4DDD0] dark:border-[#2C2823] shadow-lg"
                />
              </div>

              <div className="px-5 py-3.5 border-t border-[#E4DDD0] dark:border-[#2C2823] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7A7063] dark:text-[#968D81]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Người nhận: <strong className="text-[#1C1915] dark:text-[#F4F0E8]">{selectedCert.recipient}</strong>
                </span>
                <a
                  href={`${baseUrl}${selectedCert.pdfFile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1C1915] dark:text-[#F4F0E8] hover:underline inline-flex items-center gap-1"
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
