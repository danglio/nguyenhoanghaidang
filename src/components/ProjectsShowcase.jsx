import React, { useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  Radio,
  Laptop,
  Workflow,
  Smartphone,
} from 'lucide-react';
import LocalProjectModal from './LocalProjectModal';
import CenkinTestModal from './CenkinTestModal';
import DemoPreviewModal from './DemoPreviewModal';

export const LOCAL_PROJECTS = {
  dynamicMac: {
    id: 'dynamic-mac',
    title: 'DynamicMac — macOS Dynamic Island (SwiftUI)',
    subtitle: 'Ứng dụng native macOS gắn khít khuyết tai thỏ trên MacBook Apple Silicon M2 Pro: giám sát nhân Mach P/E-Core, trình phát nhạc và Face ID HUD.',
    badge: 'Native macOS SwiftUI',
    status: 'Apple Silicon M2 Pro (.app)',
    disclaimer: 'Ứng dụng biên dịch bằng SwiftUI & AppKit (Package.swift), truy xuất phần cứng Apple Silicon qua Mach kernel APIs và NSScreen auxiliaryTopLeft/RightArea.',
    highlights: [
      'Physical Notch Docking: Tính chính xác hình học tai thỏ MacBook, tự chuyển dạng pill trên màn hình rời',
      'Mach Kernel Telemetry: Đọc tách biệt tải P-Core & E-Core, RAM theo thời gian thực (0 memory leak)',
      'Media & Wi-Fi: Đồng bộ Apple Music / Spotify qua DistributedNotificationCenter & CoreWLAN RSSI',
      'Spring Physics & Haptics: Chuyển động lò xo mượt kèm phản hồi xúc giác Trackpad',
    ],
    architecture: [
      {
        title: 'IslandPanel & NotchGeometry (AppKit)',
        desc: 'Cửa sổ NSPanel nổi tầng statusBar không cướp focus, bám khít viền tai thỏ MacBook.',
        tag: 'Window Layer',
      },
      {
        title: 'TelemetryActor (Mach Kernel)',
        desc: 'Đọc PROCESSOR_CPU_LOAD_INFO & sysctl phân tách P-Core / E-Core trên chip M2 Pro, giải phóng vm_deallocate an toàn.',
        tag: 'Hardware Telemetry',
      },
      {
        title: 'MediaService & WiFiService',
        desc: 'Theo dõi bài hát đang phát từ Spotify/Apple Music và thông số cường độ sóng Wi-Fi.',
        tag: 'System Services',
      },
      {
        title: 'IslandStateManager (Priority Engine)',
        desc: 'Điều phối trạng thái ưu tiên (.faceID > .media > .telemetry > .idle) mượt mà.',
        tag: 'State Core',
      },
    ],
    features: [
      {
        title: 'Giám sát phần cứng M2 Pro 10-Core',
        desc: 'Hiển thị biểu đồ tải từng cụm P-Core / E-Core, RAM và Wi-Fi ngay tại khuyết tai thỏ.',
      },
      {
        title: 'Trình phát nhạc & Audio Visualizer',
        desc: 'Ảnh bìa sắc nét, sóng nhạc đồng bộ và mở rộng điều khiển khi di chuột.',
      },
      {
        title: 'Face ID Animation & Trackpad Haptics',
        desc: 'Tích hợp LocalAuthentication cùng phản hồi xúc giác qua NSHapticFeedbackManager.',
      },
      {
        title: 'Kiến trúc Swift Concurrency nhẹ tài nguyên',
        desc: 'Viết bằng Swift Actor giúp chạy ổn định xuyên suốt phiên làm việc.',
      },
    ],
    techStack: {
      Native_UI: ['SwiftUI', 'AppKit NSPanel', 'NSVisualEffectView', 'Spring Physics'],
      System_APIs: ['Mach Kernel API', 'CoreWLAN', 'LocalAuthentication', 'NSHapticFeedbackManager'],
      Platform: ['Apple Silicon M2 Pro', 'Swift Package Manager', 'macOS LSUIElement'],
    },
  },
  cenkin: {
    id: 'cenkin',
    title: 'Cenkin — Radar 360° & Locket Check-in',
    subtitle: 'Nguyên mẫu tương tác UI/UX định vị bạn bè thời gian thực kết hợp widget ảnh Locket màn hình khóa và cơ chế Bump vật lý.',
    badge: 'Interactive Prototype',
    status: 'React & Framer Motion Test Lab',
    disclaimer: 'Nguyên mẫu tương tác trực quan (High-Fidelity Interactive Prototype) cho phép bạn bấm trải nghiệm trực tiếp Radar 360°, camera Locket và mô phỏng Bump ngay trên trang này.',
    highlights: [
      'Radar quét bạn bè 360 độ theo phong cách Zenly',
      'Widget ảnh Locket kèm chuỗi tương tác (Streak)',
      'Mô phỏng cảm biến gia tốc chạm đập máy (Bump) để kết bạn',
      'Thiết kế đồng bộ vị trí thời gian thực qua Socket.io & Redis Geohash',
    ],
    architecture: [
      {
        title: 'Geolocation & Bump Accelerometer',
        desc: 'Truy xuất GPS và nhận diện tương tác chạm máy vật lý để kết nối tức thì.',
        tag: 'Client Sensors',
      },
      {
        title: 'Realtime Socket.io & Redux Toolkit',
        desc: 'Truyền nhận tọa độ p2p/room độ trễ thấp, đồng bộ state danh sách bạn bè.',
        tag: 'Transport & State',
      },
      {
        title: 'Radar 60fps Canvas & Locket Pipeline',
        desc: 'Tính toán góc phương vị, cự ly bạn bè và nén ảnh gửi lên widget màn hình khóa.',
        tag: 'Rendering & Media',
      },
    ],
    features: [
      {
        title: 'Zenly Radar 360°',
        desc: 'Quét và hiển thị vị trí, khoảng cách bạn bè xung quanh theo thời gian thực.',
      },
      {
        title: 'Locket Camera & Chuỗi Streak',
        desc: 'Chụp và gửi ảnh nhanh cùng bộ đếm chuỗi hoạt động hàng ngày.',
      },
      {
        title: 'Cơ chế Bump vật lý',
        desc: 'Chạm nhẹ 2 thiết bị để chia sẻ hồ sơ và kết bạn tức thì.',
      },
      {
        title: 'Ghost Mode & Tối ưu pin',
        desc: 'Cho phép ẩn vị trí linh hoạt và tiết kiệm pin bằng geofencing.',
      },
    ],
    techStack: {
      Frontend: ['React Native Web', 'Redux Toolkit', 'Tailwind CSS', 'Framer Motion'],
      Realtime_Sensors: ['Socket.io', 'Web Geolocation API', 'Bump Engine'],
      Backend: ['Node.js', 'Express', 'Redis Geohash', 'PostGIS'],
    },
  },
  aiCompany: {
    id: 'lio-studio-ai-pipeline',
    title: 'Lio Studio AI Pipeline & Social Auto Poster',
    subtitle: 'Hệ thống sản xuất & xuất bản video tự động cho kênh LioDesk AI VN (@LioDeskAIVN) và Cú Đêm Studio: dựng cảnh 3D/2D, Whisper STT, OmniVoice và lên lịch đăng Playwright + SQLite.',
    badge: 'Production Automation',
    status: 'Apple Silicon M2 Pro • Playwright + SQLite',
    disclaimer: 'Hệ thống tự động hóa chạy nội bộ trên máy Mac Apple Silicon M2 Pro phục vụ sản xuất thực tế cho các kênh nội dung số của Lio.',
    highlights: [
      'Dựng đồng thời bản 16:9 YouTube & 9:16 Shorts/TikTok cho kênh @LioDeskAIVN',
      'Whisper STT & OmniVoice: căn khớp phụ đề từng mili-giây và nhép miệng theo RMS âm thanh',
      'Social Auto Poster (Playwright + SQLite): chống trùng lặp video, tự viết caption SEO và lên lịch đăng',
      'Apple Silicon VideoToolbox: tăng tốc encode H.264/H.265 chuẩn màu QuickTime/YouTube',
    ],
    architecture: [
      {
        title: 'Whisper STT & OmniVoice Audio Engine',
        desc: 'Bóc tách transcript chuẩn từng mili-giây, tổng hợp giọng đọc và trích biên độ RMS nhép môi.',
        tag: 'Audio & Speech',
      },
      {
        title: 'Multi-Studio Renderer (3D Desk / 2D Chibi)',
        desc: 'Sinh góc bàn công nghệ 3D cho @LioDeskAIVN và hoạt hình 2D vẽ tay bằng code cho Cú Đêm Studio.',
        tag: 'Visual Engine',
      },
      {
        title: 'VideoToolbox Hardware Encoding',
        desc: 'Khai thác phần cứng chip M2 Pro để render Full HD / 4K ổn định và nhanh chóng.',
        tag: 'Hardware Encode',
      },
      {
        title: 'Social Auto Poster (Playwright + SQLite)',
        desc: 'Lưu lịch sử đăng vào SQLite (history.db), tự tạo tiêu đề/hashtag và hẹn giờ đăng YouTube & TikTok.',
        tag: 'Distribution',
      },
    ],
    features: [
      {
        title: 'Sản xuất 2 định dạng trong 1 lần chạy',
        desc: 'Đóng gói cả bản ngang 16:9 và bản dọc 9:16 kèm thumbnail đồng bộ.',
      },
      {
        title: 'Lên lịch tự động không trùng lặp',
        desc: 'Quản lý trạng thái đăng tải bằng SQLite và trình duyệt Playwright persistent context.',
      },
      {
        title: 'Đồng bộ khẩu hình theo âm thanh thật',
        desc: 'Phân tích biên độ RMS từ giọng đọc giúp nhân vật Lio chuyển động tự nhiên.',
      },
      {
        title: 'Tối ưu phần cứng Apple Silicon',
        desc: 'Sử dụng FFmpeg VideoToolbox giữ chất lượng sắc nét với thời gian xuất ngắn.',
      },
    ],
    techStack: {
      Speech_AI: ['OpenAI Whisper STT', 'OmniVoice Synthesis', 'Gemini API'],
      Video_Engine: ['Three.js / Canvas 2D', 'FFmpeg VideoToolbox', 'Apple Silicon M2 Pro'],
      Automation: ['Python 3.11', 'Playwright', 'SQLite history.db'],
    },
  },
};

