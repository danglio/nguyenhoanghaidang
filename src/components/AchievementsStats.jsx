import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Users,
  Flame,
  Heart,
  Trophy,
  Rocket,
  Star,
  Code,
  Award,
  Zap,
  ArrowUpRight,
  TrendingUp,
  Eye,
  Check,
  Copy,
  ExternalLink,
  Play,
  ShieldCheck,
  Film,
} from 'lucide-react';
import {
  FacebookIcon,
  TikTokIcon,
  InstagramIcon,
  YouTubeIcon,
  GitHubIcon,
} from './SocialIcons';

const iconMap = {
  Users,
  Film,
  Flame,
  Heart,
  Trophy,
  Rocket,
  Star,
  Code,
  Award,
  Zap,
  Eye,
  TrendingUp,
};

/**
 * Animated Counter Component adhering to Motion Design Skill:
 * - Primary Layer: Smooth cubic-bezier roll-up counter driven by requestAnimationFrame
 * - Formats numbers nicely with '+' or '%' suffixes
 */
function AnimatedCounter({ targetValue, rawNumber, suffix = '+' }) {
  const [displayCount, setDisplayCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const target =
      typeof rawNumber === 'number'
        ? rawNumber
        : parseInt(String(targetValue).replace(/\D/g, ''), 10) || 100;

    let startTime = null;
    const duration = 1200; // ms (Motion Design table for theatrical build)

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic deceleration: 1 - Math.pow(1 - progress, 3)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * target);
      setDisplayCount(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayCount(target);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, rawNumber, targetValue]);

  // If the target has 'K', format e.g. 4.5K or 50K
  const isK = String(targetValue).includes('K');
  const isPercent = String(targetValue).includes('%');

  let formatted = displayCount.toLocaleString('vi-VN');
  if (isK) {
    formatted = (displayCount / 1000).toFixed(displayCount >= 10000 ? 0 : 1) + 'K';
  }

  return (
    <span ref={ref} className="tabular-nums">
      {isInView ? formatted : '0'}
      {isPercent ? '%' : suffix}
    </span>
  );
}

