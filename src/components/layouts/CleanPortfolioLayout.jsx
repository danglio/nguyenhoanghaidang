import React from 'react';
import ProfilePhotoFrame from '../ProfilePhotoFrame';
import ProjectsShowcase from '../ProjectsShowcase';
import CertificatesSection from '../CertificatesSection';
import SkillsSection from '../SkillsSection';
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

export default function CleanPortfolioLayout({
  profile,
  onOpenContact,
  showToast,
  onShare,
}) {
  const stats = profile.stats || [];

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ========================================================
          HERO SECTION: SWISS MINIMALIST & CLEAR VISUAL IDENTITY
      ======================================================== */}
      <section id="home" className="scroll-mt-24 pt-2 sm:pt-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] lg:grid-cols-[1fr_280px] gap-8 lg:gap-12 items-start">
          {/* Left: Identity, Bio, Primary Actions & Quick Channels */}
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tracking-wide">
                TP. Hồ Chí Minh • Sinh viên ĐH Công Thương (HUIT) • Creative Technologist
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.14] text-neutral-950 dark:text-white">
                {profile.personal?.fullName || 'Nguyễn Hoàng Hải Đăng (Lio)'}
              </h1>

              <p className="text-[15px] sm:text-base text-neutral-600 dark:text-neutral-400 leading-[1.7] max-w-2xl">
                {profile.personal?.bio}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenContact && (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Liên hệ hợp tác</span>
                </button>
              )}

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] text-neutral-800 dark:text-neutral-200 hover:border-neutral-300 dark:hover:border-[#3A3A40] transition-colors"
              >
                <span>Xem dự án thực chiến</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-400" />
              </a>

              <a
                href="#certificates"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <span>Chứng chỉ FPT &amp; MCI</span>
              </a>
            </div>

            {/* Quick Verified Channel Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://www.youtube.com/@LioDeskAIVN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <YouTubeIcon className="w-3.5 h-3.5 text-red-600 dark:text-red-500" />
                <span>@LioDeskAIVN</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
              <a
                href="https://github.com/danglio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>github.com/danglio</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
              <a
                href="https://www.tiktok.com/@nguyndang0802"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
                <span>@nguyndang0802</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
              <a
                href="https://zalo.me/0862231322"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 pt-8 border-t border-neutral-200 dark:border-[#242428]">
            {stats.map((stat, idx) => (
              <div
                key={stat.id || idx}
                className="surface-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-1.5"
              >
                <div className="font-mono text-2xl sm:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-white tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mt-1">
                  {stat.label}
                </div>
                {stat.desc && (
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-snug">
                    {stat.desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ========================================================
          SECTION 01: DỰ ÁN THỰC CHIẾN (#projects)
      ======================================================== */}
      <section id="projects" className="scroll-mt-24 pt-2 border-t border-neutral-200 dark:border-[#242428]">
        <div className="pt-10">
          <ProjectsShowcase showToast={showToast} />
        </div>
      </section>

      {/* ========================================================
          SECTION 02: CHỨNG CHỈ & CHỨNG NHẬN (#certificates)
      ======================================================== */}
      <section id="certificates" className="scroll-mt-24 pt-2 border-t border-neutral-200 dark:border-[#242428]">
        <div className="pt-10">
          <CertificatesSection showToast={showToast} />
        </div>
      </section>

      {/* ========================================================
          SECTION 03: KỸ NĂNG & CÔNG CỤ (#skills)
      ======================================================== */}
      <section id="skills" className="scroll-mt-24 pt-2 border-t border-neutral-200 dark:border-[#242428]">
        <div className="pt-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400 mb-1.5">
                03 / Năng lực &amp; Công cụ
              </p>
              <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-neutral-950 dark:text-white">
                3 Trụ Cột Thực Chiến
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              Web App / PWA • Sản xuất nội dung AI • Tự động hóa quy trình
            </p>
          </div>

          <SkillsSection
            skills={profile.skills}
            skillCategories={profile.skillCategories}
          />
        </div>
      </section>

      {/* ========================================================
          SECTION 04: KÊNH HOẠT ĐỘNG & LIÊN KẾT (#socials)
      ======================================================== */}
      <section id="socials" className="scroll-mt-24 pt-2 border-t border-neutral-200 dark:border-[#242428]">
        <div className="pt-10">
          <SocialLinks showToast={showToast} />
        </div>
      </section>

      {/* ========================================================
          SECTION 05: COLLABORATION STRIP (#contact)
      ======================================================== */}
      <section id="contact" className="scroll-mt-24 pt-2">
        <div className="surface-card rounded-2xl p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              Hợp tác &amp; Dự án mới
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Bạn cần xây dựng website, Web App hoặc hợp tác nội dung AI?
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Nhắn trực tiếp qua Zalo hoặc gửi email mô tả ngắn nhu cầu — mình phản hồi nhanh trong ngày.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenContact && (
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-85 transition-opacity cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Gửi lời nhắn</span>
              </button>
            )}

            <a
              href="https://zalo.me/0862231322"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-[#1A1A1D] border border-neutral-200 dark:border-[#2C2C32] text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
            >
              <ZaloIcon className="w-4 h-4" />
              <span>Nhắn Zalo</span>
            </a>

            {onShare && (
              <button
                type="button"
                onClick={onShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/70 transition-colors cursor-pointer"
                title="Sao chép liên kết trang"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Chia sẻ</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