const LIVE_WEB_PROJECTS = [
  {
    id: 'nova',
    category: 'web',
    featured: true,
    year: '12/2026',
    platform: 'Vercel • PWA',
    title: 'NOVA — Lịch Trình Cá Nhân & AI Planner',
    description:
      'Ứng dụng PWA quản lý thời khóa biểu sinh viên HUIT: tích hợp Gemini Vision OCR quét cùng lúc 15 ảnh lịch học, tự động xếp Time Blocking và xuất file .ics sang Apple/Google Calendar trong 1 chạm.',
    image: 'projects/nova.jpg',
    url: 'https://lichtrinhcanhan.vercel.app/',
    cta: 'Mở ứng dụng NOVA',
    stack: ['PWA', 'Gemini Vision OCR', 'Time Blocking', 'Xuất .ics'],
  },
  {
    id: 'uonggi',
    category: 'web',
    featured: true,
    year: '09/2026',
    platform: 'GitHub Pages',
    title: 'Hôm Nay Uống Gì Lio',
    description:
      'Mini Web App giải cứu cơn phân vân chọn đồ uống bằng vòng quay mở hòm CS2 và mở thẻ cầu thủ FIFA Online — đầy đủ 66 món, bộ lọc giá/caffeine và âm thanh tương tác.',
    image: 'projects/uonggi.jpg',
    url: 'https://danglio.github.io/homnayuonggilio/',
    cta: 'Chơi thử trực tiếp',
    secondaryUrl: 'https://www.facebook.com/share/1AfnEdbkeu/',
    secondaryLabel: 'Fanpage',
    stack: ['React 18', 'Framer Motion', 'Tailwind CSS', 'Web Audio'],
  },
  {
    id: 'horizon',
    category: 'brand',
    featured: false,
    year: '11/2026',
    platform: 'Live Demo • 3D Architecture',
    title: 'The Grand Horizon Residence',
    description:
      'Website bất động sản hạng sang phong cách Editorial tối giản: tích hợp ảnh phối cảnh kiến trúc có điểm chạm tương tác, mô hình 3D xoay 360°, roomtour và bộ đổi tone màu trực tiếp.',
    image: 'projects/horizon.jpg',
    url: 'demos/horizon/',
    isRelativeUrl: true,
    cta: 'Xem Live Demo',
    stack: ['React', 'TypeScript', '3D 360° Viewer', 'Editorial UI'],
  },
  {
    id: 'latelier',
    category: 'brand',
    featured: false,
    year: '11/2026',
    platform: 'Live Demo • French Patisserie',
    title: "L'Atelier Dang Lio — Tiệm Bánh Pháp",
    description:
      'Website tiệm bánh ngọt Pháp cao cấp theo tinh thần tạp chí Warm Editorial: tích hợp xưởng tự thiết kế bánh sinh nhật theo size/cốt bánh, thực đơn bơ Pháp AOP và đặt giao hỏa tốc 2 giờ.',
    image: 'projects/latelier.jpg',
    url: 'demos/latelier/',
    isRelativeUrl: true,
    cta: 'Xem Live Demo',
    stack: ['React 18', 'Custom Cake Builder', 'Warm Editorial', 'VietQR'],
  },
  {
    id: 'bevuihoc',
    category: 'web',
    featured: false,
    year: '11/2026',
    platform: 'Live Demo • EdTech App',
    title: 'Bé Vui Học — Tiếng Anh 3–6 Tuổi',
    description:
      'Ứng dụng web học tiếng Anh tương tác theo lộ trình 30 ngày cho trẻ mầm non: bản đồ phiêu lưu, Phonics A–Z, tập tô chữ, luyện nói, nuôi bé cưng và góc quản lý dành cho phụ huynh.',
    image: 'projects/bevuihoc.jpg',
    url: 'demos/bevuihoc/',
    isRelativeUrl: true,
    cta: 'Trải nghiệm Live Demo',
    stack: ['React', 'Tailwind CSS', 'Gamified Learning', 'Interactive Audio'],
  },
  {
    id: 'anyen',
    category: 'brand',
    featured: false,
    year: '11/2026',
    platform: 'Live Demo • Dark Editorial',
    title: 'An Yên Books — Tiệm Sách Tâm Lý',
    description:
      'Website hiệu sách chữa lành phong cách Dark Editorial tinh tế: nổi bật với tính năng chẩn đoán cảm xúc để "kê toa sách" cá nhân hóa, sàn diễn sách 3D và hộp quà combo.',
    image: 'projects/anyen.jpg',
    url: 'demos/anyen/',
    isRelativeUrl: true,
    cta: 'Xem Live Demo',
    stack: ['React', '3D Book Showcase', 'Emotion Matcher', 'Dark Editorial'],
  },
];