// Live Channel Data from Audience Perspective (Cập nhật trực tiếp T12/2026)
const CHANNEL_INSIGHTS = [
  {
    id: 'youtube',
    name: 'YouTube: LioDesk AI VN',
    handle: '@LioDeskAIVN',
    url: 'https://www.youtube.com/@LioDeskAIVN',
    icon: YouTubeIcon,
    themeColor: 'red',
    badgeColor: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/25',
    glowColor: 'group-hover:border-red-500/50 group-hover:shadow-[0_0_25px_rgba(239,68,68,0.25)]',
    mainMetric: '1,620+ Views',
    metricLabel: '16 Người đăng ký • 6 Video AI 3D',
    subMetric: 'Tăng ~2x lượt xem • Chuyên đề Model AI & Công nghệ',
    tag: 'AI & Tech 3D',
    highlight: 'Góc bàn công nghệ 3D mổ xẻ model AI mới (GPT, Claude, Gemini, DeepSeek) và review công nghệ trực quan',
  },
  {
    id: 'fb',
    name: 'Facebook Cá Nhân',
    handle: 'Đăng Lio (@nguyenhoanghaidang82)',
    url: 'https://www.facebook.com/share/19JS9Xy3rN/',
    icon: FacebookIcon,
    themeColor: 'blue',
    badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25',
    glowColor: 'group-hover:border-blue-500/50 group-hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]',
    mainMetric: '433 Followers',
    metricLabel: 'Trang cá nhân chính thức • 39 Đang theo dõi',
    subMetric: 'Người sáng tạo nội dung số • Nhiếp ảnh gia • Kinh doanh',
    tag: 'Kết nối',
    highlight: 'Cập nhật dự án web thực chiến, hình ảnh nhiếp ảnh và kết nối trực tiếp cùng bạn bè, đối tác',
  },
  {
    id: 'tiktok-personal',
    name: 'TikTok Cá Nhân',
    handle: '@nguyndang0802 (20fps)',
    url: 'https://www.tiktok.com/@nguyndang0802',
    icon: TikTokIcon,
    themeColor: 'cyan',
    badgeColor: 'bg-neutral-900/10 dark:bg-white/10 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700',
    glowColor: 'group-hover:border-cyan-500/50 group-hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]',
    mainMetric: '4,389 Tim',
    metricLabel: '226 Followers • 110 Đang theo dõi',
    subMetric: 'Tương tác thực • Video đời sống & sáng tạo',
    tag: 'Creative Lifestyle',
    highlight: 'Video bắt trend sáng tạo, khoảnh khắc hàng ngày, góc nhìn Gen Z & hậu trường sản xuất',
  },
  {
    id: 'github',
    name: 'GitHub Portfolio',
    handle: '@danglio',
    url: 'https://github.com/danglio',
    icon: GitHubIcon,
    themeColor: 'neutral',
    badgeColor: 'bg-neutral-900/10 dark:bg-white/10 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700',
    glowColor: 'group-hover:border-neutral-400 dark:group-hover:border-white/40 group-hover:shadow-[0_0_25px_rgba(140,140,140,0.2)]',
    mainMetric: '6+ Live Apps',
    metricLabel: 'GitHub Pages & Vercel Production',
    subMetric: 'NOVA PWA • Uống Gì • INFOR ARENA • BreeCorner',
    tag: 'Open Source',
    highlight: 'Kho mã nguồn và các dự án Web App, PWA, NCKH và Website thương mại đã triển khai trực tuyến',
  },
  {
    id: 'instagram',
    name: 'Instagram Cá Nhân',
    handle: '@nguyenhoanghaidanglio',
    url: 'https://www.instagram.com/nguyenhoanghaidanglio/',
    icon: InstagramIcon,
    themeColor: 'pink',
    badgeColor: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/25',
    glowColor: 'group-hover:border-pink-500/50 group-hover:shadow-[0_0_25px_rgba(236,72,153,0.25)]',
    mainMetric: '135+ Followers',
    metricLabel: '45 Bài viết • Reels & Photography',
    subMetric: 'Lưu trữ ảnh chụp nghệ thuật & phong cách sống',
    tag: 'Photography',
    highlight: 'Kho ảnh chụp nghệ thuật, Reels visual cuốn hút, phong cách sống & hậu trường sáng tạo',
  },
  {
    id: 'fb-fanpage',
    name: 'Fanpage: Uống Gì Hôm Nay',
    handle: 'Uống gì hôm nay (Trang chính thức)',
    url: 'https://www.facebook.com/share/1AfnEdbkeu/',
    icon: FacebookIcon,
    themeColor: 'blue',
    badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25',
    glowColor: 'group-hover:border-blue-500/50 group-hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]',
    mainMetric: 'Official Page',
    metricLabel: 'Trang chính thức • 3 Followers',
    subMetric: 'Fanpage dự án Web App Hôm Nay Uống Gì Lio',
    tag: 'Project Page',
    highlight: 'Kênh truyền thông chính thức cập nhật bản thử nghiệm, link chơi thử và video Reels của dự án',
  },
];

