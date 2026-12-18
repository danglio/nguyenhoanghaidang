import React from 'react';
import { motion } from 'framer-motion';
import ProfilePhotoFrame from '../ProfilePhotoFrame';
import ProjectsShowcase from '../ProjectsShowcase';
import CertificatesSection from '../CertificatesSection';
import SkillsSection from '../SkillsSection';
import ServicesSection from '../ServicesSection';
import SocialLinks from '../SocialLinks';
import {
  ArrowUpRight,
  Mail,
  Share2,
} from 'lucide-react';
import {
  GitHubIcon,
  YouTubeIcon,
  TikTokIcon,
  ZaloIcon,
} from '../SocialIcons';

const revealProps = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
};

export default function CleanPortfolioLayout({
  profile,
  onOpenContact,
  onOrderTemplate,
  showToast,
  onShare,
}) {
  const stats = profile.stats || [];

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ========================================================
          HERO SECTION: WARM SWISS MINIMALIST
      ======================================================== */}
      <section id="home" className="scroll-mt-24 pt-2 sm:pt-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] lg:grid-cols-[1fr_280px] gap-8 lg:gap-12 items-start">
          {/* Left: Identity, Bio, Primary Actions & Quick Channels */}
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#9A7234] dark:text-[#D4A962] tracking-wide">
                TP. Hồ Chí Minh • Sinh viên ĐH Công Thương (HUIT) • Creative Technologist
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.14] text-[#1C1915] dark:text-[#F4F0E8]">
                {profile.personal?.fullName || 'Nguyen Hoang Hai Dang (Lio)'}
              </h1>

              <p className="text-[15px] sm:text-base text-[#5B5349] dark:text-[#A8A095] leading-[1.7] max-w-2xl">
                {profile.personal?.bio}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenContact && (
                <button
                  type="button"
                  onClick={() => onOpenContact(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] hover:opacity-85 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Liên hệ hợp tác</span>
                </button>
              )}

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#FCFBF7] dark:bg-[#191714] border border-[#E4DDD0] dark:border-[#2C2823] text-[#1C1915] dark:text-[#F4F0E8] hover:border-[#CFC4B2] dark:hover:border-[#433C33] transition-colors"
              >
                <span>Xem dự án thực chiến</span>
                <ArrowUpRight className="w-4 h-4 text-[#9A7234] dark:text-[#D4A962]" />
              </a>

              <a
                href="#certificates"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-[#6B6256] dark:text-[#A8A095] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] transition-colors"
              >
                <span>Chứng chỉ Google, FPT &amp; MCI</span>
              </a>
            </div>

            {/* Quick Verified Channel Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://www.youtube.com/@LioDeskAIVN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#FCFBF7] dark:bg-[#191714] border border-[#E4DDD0] dark:border-[#2C2823] text-[#463F37] dark:text-[#D5CEC2] hover:border-[#C5B9A5] dark:hover:border-[#4A433A] transition-colors"
              >
                <YouTubeIcon className="w-3.5 h-3.5 text-red-600 dark:text-red-500" />
                <span>@LioDeskAIVN</span>
                <ArrowUpRight className="w-3 h-3 text-[#9B9082]" />
              </a>
              <a
                href="https://github.com/danglio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#FCFBF7] dark:bg-[#191714] border border-[#E4DDD0] dark:border-[#2C2823] text-[#463F37] dark:text-[#D5CEC2] hover:border-[#C5B9A5] dark:hover:border-[#4A433A] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>github.com/danglio</span>
                <ArrowUpRight className="w-3 h-3 text-[#9B9082]" />
              </a>
              <a
                href="https://www.tiktok.com/@nguyndang0802"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#FCFBF7] dark:bg-[#191714] border border-[#E4DDD0] dark:border-[#2C2823] text-[#463F37] dark:text-[#D5CEC2] hover:border-[#C5B9A5] dark:hover:border-[#4A433A] transition-colors"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
                <span>@nguyndang0802</span>
                <ArrowUpRight className="w-3 h-3 text-[#9B9082]" />
              </a>
              <a
                href="https://zalo.me/0862231322"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#FCFBF7] dark:bg-[#191714] border border-[#E4DDD0] dark:border-[#2C2823] text-[#463F37] dark:text-[#D5CEC2] hover:border-[#C5B9A5] dark:hover:border-[#4A433A] transition-colors"
              >
                <ZaloIcon className="w-3.5 h-3.5" />
                <span>Zalo trực tiếp</span>
              </a>
            </div>
          </div>

          {/* Right: Clean Framed Portrait */}
          <div className="w-56 sm:w-64 md:w-full mx-auto md:mx-0">
            <ProfilePhotoFrame personal={profile.personal} />
          </div>
        </div>

        {/* Clean 4-Metric Bar */}
        {stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 pt-8 border-t border-[#E4DDD0] dark:border-[#2C2823]">
            {stats.map((stat, idx) => (
              <div
                key={stat.id || idx}
                className="surface-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-1.5"
              >
                <div className="font-mono text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1C1915] dark:text-[#F4F0E8] tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-[#3B352D] dark:text-[#DDD6CA] mt-1">
                  {stat.label}
                </div>
                {stat.desc && (
                  <p className="text-[11px] text-[#7A7063] dark:text-[#968D81] leading-snug">
                    {stat.desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ========================================================
          SECTION 01: DỰ ÁN THỰC CHIẾN & THƯ VIỆN MẪU (#projects)
      ======================================================== */}
      <motion.section
        id="projects"
        {...revealProps}
        className="scroll-mt-24 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2823]"
      >
        <div className="pt-10">
          <ProjectsShowcase onOrderTemplate={onOrderTemplate} />
        </div>
      </motion.section>

      {/* ========================================================
          SECTION 02: CHỨNG CHỈ & CHỨNG NHẬN (#certificates)
      ======================================================== */}
      <motion.section
        id="certificates"
        {...revealProps}
        className="scroll-mt-24 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2823]"
      >
        <div className="pt-10">
          <CertificatesSection showToast={showToast} />
        </div>
      </motion.section>

      {/* ========================================================
          SECTION 03: KỸ NĂNG & CÔNG CỤ (#skills)
      ======================================================== */}
      <motion.section
        id="skills"
        {...revealProps}
        className="scroll-mt-24 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2823]"
      >
        <div className="pt-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A7234] dark:text-[#D4A962] mb-1.5">
                03 / Năng lực &amp; Công cụ
              </p>
              <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1C1915] dark:text-[#F4F0E8]">
                3 Trụ Cột Thực Chiến
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#7A7063] dark:text-[#968D81]">
              Web App / PWA • Sản xuất nội dung AI • Tự động hóa quy trình
            </p>
          </div>

          <SkillsSection
            skills={profile.skills}
            skillCategories={profile.skillCategories}
          />
        </div>
      </motion.section>

      {/* ========================================================
          SECTION 04: DỊCH VỤ & QUY TRÌNH (#services)
      ======================================================== */}
      <motion.section
        id="services"
        {...revealProps}
        className="scroll-mt-24 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2823]"
      >
        <div className="pt-10">
          <ServicesSection onSelectService={onOpenContact} />
        </div>
      </motion.section>

      {/* ========================================================
          SECTION 05: KÊNH HOẠT ĐỘNG & LIÊN KẾT (#socials)
      ======================================================== */}
      <motion.section
        id="socials"
        {...revealProps}
        className="scroll-mt-24 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2823]"
      >
        <div className="pt-10">
          <SocialLinks showToast={showToast} />
        </div>
      </motion.section>

      {/* ========================================================
          SECTION 06: COLLABORATION STRIP (#contact)
      ======================================================== */}
      <motion.section id="contact" {...revealProps} className="scroll-mt-24 pt-2">
        <div className="surface-card rounded-2xl p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A7234] dark:text-[#D4A962]">
              Hợp tác &amp; Dự án mới
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C1915] dark:text-[#F4F0E8]">
              Bạn cần xây dựng website, Web App hoặc hợp tác nội dung AI?
            </h3>
            <p className="text-sm text-[#5B5349] dark:text-[#A8A095] leading-relaxed">
              Nhắn trực tiếp qua Zalo hoặc gửi email mô tả ngắn nhu cầu — mình phản hồi nhanh trong ngày.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenContact && (
              <button
                type="button"
                onClick={() => onOpenContact(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#1C1915] text-[#F7F4EC] dark:bg-[#F4F0E8] dark:text-[#11100E] hover:opacity-85 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Gửi lời nhắn</span>
              </button>
            )}

            <a
              href="https://zalo.me/0862231322"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#EFEAE0] dark:bg-[#221F1B] border border-[#E0D8C9] dark:border-[#342F28] text-[#1C1915] dark:text-[#F4F0E8] hover:border-[#C5B9A5] dark:hover:border-[#4A433A] transition-colors"
            >
              <ZaloIcon className="w-4 h-4" />
              <span>Nhắn Zalo</span>
            </a>

            {onShare && (
              <button
                type="button"
                onClick={onShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#6B6256] dark:text-[#A8A095] hover:text-[#1C1915] dark:hover:text-[#F4F0E8] hover:bg-[#EFEAE0] dark:hover:bg-[#221F1B] transition-colors cursor-pointer"
                title="Sao chép liên kết trang"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Chia sẻ</span>
              </button>
            )}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