const TECHNICAL_BUILDS = [
  {
    id: 'dynamicMac',
    category: 'native',
    year: '10/2026',
    type: 'Native macOS',
    icon: Laptop,
    title: 'DynamicMac — macOS Dynamic Island',
    summary: 'Ứng dụng SwiftUI & AppKit bám khuyết tai thỏ MacBook M2 Pro, đọc Mach CPU P/E-Core, RAM, nhạc Spotify/Apple Music và Face ID.',
    stack: 'SwiftUI • AppKit • Mach Kernel',
    actionLabel: 'Xem kiến trúc',
  },
  {
    id: 'cenkin',
    category: 'native',
    year: '09/2026',
    type: 'Prototype',
    icon: Smartphone,
    title: 'Cenkin — Radar 360° & Locket Check-in',
    summary: 'Nguyên mẫu tương tác định vị bạn bè thời gian thực kiểu Zenly, widget ảnh Locket và cơ chế chạm Bump vật lý.',
    stack: 'React • Framer Motion • Socket.io',
    actionLabel: 'Trải nghiệm demo',
    hasLiveDemo: true,
  },
  {
    id: 'aiCompany',
    category: 'native',
    year: '2026',
    type: 'AI Automation',
    icon: Workflow,
    title: 'Lio Studio AI Pipeline & Social Auto Poster',
    summary: 'Quy trình tự động dựng video 3D/2D cho @LioDeskAIVN, bóc thoại Whisper STT + OmniVoice và tự hẹn giờ đăng YouTube/TikTok bằng Playwright + SQLite.',
    stack: 'Python • Whisper • Playwright • VideoToolbox',
    actionLabel: 'Xem quy trình',
  },
];

