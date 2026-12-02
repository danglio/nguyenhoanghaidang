import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  YouTubeIcon,
  TikTokIcon,
  FacebookIcon,
  InstagramIcon,
  GitHubIcon,
  ZaloIcon,
  GmailIcon,
} from './SocialIcons';

const CHANNELS = [
  {
    id: 'youtube',
    name: 'YouTube: LioDesk AI VN',
    handle: '@LioDeskAIVN',
    metric: '1,620+ views • 16 subs • 6 video',
    description: 'Góc bàn công nghệ 3D cập nhật tin nóng AI, mổ xẻ model mới & review công nghệ.',
    url: 'https://www.youtube.com/@LioDeskAIVN',
    icon: YouTubeIcon,
    iconTint: 'text-red-600 dark:text-red-500',
  },
  {
    id: 'tiktok',
    name: 'TikTok Cá Nhân',
    handle: '@nguyndang0802 (20fps)',
    metric: '4,389 lượt thích • 226 followers',
    description: 'Khoảnh khắc đời thường, video sáng tạo, góc nhìn Gen Z & hậu trường sản xuất.',
    url: 'https://www.tiktok.com/@nguyndang0802',
    icon: TikTokIcon,
    iconTint: 'text-neutral-900 dark:text-white',
  },
  {
    id: 'facebook',
    name: 'Facebook Cá Nhân',
    handle: 'Đăng Lio (@nguyenhoanghaidang82)',
    metric: '433 followers',
    description: 'Chia sẻ ảnh chụp, tiến độ dự án web và kết nối trực tiếp cùng bạn bè, đối tác.',
    url: 'https://www.facebook.com/share/19JS9Xy3rN/',
    icon: FacebookIcon,
    iconTint: 'text-blue-600 dark:text-blue-500',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@danglio',
    metric: '6+ repos • GitHub Pages & Vercel',
    description: 'Kho mã nguồn và các ứng dụng Web App, PWA, NCKH đã triển khai trực tuyến.',
    url: 'https://github.com/danglio',
    icon: GitHubIcon,
    iconTint: 'text-neutral-900 dark:text-white',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@nguyenhoanghaidanglio',
    metric: '135+ followers • 45 bài viết',
    description: 'Lưu trữ ảnh chụp nghệ thuật, Reels và phong cách sống tại TP.HCM.',
    url: 'https://www.instagram.com/nguyenhoanghaidanglio/',
    icon: InstagramIcon,
    iconTint: 'text-pink-600 dark:text-pink-500',
  },
  {
    id: 'fb-fanpage',
    name: 'Fanpage: Uống Gì Hôm Nay',
    handle: 'Trang chính thức',
    metric: '3 followers • Demo & Reels',
    description: 'Kênh truyền thông chính thức cho dự án Web App Hôm Nay Uống Gì Lio.',
    url: 'https://www.facebook.com/share/1AfnEdbkeu/',
    icon: FacebookIcon,
    iconTint: 'text-blue-600 dark:text-blue-500',
  },
  {
    id: 'zalo',
    name: 'Zalo Trực Tiếp',
    handle: 'Nguyễn Hoàng Hải Đăng (Lio)',
    metric: 'Trao đổi nhanh',
    description: 'Nhận làm website, landing page, Web App và trao đổi hợp tác trực tiếp.',
    url: 'https://zalo.me/0862231322',
    icon: ZaloIcon,
    iconTint: 'text-blue-600 dark:text-blue-400',
  },
  {
    id: 'email',
    name: 'Email Hợp Tác & Booking',
    handle: 'contact@danglio.com',
    metric: 'Phản hồi trong ngày',
    description: 'Hòm thư tiếp nhận booking nội dung công nghệ, tài trợ và dự án sản phẩm số.',
    url: 'mailto:contact@danglio.com',
    copyValue: 'contact@danglio.com',
    icon: GmailIcon,
    iconTint: 'text-rose-600 dark:text-rose-500',
  },
];

export default function SocialLinks({ showToast }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const textToCopy = item.copyValue || item.url;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(textToCopy);
      }
      setCopiedId(item.id);
      showToast?.({
        message: `Đã sao chép: ${textToCopy}`,
        type: 'success',
      });
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400 mb-1.5">
            04 / Kênh chính thức &amp; Liên hệ
          </p>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-neutral-950 dark:text-white">
            Kết Nối Với Lio
          </h2>
        </div>
        <p className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
          Số liệu đối chiếu trực tiếp T12/2026
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {CHANNELS.map((ch) => {
          const Icon = ch.icon;
          const isCopied = copiedId === ch.id;

          return (
            <div
              key={ch.id}
              className="group surface-card-interactive rounded-xl p-4 sm:p-5 flex items-start justify-between gap-3"
            >
              <a
                href={ch.url}
                target={ch.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={ch.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="flex items-start gap-3.5 min-w-0 flex-1"
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-neutral-100 dark:bg-[#1A1A1D] border border-neutral-200/80 dark:border-[#2C2C32] flex items-center justify-center shrink-0 mt-0.5 ${ch.iconTint}`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-neutral-950 dark:text-white truncate group-hover:underline underline-offset-4">
                      {ch.name}
                    </h3>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                    <span>{ch.handle}</span>
                    <span className="text-neutral-300 dark:text-neutral-700">•</span>
                    <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                      {ch.metric}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-2 pt-0.5">
                    {ch.description}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={(e) => handleCopy(e, ch)}
                title="Sao chép liên kết"
                aria-label={`Sao chép liên kết ${ch.name}`}
                className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-[#1E1E22] transition-colors shrink-0 cursor-pointer"
              >
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