export default function AchievementsStats({ stats = [] }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyLink = async (url, id) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback
    }
  };

  if (!stats || stats.length === 0) return null;

  // Stagger container variant adhering to 1/3 rule (< 400ms total)
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <div className="space-y-8">
      {/* 1. PRIMARY METRICS BENTO (4 KPI CARDS) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <span className="p-1 rounded-md bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
              <TrendingUp className="w-3.5 h-3.5" />
            </span>
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Chỉ Số Tăng Trưởng & Sáng Tạo
            </h2>
          </div>
          <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Góc nhìn khán giả trực quan</span>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {stats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || TrendingUp;

            return (
              <motion.div
                key={stat.id || index}
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 450, damping: 20 },
                }}
                whileTap={{ scale: 0.98 }}
                className="group relative glass-card p-4 sm:p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm glow-card flex flex-col justify-between overflow-hidden cursor-default"
              >
                {/* AMBIENT LAYER: Soft corner glow */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-indigo-500/15 via-cyan-500/10 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />

                {/* SECONDARY LAYER: Holographic sheen sweeping across card on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between mb-3">
                  {/* Secondary Layer: Icon with spring pop */}
                  <motion.span
                    whileHover={{ scale: 1.15, rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.3 }}
                    className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 shadow-sm border border-neutral-200/60 dark:border-neutral-700/60"
                  >
                    <IconComponent className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </motion.span>

                  {stat.trend && (
                    <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      {stat.trend}
                    </span>
                  )}
                </div>

                <div className="relative z-10">
                  {/* Primary Layer: Animated Roll-up Counter */}
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-900 dark:text-white">
                    <AnimatedCounter
                      targetValue={stat.value}
                      rawNumber={stat.rawNumber}
                      suffix={stat.value.endsWith('%') ? '%' : '+'}
                    />
                  </div>
                  <div className="text-xs text-neutral-800 dark:text-neutral-200 font-semibold line-clamp-1 mt-1">
                    {stat.label}
                  </div>
                  {stat.desc && (
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5">
                      {stat.desc}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* PROOF OF WORK SPOTLIGHT BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-4 sm:p-5 border border-neutral-200/90 dark:border-neutral-800/90 shadow-sm relative overflow-hidden mt-3"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-rose-500/10 via-indigo-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
            {/* Left: Proof statement & Channels */}
            <div className="space-y-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30">
                  <ShieldCheck className="w-3 h-3 text-rose-500" />
                  <span>BẰNG CHỨNG THỰC TẾ // PROOF OF WORK</span>
                </span>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  100% người xem thật & tương tác hữu cơ
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-neutral-900 dark:text-white">
                Khám phá kênh AI 3D LioDesk AI VN & các tác phẩm thực tế đã xuất bản
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Số liệu được đối chiếu trực tiếp T12/2026 từ các kênh đang hoạt động: YouTube công nghệ <span className="font-semibold text-neutral-800 dark:text-neutral-200">@LioDeskAIVN</span> (1,620+ views, 16 subs) và TikTok cá nhân <span className="font-semibold text-neutral-800 dark:text-neutral-200">@nguyndang0802</span> (4,389 lượt thích, 226 followers).
              </p>
            </div>

            {/* Right: Quick Verification CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://www.youtube.com/@LioDeskAIVN"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm glow-btn group/btn cursor-pointer"
              >
                <YouTubeIcon className="w-3.5 h-3.5 text-red-500" />
                <span>YouTube @LioDeskAIVN</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://www.tiktok.com/@nguyndang0802"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold glass-card border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors group/btn cursor-pointer"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
                <span>TikTok 4.4K+ Tim</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. MỤC CHÚ Ý: BẢNG TỔNG HỢP CÁC KÊNH CÁ NHÂN (GÓC NHÌN NGƯỜI XEM THỰC TẾ) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-1">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
              <Eye className="w-4 h-4 text-cyan-500 animate-pulse" />
              <span>MỤC CHÚ Ý // TỔNG HỢP GÓC NHÌN KHÁN GIẢ</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black tracking-tight text-neutral-900 dark:text-white mt-0.5">
              Chi Tiết Số Liệu Các Kênh Cá Nhân Của Lio
            </h3>
          </div>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            Số liệu thực tế truy cập từ góc độ người xem trực tuyến
          </span>
        </div>

        {/* Channels Grid with 3-Layer Motion Design */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4"
        >
          {CHANNEL_INSIGHTS.map((ch) => {
            const Icon = ch.icon;

            return (
              <motion.div
                key={ch.id}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  scale: 1.015,
                  transition: { type: 'spring', stiffness: 400, damping: 22 },
                }}
                className={`group relative glass-card p-4 sm:p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm glow-card flex flex-col justify-between transition-all overflow-hidden ${ch.glowColor}`}
              >
                {/* Ambient Layer */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 via-indigo-500/5 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

                <div>
                  {/* Channel Header */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm ${ch.badgeColor}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
                          {ch.name}
                        </h4>
                        <div className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                          {ch.handle}
                        </div>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 shrink-0">
                      {ch.tag}
                    </span>
                  </div>

                  {/* Highlight Metric Box */}
                  <div className="p-3 rounded-xl bg-neutral-100/80 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-neutral-800/80 space-y-1 mb-3">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
                      <span>{ch.metricLabel}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div className="text-xl sm:text-2xl font-black tracking-tight text-neutral-900 dark:text-white">
                      {ch.mainMetric}
                    </div>
                    <div className="text-[11px] text-neutral-600 dark:text-neutral-300 font-medium line-clamp-1">
                      {ch.subMetric}
                    </div>
                  </div>

                  {/* Description note */}
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed mb-4">
                    {ch.highlight}
                  </p>
                </div>

                {/* Bottom Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-neutral-200/50 dark:border-neutral-800/60">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm glow-btn group/btn"
                  >
                    <span>Xem kênh</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </motion.a>

                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleCopyLink(ch.url, ch.id)}
                    className="p-2 rounded-xl glass-card border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    title="Sao chép link kênh"
                  >
                    {copiedId === ch.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}
