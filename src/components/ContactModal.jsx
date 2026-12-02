import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Mail,
  Send,
  Copy,
  Check,
  User,
} from 'lucide-react';
import { ZaloIcon } from './SocialIcons';

const COLLABORATION_PURPOSES = [
  { id: 'webapp', label: 'Thiết kế Web / Web App', desc: 'Landing page, ứng dụng web tương tác, PWA' },
  { id: 'booking', label: 'Booking & Tài trợ', desc: 'Quảng bá sản phẩm công nghệ & video LioDesk AI VN' },
  { id: 'video', label: 'Sản xuất Video AI / 3D', desc: 'Kịch bản, dựng video công nghệ & tự động hóa' },
  { id: 'connect', label: 'Trao đổi & Kết nối', desc: 'Giao lưu, chia sẻ kinh nghiệm sản phẩm số' },
];

export default function ContactModal({ isOpen, onClose, showToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: COLLABORATION_PURPOSES[0].label,
    message: '',
  });

  const [copiedKey, setCopiedKey] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCopyEmail = async (email, key) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(email);
      }
      setCopiedKey(key);
      showToast?.({
        message: `Đã sao chép email ${email}`,
        type: 'success',
      });
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast?.({
        message: 'Không thể sao chép email, vui lòng copy thủ công.',
        type: 'error',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      showToast?.({
        message: 'Vui lòng điền đầy đủ họ tên, email và nội dung tin nhắn.',
        type: 'error',
      });
      return;
    }

    setIsSubmitting(true);

    const proposalClipboard = `[ĐỀ XUẤT HỢP TÁC VỚI NGUYỄN HOÀNG HẢI ĐĂNG (LIO)]
• Đối tác / Họ tên: ${trimmedName}
• Email liên hệ: ${trimmedEmail}
• Nhu cầu: ${formData.purpose}
---
${trimmedMessage}`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(proposalClipboard);
      }
    } catch {
      // ignore
    }

    const mailSubject = `[Hợp Tác] ${formData.purpose} - Từ ${trimmedName}`;
    const mailBody = `Chào Lio (Nguyễn Hoàng Hải Đăng),

Tôi là: ${trimmedName}
Email liên hệ: ${trimmedEmail}
Nhu cầu hợp tác: ${formData.purpose}

Nội dung chi tiết:
${trimmedMessage}`;

    const mailtoLink = `mailto:contact@danglio.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

    try {
      const link = document.createElement('a');
      link.href = mailtoLink;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.location.href = mailtoLink;
    }

    showToast?.({
      message: 'Đã sao chép nội dung và mở ứng dụng Email gửi tới Lio.',
      type: 'success',
    });

    setFormData({
      name: '',
      email: '',
      purpose: COLLABORATION_PURPOSES[0].label,
      message: '',
    });
    setIsSubmitting(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg my-auto rounded-2xl bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] shadow-2xl overflow-hidden z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-neutral-200 dark:border-[#242428] flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400 mb-1">
                  Liên hệ trực tiếp
                </p>
                <h2
                  id="contact-modal-title"
                  className="text-xl font-bold text-neutral-950 dark:text-white tracking-tight"
                >
                  Gửi Lời Mời Hợp Tác
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng cửa sổ"
                className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Họ tên / Nhãn hàng *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="VD: Nguyễn Văn A"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-neutral-200 dark:border-[#2C2C32] bg-[#FAFAFA] dark:bg-[#0B0B0C] text-neutral-900 dark:text-white text-sm placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Email liên hệ *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-neutral-200 dark:border-[#2C2C32] bg-[#FAFAFA] dark:bg-[#0B0B0C] text-neutral-900 dark:text-white text-sm placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Nhu cầu hợp tác *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COLLABORATION_PURPOSES.map((item) => {
                    const isSelected = formData.purpose === item.label;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleChange('purpose', item.label)}
                        className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-neutral-900 dark:border-white bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                            : 'border-neutral-200 dark:border-[#28282E] bg-[#FAFAFA] dark:bg-[#0B0B0C] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600'
                        }`}
                      >
                        <div className="text-xs font-semibold leading-snug">{item.label}</div>
                        <div
                          className={`text-[11px] truncate mt-0.5 ${
                            isSelected
                              ? 'text-neutral-300 dark:text-neutral-600'
                              : 'text-neutral-500 dark:text-neutral-400'
                          }`}
                        >
                          {item.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Nội dung chi tiết *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Mô tả ngắn gọn về dự án, thời gian dự kiến hoặc yêu cầu của bạn..."
                  className="w-full p-3 rounded-lg border border-neutral-200 dark:border-[#2C2C32] bg-[#FAFAFA] dark:bg-[#0B0B0C] text-neutral-900 dark:text-white text-sm placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors resize-none"
                />
              </div>

              {/* Direct channels */}
              <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-[#1A1A1D] border border-neutral-200 dark:border-[#28282E] space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-600 dark:text-neutral-400 truncate">
                    Email: <strong className="font-mono text-neutral-900 dark:text-white">contact@danglio.com</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail('contact@danglio.com', 'work')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#2C2C32] text-neutral-700 dark:text-neutral-300 font-medium text-[11px] shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'work' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-200/70 dark:border-[#28282E]">
                  <span className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400">
                    <ZaloIcon className="w-3.5 h-3.5" />
                    <span>Zalo trực tiếp</span>
                  </span>
                  <a
                    href="https://zalo.me/0862231322"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-neutral-900 dark:text-white hover:underline"
                  >
                    Nhắn ngay ↗
                  </a>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-1 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-[#2C2C32] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-85 font-semibold text-xs sm:text-sm transition-opacity disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Gửi đề xuất</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
