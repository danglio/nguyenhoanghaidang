import React from 'react';
import { Globe, Layers, Video, ArrowUpRight, Check } from 'lucide-react';

const SERVICES = [
  {
    id: 'web-landing',
    icon: Globe,
    timeline: '2 – 4 ngày',
    title: 'Website & Landing Page',
    subtitle: 'Chuẩn di động • Tối ưu chuyển đổi',
    purpose: 'Thiết kế Web / Web App',
    presetMessage:
      'Chào Lio, mình quan tâm gói thiết kế Website / Landing Page thương hiệu. Nhờ bạn tư vấn thêm về quy trình và chi phí nhé.',
    deliverables: [
      'Thiết kế độc bản theo phong cách thương hiệu',
      'Tối ưu Mobile / Tablet / Desktop & ảnh WebP siêu nhẹ',
      'Gắn Form nhận khách, nút Zalo & ảnh thẻ share OpenGraph',
      'Deploy live 24/7 trên Vercel & hướng dẫn gắn tên miền riêng',
    ],
  },
  {
    id: 'webapp-pwa',
    icon: Layers,
    timeline: '1 – 2 tuần',
    title: 'Web App, PWA & Tích hợp AI',
    subtitle: 'Ứng dụng tương tác • Cài như App',
    purpose: 'Thiết kế Web / Web App',
    presetMessage:
      'Chào Lio, mình muốn trao đổi về việc xây dựng một Web App / PWA có tính năng tương tác hoặc tích hợp AI.',
    deliverables: [
      'Xây dựng bằng React, TypeScript & Tailwind CSS sạch sẽ',
      'Tích hợp Gemini AI (Vision OCR, Chat, phân tích dữ liệu)',
      'Hỗ trợ chuẩn PWA cài đặt mượt lên iPhone / Android',
      'Bàn giao mã nguồn sạch, dễ bảo trì và nâng cấp',
    ],
  },
  {
    id: 'video-automation',
    icon: Video,
    timeline: 'Theo dự án / tháng',
    title: 'Video Công Nghệ AI & Automation',
    subtitle: 'LioDesk AI VN • Tự động hóa',
    purpose: 'Sản xuất Video AI / 3D',
    presetMessage:
      'Chào Lio, mình muốn hợp tác sản xuất video công nghệ / booking kênh LioDesk AI VN hoặc dựng pipeline tự động hóa.',
    deliverables: [
      'Review công nghệ, app AI & sản phẩm số trực quan (16:9 & 9:16)',
      'Kịch bản storytelling ngắn gọn, rõ ràng, giữ chân người xem',
      'Xây dựng workflow tự động hóa nội dung & đăng tải đa kênh',
      'Xuất file Full HD / 4K sắc nét kèm phụ đề & thumbnail đồng bộ',
    ],
  },
];

const WORKFLOW_STEPS = [
  { num: '01', title: 'Khảo sát & Chọn mẫu', desc: 'Chốt mục tiêu, phong cách & phạm vi rõ ràng' },
  { num: '02', title: 'Thiết kế & Lập trình', desc: 'Dựng bản chạy thử trực tiếp ngay trên link live' },
  { num: '03', title: 'Kiểm thử đa thiết bị', desc: 'Đo tốc độ, test iPhone / iPad / Desktop & 0 lỗi' },
  { num: '04', title: 'Bàn giao & Tên miền', desc: 'Gửi mã nguồn sạch, hướng dẫn dùng & hỗ trợ DNS' },
];

export default function ServicesSection({ onSelectService }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A7234] dark:text-[#D4A962] mb-1.5">
            04 / Dịch vụ &amp; Quy trình
          </p>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1C1915] dark:text-[#F4F0E8]">
            Nhận Triển Khai Trọn Gói
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#7A7063] dark:text-[#968D81]">
          Làm việc trực tiếp • Tiến độ rõ ràng • Xem demo live trước khi bàn giao
        </p>
      </div>

      {/* 3 Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div
              key={svc.id}
              className="surface-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-lg bg-[#EFEAE0] dark:bg-[#24211D] border border-[#E4DDD0] dark:border-[#342F28] flex items-center justify-center text-[#9A7234] dark:text-[#D4A962]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#F2EDE3] dark:bg-[#221F1B] text-[#665D51] dark:text-[#ABA296] border border-[#E6DFD2] dark:border-[#302B25]">
                    {svc.timeline}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#1C1915] dark:text-[#F4F0E8]">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-[#7A7063] dark:text-[#968D81] mt-0.5">
                    {svc.subtitle}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {svc.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-[13px] text-[#5B5349] dark:text-[#B5ACA0] leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-[#9A7234] dark:text-[#D4A962] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#EFEAE0] dark:border-[#24211D]">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService?.({
                      purpose: svc.purpose,
                      message: svc.presetMessage,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1915] dark:text-[#F4F0E8] hover:text-[#9A7234] dark:hover:text-[#D4A962] transition-colors cursor-pointer"
                >
                  <span>Trao đổi gói này</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact 4-Step Workflow Strip */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {WORKFLOW_STEPS.map((step) => (
            <div key={step.num} className="space-y-1">
              <div className="font-mono text-xs font-semibold text-[#9A7234] dark:text-[#D4A962]">
                Bước {step.num}
              </div>
              <div className="text-sm font-bold text-[#1C1915] dark:text-[#F4F0E8]">
                {step.title}
              </div>
              <p className="text-xs text-[#6B6256] dark:text-[#9E9589] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