const FILTERS = [
  { id: 'all', label: 'Tất cả (9)' },
  { id: 'web', label: 'Web App & PWA (3)' },
  { id: 'brand', label: 'Website Thương Hiệu (3)' },
  { id: 'native', label: 'AI, Native & Prototype (3)' },
];

export default function ProjectsShowcase({ showToast }) {
  const baseUrl = import.meta.env.BASE_URL;
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeLocalProject, setActiveLocalProject] = useState(null);
  const [activeDemoProject, setActiveDemoProject] = useState(null);
  const [isCenkinTestOpen, setIsCenkinTestOpen] = useState(false);

  const visibleWebProjects =
    activeFilter === 'all'
      ? LIVE_WEB_PROJECTS
      : activeFilter === 'web' || activeFilter === 'brand'
      ? LIVE_WEB_PROJECTS.filter((p) => p.category === activeFilter)
      : [];

  const showWeb = visibleWebProjects.length > 0;
  const showNative = activeFilter === 'all' || activeFilter === 'native';

  return (
    <div className="space-y-8">
      {/* Section Header + Clean Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400 mb-1.5">
            01 / Dự án thực chiến
          </p>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-neutral-950 dark:text-white">
            Sản Phẩm Web, App &amp; Tự Động Hóa
          </h2>
        </div>

        {/* Clean Segmented Filter */}
        <div
          role="tablist"
          aria-label="Lọc dự án theo danh mục"
          className="inline-flex items-center p-1 rounded-lg bg-neutral-100 dark:bg-[#131315] border border-neutral-200 dark:border-[#242428] self-start sm:self-auto max-w-full overflow-x-auto"
        >
          {FILTERS.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#232328] text-neutral-950 dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. LIVE WEB APPS & BRAND WEBSITES WITH REAL SCREENSHOTS */}
      {showWeb && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleWebProjects.map((project) => {
            const href = project.isRelativeUrl ? `${baseUrl}${project.url}` : project.url;
            return (
            <article
              key={project.id}
              className="group surface-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Real Live Screenshot Preview — opens in-app full-screen preview */}
                <button
                  type="button"
                  onClick={() => setActiveDemoProject({ ...project, resolvedUrl: href })}
                  aria-label={`Xem trực tiếp ${project.title}`}
                  className="block w-full text-left relative aspect-[16/10] bg-neutral-100 dark:bg-[#1A1A1D] border-b border-neutral-200 dark:border-[#242428] overflow-hidden cursor-pointer"
                >
                  <img
                    src={`${baseUrl}${project.image}`}
                    alt={`Giao diện thực tế của ${project.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-white/95 dark:bg-[#131315]/95 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-[#2C2C32] shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{project.platform}</span>
                  </span>
                </button>

                {/* Text Body */}
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold tracking-tight text-neutral-950 dark:text-white leading-snug">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 shrink-0 pt-1">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-[13.5px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Subtle Mono Stack Line */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-neutral-100 dark:bg-[#1A1A1D] text-neutral-600 dark:text-neutral-400 border border-neutral-200/70 dark:border-[#28282E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-neutral-100 dark:border-[#1E1E22] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveDemoProject({ ...project, resolvedUrl: href })}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-neutral-950 dark:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{project.cta}</span>
                </button>

                <div className="flex items-center gap-3">
                  {project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                      {project.secondaryLabel} ↗
                    </a>
                  )}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Mở trong tab trình duyệt mới"
                    aria-label={`Mở ${project.title} trong tab mới`}
                    className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      )}

      {/* 2. NATIVE MACOS, PROTOTYPE & AI AUTOMATION INDEX */}
      {showNative && (
        <div className="space-y-3">
          {activeFilter === 'all' && (
            <div className="flex items-center justify-between pt-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                Ứng dụng Native, Prototype &amp; Hệ thống tự động hóa
              </h3>
              <span className="text-xs text-neutral-400 dark:text-neutral-500 hidden sm:inline">
                Nhấn để xem kiến trúc hoặc chạy bản tương tác
              </span>
            </div>
          )}

          <div className="surface-card rounded-2xl divide-y divide-neutral-200 dark:divide-[#242428] overflow-hidden">
            {TECHNICAL_BUILDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="p-5 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-neutral-50/80 dark:hover:bg-[#18181B] transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-[#1E1E22] border border-neutral-200/80 dark:border-[#2C2C32] flex items-center justify-center text-neutral-700 dark:text-neutral-300 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h4 className="text-sm sm:text-[15px] font-bold text-neutral-950 dark:text-white">
                          {item.title}
                        </h4>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-[#1E1E22] text-neutral-600 dark:text-neutral-400">
                          {item.type}
                        </span>
                        <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                        {item.summary}
                      </p>
                      <p className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 pt-0.5">
                        {item.stack}
                      </p>
                    </div>
                  </div>

                  {/* Clean Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 md:pl-0">
                    {item.hasLiveDemo ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setIsCenkinTestOpen(true)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-85 transition-opacity cursor-pointer"
                        >
                          <Radio className="w-3.5 h-3.5" />
                          <span>Chạy thử demo</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveLocalProject(LOCAL_PROJECTS.cenkin)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#1A1A1D] border border-neutral-200 dark:border-[#2C2C32] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
                        >
                          <span>Kiến trúc</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveLocalProject(LOCAL_PROJECTS[item.id])}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-[#1A1A1D] border border-neutral-200 dark:border-[#2C2C32] text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{item.actionLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Architecture Modal */}
      <LocalProjectModal
        project={activeLocalProject}
        isOpen={Boolean(activeLocalProject)}
        onClose={() => setActiveLocalProject(null)}
      />

      {/* Interactive Cenkin Prototype Modal */}
      <CenkinTestModal
        isOpen={isCenkinTestOpen}
        onClose={() => setIsCenkinTestOpen(false)}
        showToast={showToast}
      />

      {/* Full-Screen Mobile-Friendly Live Demo Preview Modal */}
      <DemoPreviewModal
        project={activeDemoProject}
        isOpen={Boolean(activeDemoProject)}
        onClose={() => setActiveDemoProject(null)}
      />
    </div>
  );
}
