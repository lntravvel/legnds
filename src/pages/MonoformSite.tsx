import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import {
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkles,
  Globe,
  X,
  CheckCircle2,
  QrCode,
  Clock,
  Award,
  Headphones,
  TrendingUp,
  Lock,
  Eye,
  Bell,
} from 'lucide-react';
import { BrandIcons } from '../components/BrandIcons';

// Lazy-load AI Assistant so initial mobile page load stays ultra-fast and lightweight
const LazyAIChat = lazy(() =>
  import('../components/AIChat').then((mod) => ({ default: mod.AIChat }))
);

export type PlatformId = 'tango' | 'xena' | 'bigo';

interface YoutubeShowreelItem {
  id: string;
  tagAr: string;
  tagEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  poster: string;
}

const SHOWREEL_VIDEOS: YoutubeShowreelItem[] = [
  {
    id: 'a5I-eEkg2zM',
    tagAr: 'العرض الرسمي',
    tagEn: 'Official Showreel',
    titleAr: 'منظومة وكالة الأساطير',
    titleEn: 'Legends Agency Studio',
    descAr: 'إدارة وتأهيل صناع المحتوى بأعلى المعايير الاحترافية',
    descEn: 'Executive creator management & official verification',
    poster: '/assets/streamers/legends_host_1.webp',
  },
  {
    id: 'mby0aMdDG2w',
    tagAr: 'توثيق المذيعين',
    tagEn: 'VIP Verification',
    titleAr: 'نجوم البث المباشر',
    titleEn: 'Verified Live Broadcasters',
    descAr: 'تفعيل الحسابات الرسمية وخطط النمو الشهرية',
    descEn: 'Official account activation & structured monthly growth',
    poster: '/assets/streamers/legends_host_7.webp',
  },
  {
    id: 'aUA1wO2q_Xk',
    tagAr: 'جولات وتحديات',
    tagEn: 'PK Championships',
    titleAr: 'بطولات وتصدر يومي',
    titleEn: 'Official PK Events',
    descAr: 'تنسيق أقوى الجولات الرسمية لرفع التفاعل والانتشار',
    descEn: 'Coordinated daily battles & high-visibility events',
    poster: '/assets/streamers/legends_host_6.webp',
  },
  {
    id: 'Fykwnnekw-U',
    tagAr: 'قصص النجاح',
    tagEn: 'Creator Success',
    titleAr: 'احتراف البث المباشر',
    titleEn: 'Live Streaming Mastery',
    descAr: 'تحقيق مستويات التميز بإشراف فريق الإدارة المتخصص',
    descEn: 'Consistent milestones backed by 24/7 VIP support',
    poster: '/assets/streamers/legends_host_8.webp',
  },
];

const CrispSnapchatIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="16" fill="#FFFC00" />
    <path
      d="M32 13C24.5 13 20 17.8 20 24.8C20 26.8 20.3 28.6 20.7 30C20.9 30.6 20.5 31.1 19.9 31.3C18.4 31.8 16.5 32.1 15.6 32.9C15.1 33.4 15.1 34.3 15.7 34.9C16.7 35.8 19.2 36.6 20.6 37.3C21.1 37.6 21.3 38.2 21 38.8C19.8 41.3 17.5 43.7 14.3 44.7C13.6 44.9 13.4 45.8 14 46.3C15.8 47.9 18.8 48.6 21.5 48.8C22.2 48.9 22.7 49.4 23.1 49.9C24.4 51.3 27.5 52.5 32 52.5C36.5 52.5 39.6 51.3 40.9 49.9C41.3 49.4 41.8 48.9 42.5 48.8C45.2 48.6 48.2 47.9 50 46.3C50.6 45.8 50.4 44.9 49.7 44.7C46.5 43.7 44.2 41.3 43 38.8C42.7 38.2 42.9 37.6 43.4 37.3C44.8 36.6 47.3 35.8 48.3 34.9C48.9 34.3 48.9 33.4 48.4 32.9C47.5 32.1 45.6 31.8 44.1 31.3C43.5 31.1 43.1 30.6 43.3 30C43.7 28.6 44 26.8 44 24.8C44 17.8 39.5 13 32 13Z"
      fill="#FFFFFF"
      stroke="#000000"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
  </svg>
);

const CrispTelegramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="16" fill="url(#tg-grad)" />
    <defs>
      <linearGradient id="tg-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop stopColor="#37BBFE" />
        <stop offset="1" stopColor="#007DBB" />
      </linearGradient>
    </defs>
    <path
      d="M47.6 18.2L14.2 31.1C11.9 32 11.9 33.3 13.8 33.9L22.4 36.6L42.2 24.1C43.1 23.5 44 23.8 43.3 24.5L27.2 39L26.6 48.1C27.5 48.1 28.1 47.7 28.7 47.1L33.1 42.8L42.2 49.5C43.9 50.4 45.1 49.9 45.5 47.9L51.3 20.5C51.9 18.1 50.3 17.1 47.6 18.2Z"
      fill="#FFFFFF"
    />
  </svg>
);

const CrispYouTubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="16" fill="#FF0000" />
    <path
      d="M50.8 23.3C50.3 21.3 48.7 19.7 46.7 19.2C43.1 18.2 32 18.2 32 18.2C32 18.2 20.9 18.2 17.3 19.2C15.3 19.7 13.7 21.3 13.2 23.3C12.2 26.9 12.2 32 12.2 32C12.2 32 12.2 37.1 13.2 40.7C13.7 42.7 15.3 44.3 17.3 44.8C20.9 45.8 32 45.8 32 45.8C32 45.8 43.1 45.8 46.7 44.8C48.7 44.3 50.3 42.7 50.8 40.7C51.8 37.1 51.8 32 51.8 32C51.8 32 51.8 26.9 50.8 23.3Z"
      fill="#FFFFFF"
    />
    <path d="M28 38.2V25.8L38.8 32L28 38.2Z" fill="#FF0000" />
  </svg>
);

const SOCIAL_CHANNELS = [
  {
    id: 'whatsapp',
    nameAr: 'واتساب',
    nameEn: 'WhatsApp',
    url: 'https://wa.me/201069560025',
    Icon: BrandIcons.WhatsApp,
  },
  {
    id: 'telegram',
    nameAr: 'تيليجرام',
    nameEn: 'Telegram',
    url: 'https://t.me/legeends1agency',
    Icon: CrispTelegramIcon,
  },
  {
    id: 'tiktok',
    nameAr: 'تيك توك',
    nameEn: 'TikTok',
    url: 'https://www.tiktok.com/@legends.1.agency',
    Icon: BrandIcons.TikTok,
  },
  {
    id: 'instagram',
    nameAr: 'انستجرام',
    nameEn: 'Instagram',
    url: 'https://www.instagram.com/legends_agenccy/',
    Icon: BrandIcons.Instagram,
  },
  {
    id: 'snapchat',
    nameAr: 'سناب شات',
    nameEn: 'Snapchat',
    url: 'https://www.snapchat.com/@legeendsagency',
    Icon: CrispSnapchatIcon,
  },
  {
    id: 'youtube',
    nameAr: 'يوتيوب',
    nameEn: 'YouTube',
    url: 'https://www.youtube.com/shorts/Fykwnnekw-U',
    Icon: CrispYouTubeIcon,
  },
  {
    id: 'facebook',
    nameAr: 'فيسبوك',
    nameEn: 'Facebook',
    url: 'https://www.facebook.com/share/18K86fqxqd/?mibextid=wwXIfr',
    Icon: BrandIcons.Facebook,
  },
];

const TANGO_TIERS = [
  {
    levelAr: 'المستوى الأول',
    levelEn: 'Tier 01',
    num: '01',
    reward: '40$',
    hoursAr: '90 ساعة بث شهرياً',
    hoursEn: '90 Broadcast Hours / Mo',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Minimum 20 Active Days',
    featured: false,
  },
  {
    levelAr: 'المستوى الثاني',
    levelEn: 'Tier 02',
    num: '02',
    reward: '80$',
    hoursAr: '150 ساعة بث شهرياً',
    hoursEn: '150 Broadcast Hours / Mo',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Minimum 20 Active Days',
    featured: false,
  },
  {
    levelAr: 'المستوى الثالث · VIP',
    levelEn: 'Tier 03 · VIP',
    num: '03',
    reward: '100$',
    hoursAr: '200 ساعة بث شهرياً',
    hoursEn: '200 Broadcast Hours / Mo',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Minimum 20 Active Days',
    featured: true,
  },
];

export function MonoformSite() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const isAr = lang === 'ar';

  // Defer video & AI widget mounting until after initial paint so mobile opens instantaneously
  const [enableHeroVideo, setEnableHeroVideo] = useState(false);
  const [mountAIWidget, setMountAIWidget] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  // Clean Lightbox Modals (opened strictly on user click)
  const [tangoPosterOpen, setTangoPosterOpen] = useState(false);
  const [xenaDetailsOpen, setXenaDetailsOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<YoutubeShowreelItem | null>(null);

  // VIP Application Form State
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('tango');
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('مبتدئ (أرغب بالتدريب والتأهيل)');
  const [accountId, setAccountId] = useState('');

  // Sync HTML dir/lang for crisp RTL/LTR typography
  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
  }, [isAr]);

  // Defer non-critical background video & AI assistant after initial paint
  useEffect(() => {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;

    const videoTimer = window.setTimeout(() => {
      // Only stream background MP4 automatically on desktop or fast non-data-saver connections;
      // mobile renders the instant crisp 64KB WebP poster with zero video decoder lag!
      if (!conn?.saveData && !prefersReduced && isDesktop) {
        setEnableHeroVideo(true);
      }
    }, 450);

    const aiTimer = window.setTimeout(() => {
      setMountAIWidget(true);
    }, 1200);

    return () => {
      window.clearTimeout(videoTimer);
      window.clearTimeout(aiTimer);
    };
  }, []);

  // Automatically pause desktop Hero video when scrolled out of viewport to save 100% GPU
  useEffect(() => {
    if (!enableHeroVideo || !heroSectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const video = heroVideoRef.current;
        if (!video) return;
        if (entries[0]?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(heroSectionRef.current);
    return () => observer.disconnect();
  }, [enableHeroVideo]);

  const toggleHeroSound = () => {
    if (!enableHeroVideo) {
      setEnableHeroVideo(true);
      setHeroMuted(false);
      return;
    }
    const next = !heroMuted;
    if (heroVideoRef.current) {
      heroVideoRef.current.muted = next;
      heroVideoRef.current.play().catch(() => {});
    }
    setHeroMuted(next);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const choosePlatformAndApply = (platform: PlatformId) => {
    setSelectedPlatform(platform);
    scrollToSection('apply');
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const platformLabel =
      selectedPlatform === 'tango'
        ? 'Tango Live — تانجو لايف (تقديم فوري)'
        : selectedPlatform === 'xena'
        ? 'Xena Live — زينا لايف (تقديم فوري)'
        : 'Bigo Live — بيجو لايف (تسجيل اهتمام مسبق لافتتاح الوكالة قريباً)';

    const lines = [
      selectedPlatform === 'bigo'
        ? `⏳ تسجيل اهتمام مسبق (قائمة انتظار بيجو لايف) — وكالة الأساطير`
        : `✨ طلب انضمام رسمي — وكالة الأساطير (Legends Agency)`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📱 المنصة المختارة: ${platformLabel}`,
      `👤 الاسم: ${fullName || 'غير محدد'}`,
      `🌍 الدولة: ${country || 'غير محدد'}`,
      `🎂 العمر: ${age || '18+'}`,
      `📞 رقم التواصل: ${phone || 'غير محدد'}`,
      `🎙️ الخبرة: ${experience}`,
      accountId ? `🆔 آيدي الحساب / ملاحظات: ${accountId}` : '',
    ].filter(Boolean);

    const encoded = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/201069560025?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen w-full bg-[#000000] text-[#f5f5f7] font-sans antialiased selection:bg-[#d4af37]/30 selection:text-white"
    >
      {/* =====================================================================
          1. APPLE-GRADE MINIMALIST EXECUTIVE NAVBAR
         ===================================================================== */}
      <header className="fixed top-0 inset-x-0 z-50 h-14 sm:h-16 bg-[#000000]/88 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer group text-start"
          >
            <img
              src="/assets/legends_official_3d.webp"
              alt="Legends Agency"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
            />
            <div className="leading-tight">
              <div className="text-xs sm:text-sm font-bold tracking-tight text-[#f5f5f7] group-hover:text-white transition">
                {isAr ? 'وكالة الأساطير' : 'Legends Agency'}
              </div>
              <div className="text-[9.5px] font-mono tracking-[0.18em] text-[#d4af37] uppercase">
                OFFICIAL VIP
              </div>
            </div>
          </button>

          {/* Clean Desktop Editorial Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#a1a1a6]">
            <button
              type="button"
              onClick={() => scrollToSection('platforms')}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? 'المنصات المعتمدة' : 'Platforms'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('rewards')}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? 'نظام الثابت' : 'Fixed Rewards'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('benefits')}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? 'مزايا الوكالة' : 'Why Legends'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('showreel')}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? 'أعمالنا' : 'Showreel'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? 'التقديم' : 'Apply'}
            </button>
          </nav>

          {/* End Actions: Language + Primary VIP CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-2.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[11px] font-medium text-[#d2d2d7] flex items-center gap-1.5 transition cursor-pointer"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold tracking-tight transition cursor-pointer"
            >
              {isAr ? 'انضم الآن' : 'Join Now'}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. APPLE × BMW FLAGSHIP HERO SECTION (CLEAN, MONUMENTAL, ZERO CLUTTER)
         ===================================================================== */}
      <section
        ref={heroSectionRef}
        className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 min-h-[84vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.07]"
      >
        {/* Instant Lightweight Poster + Optional Desktop Deferred Video */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/assets/videos/drone_stage_poster.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover opacity-45"
          />
          {enableHeroVideo && (
            <video
              ref={heroVideoRef}
              src="/assets/videos/drone_stage.mp4"
              poster="/assets/videos/drone_stage_poster.webp"
              autoPlay
              loop
              muted={heroMuted}
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover opacity-45"
            />
          )}
          {/* Architectural Apple/BMW Obsidian Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(212,175,55,0.10) 0%, transparent 55%), linear-gradient(180deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.58) 45%, #000000 100%)',
            }}
          />
        </div>

        {/* Discreet Sound Toggle (Desktop / Optional) */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 flex justify-end">
          <button
            type="button"
            onClick={toggleHeroSound}
            className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[11px] font-medium text-[#d2d2d7] flex items-center gap-1.5 transition cursor-pointer"
          >
            {heroMuted || !enableHeroVideo ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{isAr ? 'تشغيل صوت العرض' : 'Play Showreel Audio'}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isAr ? 'كتم الصوت' : 'Mute Audio'}</span>
              </>
            )}
          </button>
        </div>

        {/* Center Editorial Lockup */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 my-auto py-8 sm:py-12 text-center space-y-5 sm:space-y-6">
          <div className="flex justify-center">
            <img
              src="/assets/legends_official_3d.webp"
              alt="شعار وكالة الأساطير"
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_12px_35px_rgba(212,175,55,0.35)]"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.12] text-[11px] sm:text-xs font-medium text-[#e5c158]">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isAr
                ? 'الوكيل الرسمي المعتمد لإدارة وتأهيل صناع المحتوى'
                : 'Official Certified Creator Management Agency'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-6xl md:text-[68px] font-extrabold tracking-tight leading-[1.08] text-[#f5f5f7]">
            <span className="block">{isAr ? 'وكالة الأساطير.' : 'Legends Agency.'}</span>
            <span className="block mt-1.5 bg-gradient-to-r from-[#f5e6c8] via-[#d4af37] to-[#f5f5f7] bg-clip-text text-transparent">
              {isAr ? 'صناعة نجوم البث المباشر.' : 'Where Live Stars Are Made.'}
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-[#a1a1a6] max-w-2xl mx-auto leading-relaxed font-normal">
            {isAr
              ? 'منظومة احترافية متكاملة لتوثيق المذيعين، تدريبهم على تصدر البث، وحماية حساباتهم على مدار الساعة عبر Tango Live و Xena Live — وقريباً على Bigo Live.'
              : 'An executive management ecosystem offering instant verification, audience growth coaching, and 24/7 account protection on Tango Live & Xena Live — with Bigo Live launching soon.'}
          </p>

          {/* 2 Crystal-Clear Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-[0_10px_30px_rgba(255,255,255,0.14)]"
            >
              <span>{isAr ? 'قدّم طلب انضمامك' : 'Apply for Membership'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('platforms')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-[#f5f5f7] text-sm font-semibold transition cursor-pointer"
            >
              {isAr ? 'استكشف المنصات والأنظمة' : 'Explore Partner Platforms'}
            </button>
          </div>
        </div>

        {/* Apple Spec Strip: 3 Executive Metrics */}
        <div className="relative z-10 max-w-4xl w-full mx-auto px-5 sm:px-8 pt-6 border-t border-white/[0.08]">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg sm:text-2xl font-bold text-[#f5f5f7] tracking-tight">+12,000</div>
              <div className="text-[11px] sm:text-xs text-[#86868b] mt-0.5">
                {isAr ? 'مذيع وصانع محتوى' : 'Active Creators'}
              </div>
            </div>
            <div className="border-x border-white/[0.08] px-2">
              <div className="text-lg sm:text-2xl font-bold text-[#e5c158] tracking-tight">24/7</div>
              <div className="text-[11px] sm:text-xs text-[#86868b] mt-0.5">
                {isAr ? 'إدارة ودعم وحماية VIP' : 'VIP Account Support'}
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-[#f5f5f7] tracking-tight">
                {isAr ? 'مجاناً 100%' : '100% Free'}
              </div>
              <div className="text-[11px] sm:text-xs text-[#86868b] mt-0.5">
                {isAr ? 'توثيق وتدريب بدون رسوم' : 'Zero Registration Fees'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. BMW SHOWROOM PLATFORM CARDS (TANGO ACTIVE · XENA ACTIVE · BIGO COMING SOON)
         ===================================================================== */}
      <section id="platforms" className="py-16 sm:py-24 bg-[#060608] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10 sm:space-y-14">
          {/* Section Header */}
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'PARTNER PLATFORMS · المنصات المعتمدة' : 'OFFICIAL PARTNER PLATFORMS'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'منصات البث الشريكة في وكالة الأساطير.' : 'Choose Your Broadcasting Stage.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b] leading-relaxed">
              {isAr
                ? 'التقديم والتفعيل متاح حالياً بشكل فوري على تانجو لايف وزينا لايف، مع الاستعداد لإطلاق وكالتنا الرسمية في بيجو لايف قريباً.'
                : 'Immediate onboarding is live for Tango Live and Xena Live, while our official Bigo Live agency division prepares to launch soon.'}
            </p>
          </div>

          {/* 3 Flagship Showroom Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* CARD 1: TANGO LIVE (ACTIVE + FIXED BONUS) */}
            <article className="rounded-[28px] bg-[#0d0d11] border border-white/[0.1] p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="space-y-5">
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl overflow-hidden border border-white/15 bg-black p-0.5 shrink-0">
                      <BrandIcons.Tango className="w-full h-full rounded-xl" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#f5f5f7]">Tango Live</h3>
                      <span className="text-xs text-[#86868b]">
                        {isAr ? 'تانجو لايف · بث مرئي عالمي' : 'Global Live Video'}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{isAr ? 'متاح الآن' : 'Active Now'}</span>
                  </span>
                </div>

                {/* Editorial Preview Image */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/[0.08]">
                  <img
                    src="/assets/streamers/legends_host_7.webp"
                    alt="Tango Live Broadcaster"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      {isAr ? '+10,000 مذيع وصانع محتوى' : '10,000+ Creators'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#d4af37] text-black font-bold text-[10.5px]">
                      {isAr ? 'نظام الثابت متاح' : 'Fixed Bonus'}
                    </span>
                  </div>
                </div>

                {/* Key Highlight Box */}
                <div className="p-3.5 rounded-2xl bg-[#d4af37]/[0.08] border border-[#d4af37]/25">
                  <div className="text-xs font-bold text-[#e5c158]">
                    {isAr
                      ? 'مكافأة ثابتة شهرية (40$ إلى 100$) + النسبة'
                      : '$40 to $100 Monthly Fixed Bonus + Share'}
                  </div>
                  <div className="text-[11.5px] text-[#a1a1a6] mt-0.5">
                    {isAr
                      ? 'تصرف بنهاية كل شهر عند استيفاء ساعات البث المعتمدة.'
                      : 'Paid monthly alongside revenue share upon completing target hours.'}
                  </div>
                </div>

                {/* 3 Concise Benefits */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#d2d2d7]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'تفعيل حساب مذيع رسمي ودعم الظهور في Explore.'
                        : 'Official broadcaster activation & Explore visibility.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'عقد نظام ثابت لمدة شهر قابل للتمديد حتى 3 أشهر.'
                        : '1-month fixed bonus program, renewable up to 3 months.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'متابعة وحماية مباشرة للحساب على مدار الساعة.'
                        : '24/7 direct technical support and account protection.'}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('tango')}
                  className="w-full py-3 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <span>{isAr ? 'قدّم في تانجو لايف' : 'Apply for Tango Live'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('rewards')}
                  className="w-full py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-semibold text-[#d2d2d7] transition cursor-pointer"
                >
                  {isAr ? 'تفاصيل جدول المكافآت والشروط ↓' : 'View Fixed Reward Tiers ↓'}
                </button>
              </div>
            </article>

            {/* CARD 2: XENA LIVE (ACTIVE — VOICE ROOMS & PK) */}
            <article className="rounded-[28px] bg-[#0d0d11] border border-white/[0.1] p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="space-y-5">
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl overflow-hidden border border-white/15 bg-black p-0.5 shrink-0">
                      <BrandIcons.Xena className="w-full h-full rounded-xl" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#f5f5f7]">Xena Live</h3>
                      <span className="text-xs text-[#86868b]">
                        {isAr ? 'زينا لايف · غرف صوتية وتفاعل' : 'Interactive Voice Rooms'}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{isAr ? 'متاح الآن' : 'Active Now'}</span>
                  </span>
                </div>

                {/* Editorial Preview Image */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/[0.08]">
                  <img
                    src="/assets/streamers/legends_host_1.webp"
                    alt="Xena Live Voice Host"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      {isAr ? '+2,000 مذيع ومذيعة' : '2,000+ Voice Hosts'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white font-semibold text-[10.5px]">
                      {isAr ? 'بث صوتي بدون كاميرا' : 'Voice Only'}
                    </span>
                  </div>
                </div>

                {/* Key Highlight Box */}
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.09]">
                  <div className="text-xs font-bold text-[#f5f5f7]">
                    {isAr
                      ? 'توثيق رسمي فوري + إدارة غرف صوتية وجولات PK'
                      : 'Instant Official Badge + Voice Room & PK Growth'}
                  </div>
                  <div className="text-[11.5px] text-[#a1a1a6] mt-0.5">
                    {isAr
                      ? 'مثالي لمن يفضل البث الصوتي الحواري والترفيهي بدون فتح الكاميرا.'
                      : 'Ideal for hosts who prefer engaging audio rooms without camera.'}
                  </div>
                </div>

                {/* 3 Concise Benefits */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#d2d2d7]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'ربط فوري بكود وكالة الأساطير وتفعيل شارة المذيع المعتمد.'
                        : 'Direct linking to Legends Agency official code & host badge.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'جدولة تحديات PK ومسابقات ترفع تفاعل وتصدر غرفتك.'
                        : 'Scheduled daily & weekly PK tournaments to boost room traffic.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'تدريب مجاني للمبتدئين وإشراف مباشر من إدارة الوكالة.'
                        : 'Step-by-step coaching for newcomers by dedicated supervisors.'}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('xena')}
                  className="w-full py-3 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <span>{isAr ? 'قدّم في زينا لايف' : 'Apply for Xena Live'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setXenaDetailsOpen(true)}
                  className="w-full py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-semibold text-[#d2d2d7] transition cursor-pointer"
                >
                  {isAr ? 'عرض شروط ومستويات زينا لايف' : 'View Xena Requirements & Tiers'}
                </button>
              </div>
            </article>

            {/* CARD 3: BIGO LIVE (CLEARLY MARKED "COMING SOON · قريباً") */}
            <article className="rounded-[28px] bg-gradient-to-b from-[#111116] to-[#09090c] border border-[#d4af37]/30 p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-[inset_0_1px_0_rgba(212,175,55,0.18)]">
              <div className="space-y-5">
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl overflow-hidden border border-white/15 bg-black p-0.5 shrink-0 opacity-90">
                      <BrandIcons.Bigo className="w-full h-full rounded-xl" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#f5f5f7]">Bigo Live</h3>
                      <span className="text-xs text-[#e5c158]">
                        {isAr ? 'بيجو لايف · قريباً في الأساطير' : 'Upcoming Agency Division'}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[11px] font-bold text-[#f5d08a] shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{isAr ? 'قريباً' : 'Coming Soon'}</span>
                  </span>
                </div>

                {/* Architectural Coming Soon Visual Box (Zero false numbers!) */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#07070a] border border-white/[0.08] flex flex-col items-center justify-center p-5 text-center">
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 40%, rgba(212,175,55,0.16) 0%, rgba(0,168,255,0.08) 45%, transparent 75%)',
                    }}
                  />
                  <div className="relative z-10 w-12 h-12 rounded-2xl overflow-hidden border border-white/20 mb-2.5 shadow-lg">
                    <BrandIcons.Bigo className="w-full h-full" />
                  </div>
                  <div className="relative z-10 text-xs font-mono tracking-[0.22em] uppercase text-[#e5c158] font-bold">
                    COMING SOON
                  </div>
                  <div className="relative z-10 text-sm font-bold text-white mt-1">
                    {isAr ? 'قريباً انطلاق وكالتنا الرسمية في بيجو لايف' : 'Official Bigo Live Agency Launching Soon'}
                  </div>
                </div>

                {/* Honest, Clear Status Explanation */}
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <div className="text-xs font-bold text-[#f5d08a]">
                    {isAr
                      ? 'لم يبدأ التفعيل على بيجو لايف بعد'
                      : 'Onboarding Not Started Yet'}
                  </div>
                  <div className="text-[11.5px] text-[#a1a1a6] mt-0.5 leading-relaxed">
                    {isAr
                      ? 'نجهز حالياً لإطلاق وكالة الأساطير المعتمدة داخل Bigo Live قريباً. يمكنك تسجيل اهتمامك المسبق لنبلغك فور الافتتاح الرسمي.'
                      : 'We are currently preparing our official Bigo Live agency launch. Register your early interest to be notified on day one.'}
                  </div>
                </div>

                {/* 3 Concise Upcoming Highlights */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#a1a1a6]">
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'منظومة عقود وتوثيق رسمي قيد التجهيز النهائي.'
                        : 'Official host contracts & verification system in final preparation.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'أولوية الانضمام والتأهيل للمسجلين في قائمة الانتظار.'
                        : 'Priority onboarding for creators on our early waitlist.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'إشعار مباشر عبر واتساب فور بدء استقبال المذيعين.'
                        : 'Direct WhatsApp notification as soon as registration opens.'}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Action: Early Interest Waitlist */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('bigo')}
                  className="w-full py-3 rounded-full bg-[#d4af37]/15 hover:bg-[#d4af37]/25 border border-[#d4af37]/45 text-[#f5d08a] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  <span>{isAr ? 'سجّل اهتمامك عند الافتتاح' : 'Join Early Waitlist'}</span>
                </button>
                <div className="text-center text-[11px] text-[#86868b] py-1">
                  {isAr
                    ? 'للتفعيل الفوري اليوم، اختر تانجو لايف أو زينا لايف'
                    : 'For immediate activation today, choose Tango or Xena'}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. APPLE PRO SPEC TABLE: TANGO LIVE FIXED MONTHLY BONUS SYSTEM
         ===================================================================== */}
      <section id="rewards" className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                {isAr ? 'TANGO LIVE · نظام الثابت المعتمد' : 'TANGO LIVE · FIXED REWARD PROGRAM'}
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
                {isAr ? 'نظام المكافأة الشهرية الثابتة في تانجو لايف.' : 'Tango Live Monthly Fixed Bonus Tiers.'}
              </h2>
              <p className="text-sm sm:text-base text-[#86868b]">
                {isAr
                  ? 'عقد لمدة شهر واحد وقابل للتمديد حتى 3 أشهر — تصرف المكافأة الإضافية مع النسبة الشهرية في نهاية كل شهر.'
                  : '1-month contract renewable up to 3 months — fixed rewards are paid alongside your monthly percentage at month end.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTangoPosterOpen(true)}
              className="self-start md:self-auto px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-xs sm:text-sm font-semibold text-[#f5f5f7] flex items-center gap-2 transition cursor-pointer shrink-0"
            >
              <Eye className="w-4 h-4 text-[#d4af37]" />
              <span>{isAr ? 'عرض البوستر الرسمي للنظام' : 'View Official System Poster'}</span>
            </button>
          </div>

          {/* 3 Clean Apple-Pro Spec Tier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TANGO_TIERS.map((tier) => (
              <div
                key={tier.num}
                className={`rounded-[26px] p-6 sm:p-7 flex flex-col justify-between space-y-6 border ${
                  tier.featured
                    ? 'bg-gradient-to-b from-[#16130c] to-[#0b0b0e] border-[#d4af37]/45 shadow-[inset_0_1px_0_rgba(212,175,55,0.25)]'
                    : 'bg-[#0b0b0f] border-white/[0.09]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#d2d2d7]">
                      {isAr ? tier.levelAr : tier.levelEn}
                    </span>
                    <span className="text-xs font-mono text-[#d4af37]">LEVEL {tier.num}</span>
                  </div>

                  <div className="pt-1 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#f5f5f7]">
                        {tier.reward}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#e5c158]">
                        {isAr ? 'دولار مكافأة ثابتة + النسبة' : 'USD Fixed + % Share'}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#a1a1a6]">
                    <li className="flex items-center gap-2 text-[#f5f5f7]">
                      <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <span>{isAr ? tier.hoursAr : tier.hoursEn}</span>
                    </li>
                    <li className="flex items-center gap-2 text-[#f5f5f7]">
                      <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <span>{isAr ? tier.daysAr : tier.daysEn}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white/50 shrink-0" />
                      <span>
                        {isAr
                          ? 'ممنوع الكتم وإغلاق الكاميرا أثناء البث'
                          : 'No muting or turning camera off'}
                      </span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('tango')}
                  className={`w-full py-2.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    tier.featured
                      ? 'bg-[#d4af37] hover:bg-[#e5c158] text-black'
                      : 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/[0.1]'
                  }`}
                >
                  {isAr ? 'التقديم على هذا المستوى' : 'Apply for This Tier'}
                </button>
              </div>
            ))}
          </div>

          {/* Concise 4-Rule Legal/Policy Strip */}
          <div className="rounded-2xl bg-[#0b0b0f] border border-white/[0.08] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#a1a1a6]">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <span>{isAr ? 'الحد الأدنى للبث: 20 يوم نشط خلال الشهر.' : 'Minimum 20 active broadcast days/month.'}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <span>{isAr ? 'يُمنع الكتم أو إغلاق الكاميرا طوال البث.' : 'Strictly no muting or closing camera.'}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Award className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <span>{isAr ? 'النسبة الشهرية تصرف دائماً نهاية كل شهر.' : 'Monthly revenue share paid at month end.'}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <span>{isAr ? 'عند عدم إكمال الساعات لا تصرف المكافأة الإضافية.' : 'Extra fixed bonus requires full target hours.'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. APPLE BENTO GRID: WHY LEGENDS AGENCY + 3 STEPS TO JOIN
         ===================================================================== */}
      <section id="benefits" className="py-16 sm:py-24 bg-[#060608] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'EXECUTIVE STANDARDS · معايير الأساطير' : 'WHY LEGENDS AGENCY'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'لماذا يختار صناع المحتوى وكالة الأساطير؟' : 'Built for Serious Live Creators.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b]">
              {isAr
                ? 'نوفّر لك بيئة عمل منظمة، واضحة، وآمنة تركّز بالكامل على تطوير محتواك ونجاحك.'
                : 'A transparent, structured management partner focused entirely on scaling your broadcast career.'}
            </p>
          </div>

          {/* 4-Card Clean Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                Icon: ShieldCheck,
                titleAr: 'توثيق رسمي ومعتمد',
                titleEn: 'Official Verification',
                descAr: 'ربط حسابك مباشرة بكود الوكالة الرسمي وتفعيل شارة المذيع المعتمد مجاناً.',
                descEn: 'Direct linking to our official agency code with verified broadcaster status.',
              },
              {
                Icon: TrendingUp,
                titleAr: 'تأهيل وتصدر البث',
                titleEn: 'Audience & Explore Growth',
                descAr: 'تدريب عملي على الإضاءة والصوت وإدارة الحوار لجذب المتابعين والداعمين.',
                descEn: 'Practical coaching on lighting, audio, and engagement to grow your room.',
              },
              {
                Icon: Headphones,
                titleAr: 'حماية ودعم فني 24/7',
                titleEn: '24/7 Account Protection',
                descAr: 'فريق إداري جاهز لحل المشكلات التقنية وحماية حسابك من البلاغات الكيدية.',
                descEn: 'Dedicated supervisors resolving technical issues and protecting your profile.',
              },
              {
                Icon: Award,
                titleAr: 'شفافية كاملة في المستحقات',
                titleEn: 'Transparent Rewards',
                descAr: 'التزام دقيق بصرف النسب والمكافآت الشهرية وفق اللوائح المعتمدة لكل منصة.',
                descEn: 'Reliable, transparent monthly payouts aligned with official platform tiers.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-[#0d0d11] border border-white/[0.08] p-6 space-y-3.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#d4af37]/12 border border-[#d4af37]/25 flex items-center justify-center text-[#e5c158]">
                  <item.Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#f5f5f7]">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#86868b] leading-relaxed">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Step Clean Horizontal Journey */}
          <div className="rounded-[28px] bg-[#0d0d11] border border-white/[0.09] p-6 sm:p-8">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#d4af37] mb-5">
              {isAr ? 'خطوات الانضمام في 3 دقائق' : '3 SIMPLE STEPS TO JOIN'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  titleAr: 'اختر منصتك المتاحة',
                  titleEn: 'Select Your Platform',
                  descAr: 'اختر تانجو لايف للبث المرئي أو زينا لايف للغرف الصوتية (أو سجّل اهتمامك لبيجو قريباً).',
                  descEn: 'Pick Tango Live for video, Xena Live for voice rooms, or join the Bigo waitlist.',
                },
                {
                  step: '02',
                  titleAr: 'أرسل استمارة الانضمام',
                  titleEn: 'Submit Quick Form',
                  descAr: 'أدخل بياناتك الأساسية في الاستمارة بالأسفل ليتم توجيهها مباشرة لإدارة الوكالة.',
                  descEn: 'Fill in your basic details below to connect directly with our onboarding desk.',
                },
                {
                  step: '03',
                  titleAr: 'التوثيق وبدء البث',
                  titleEn: 'Verify & Go Live',
                  descAr: 'يتواصل معك مشرف مختص فوراً لربط حسابك رسمياً وتأهيلك لبدء البث باحترافية.',
                  descEn: 'A dedicated supervisor activates your official host code so you can go live.',
                },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-4">
                  <span className="text-2xl font-mono font-bold text-[#d4af37]/80 leading-none pt-0.5">
                    {s.step}
                  </span>
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-bold text-[#f5f5f7]">
                      {isAr ? s.titleAr : s.titleEn}
                    </h4>
                    <p className="text-xs text-[#86868b] leading-relaxed">
                      {isAr ? s.descAr : s.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CURATED LIGHTWEIGHT SHOWREEL GALLERY (ZERO AUTO-IFRAME BLOAT)
         ===================================================================== */}
      <section id="showreel" className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'STUDIO HIGHLIGHTS · لمحات من الأساطير' : 'AGENCY SHOWREEL'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'أجواء النجاح داخل وكالة الأساطير.' : 'Inside the Legends Ecosystem.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b]">
              {isAr
                ? 'اضغط على أي مقطع لمشاهدته بجودة كاملة.'
                : 'Tap any highlight reel to watch in high definition.'}
            </p>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar">
            {SHOWREEL_VIDEOS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="group relative min-w-[235px] sm:min-w-0 snap-start aspect-[9/13] rounded-[24px] overflow-hidden bg-[#0d0d11] border border-white/[0.1] text-start flex flex-col justify-between p-4 cursor-pointer transition hover:border-[#d4af37]/50"
              >
                <img
                  src={vid.poster}
                  alt={isAr ? vid.titleAr : vid.titleEn}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/35" />

                <div className="relative z-10 flex items-center justify-between w-full">
                  <span className="px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-[10.5px] font-semibold text-[#e5c158]">
                    {isAr ? vid.tagAr : vid.tagEn}
                  </span>
                </div>

                <div className="relative z-10 my-auto self-center w-12 h-12 rounded-full bg-white/90 group-hover:bg-white text-black flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-5 h-5 fill-black ml-0.5" />
                </div>

                <div className="relative z-10 space-y-1">
                  <h3 className="text-sm font-bold text-white">
                    {isAr ? vid.titleAr : vid.titleEn}
                  </h3>
                  <p className="text-[11px] text-white/70 line-clamp-2">
                    {isAr ? vid.descAr : vid.descEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. VIP CONCIERGE APPLICATION FORM & OFFICIAL CHANNELS
         ===================================================================== */}
      <section id="apply" className="py-16 sm:py-24 bg-[#060608]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* APPLICATION FORM (7 COLS) */}
            <div className="lg:col-span-7 rounded-[30px] bg-[#0d0d11] border border-white/[0.1] p-6 sm:p-9 space-y-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                  {isAr ? 'OFFICIAL ONBOARDING · استمارة الانضمام' : 'DIRECT APPLICATION'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f7]">
                  {isAr ? 'قدّم طلب انضمامك لوكالة الأساطير' : 'Apply to Join Legends Agency'}
                </h2>
                <p className="text-xs sm:text-sm text-[#86868b]">
                  {isAr
                    ? 'الانضمام مجاني بالكامل ومتاح للبالغين (+18). اختر المنصة وأرسل بياناتك ليتواصل معك فريق الإدارة مباشرة.'
                    : '100% free onboarding for adults (18+). Select your platform and connect immediately with our management desk.'}
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                {/* Clean 3-Platform Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#d2d2d7]">
                    {isAr ? 'اختر المنصة المطلوبة *' : 'Select Platform *'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        id: 'tango' as PlatformId,
                        name: 'Tango Live',
                        subAr: 'متاح الآن · بث مرئي',
                        subEn: 'Active · Video',
                        Icon: BrandIcons.Tango,
                        soon: false,
                      },
                      {
                        id: 'xena' as PlatformId,
                        name: 'Xena Live',
                        subAr: 'متاح الآن · غرف صوتية',
                        subEn: 'Active · Voice',
                        Icon: BrandIcons.Xena,
                        soon: false,
                      },
                      {
                        id: 'bigo' as PlatformId,
                        name: 'Bigo Live',
                        subAr: 'قريباً · تسجيل اهتمام',
                        subEn: 'Coming Soon · Waitlist',
                        Icon: BrandIcons.Bigo,
                        soon: true,
                      },
                    ].map((opt) => {
                      const active = selectedPlatform === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedPlatform(opt.id)}
                          className={`p-3 rounded-2xl border text-start flex items-center gap-2.5 transition cursor-pointer ${
                            active
                              ? opt.soon
                                ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                                : 'bg-white text-black border-white'
                              : 'bg-black/60 border-white/[0.1] text-[#d2d2d7] hover:border-white/25'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 border border-black/15">
                            <opt.Icon className="w-full h-full" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">{opt.name}</div>
                            <div
                              className={`text-[10px] truncate ${
                                active
                                  ? opt.soon
                                    ? 'text-[#f5d08a]'
                                    : 'text-black/70 font-medium'
                                  : opt.soon
                                  ? 'text-[#e5c158]'
                                  : 'text-[#86868b]'
                              }`}
                            >
                              {isAr ? opt.subAr : opt.subEn}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedPlatform === 'bigo' && (
                    <div className="p-3 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 text-[11.5px] text-[#f5d08a]">
                      {isAr
                        ? 'ملاحظة: وكالتنا في بيجو لايف ستنطلق قريباً (لم تبدأ بعد). إرسالك للطلب يسجّل اسمك في قائمة الأولوية لإبلاغك فور الافتتاح.'
                        : 'Note: Our Bigo Live agency has not launched yet. Submitting places you on our priority notification list.'}
                    </div>
                  )}
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'الاسم أو اللقب الفني *' : 'Full Name / Stage Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={isAr ? 'مثال: سارة أحمد' : 'e.g. Sara Ahmed'}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'الدولة *' : 'Country *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder={isAr ? 'السعودية، مصر، سوريا، الإمارات...' : 'Country'}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'رقم الواتساب للتواصل *' : 'WhatsApp Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 / +20 ..."
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'العمر (+18 فقط) *' : 'Age (18+ Only) *'}
                    </label>
                    <input
                      type="number"
                      min={18}
                      max={70}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="22"
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'الخبرة في البث المباشر' : 'Streaming Experience'}
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/[0.12] focus:border-[#d4af37] text-sm text-white focus:outline-none transition"
                    >
                      <option value="مبتدئ (أرغب بالتدريب والتأهيل)">
                        {isAr ? 'مبتدئ (أرغب بالتدريب والتأهيل)' : 'Beginner (Need Coaching)'}
                      </option>
                      <option value="لدي خبرة سابقة في البث المباشر">
                        {isAr ? 'لدي خبرة سابقة في البث' : 'Experienced Broadcaster'}
                      </option>
                      <option value="مذيع محترف وأبحث عن وكالة رسمية">
                        {isAr ? 'مذيع محترف' : 'Pro Broadcaster'}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'آيدي الحساب إن وجد (اختياري)' : 'App ID if available (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={accountId}
                      onChange={(e) => setAccountId(e.target.value)}
                      placeholder={isAr ? 'اختياري' : 'Optional'}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
                >
                  <BrandIcons.WhatsApp className="w-4 h-4" />
                  <span>
                    {selectedPlatform === 'bigo'
                      ? isAr
                        ? 'إرسال طلب تسجيل الاهتمام المسبق (بيجو قريباً)'
                        : 'Submit Bigo Early Waitlist Request'
                      : isAr
                      ? 'إرسال طلب الانضمام عبر واتساب الإدارة'
                      : 'Send Official Application via WhatsApp'}
                  </span>
                </button>
              </form>
            </div>

            {/* VIP CONCIERGE & SOCIAL CHANNELS (5 COLS) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Direct WhatsApp Executive Card */}
              <div className="rounded-[28px] bg-[#0d0d11] border border-white/[0.1] p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/35 flex items-center justify-center">
                    <BrandIcons.WhatsApp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#f5f5f7]">
                      {isAr ? 'مكتب الإدارة المباشر (24/7)' : 'Direct VIP Management Desk'}
                    </h3>
                    <p className="text-xs text-[#86868b]">
                      {isAr ? 'تواصل فوري للاستفسارات السريعة والتوثيق' : 'Instant answers & verification assistance'}
                    </p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/201069560025?text=${encodeURIComponent(
                    'السلام عليكم، أرغب في الاستفسار عن الانضمام لوكالة الأساطير (Legends Agency)'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#22c35e] text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition"
                >
                  <BrandIcons.WhatsApp className="w-4 h-4" />
                  <span>{isAr ? 'تحدث مع الإدارة عبر واتساب' : 'Chat on WhatsApp Now'}</span>
                </a>
              </div>

              {/* Official QR & Social Links Card */}
              <div className="rounded-[28px] bg-[#0d0d11] border border-white/[0.1] p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#f5f5f7]">
                      {isAr ? 'القنوات الرسمية للوكالة' : 'Official Agency Channels'}
                    </h3>
                    <p className="text-xs text-[#86868b]">
                      {isAr ? 'تابع أخبار وفعاليات نجوم الأساطير' : 'Follow Legends official social accounts'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-[#e5c158] flex items-center gap-1.5 transition cursor-pointer shrink-0"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>QR</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 gap-2.5">
                  {SOCIAL_CHANNELS.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-2xl bg-black/60 hover:bg-white/[0.08] border border-white/[0.08] flex flex-col items-center justify-center gap-1.5 text-center transition"
                    >
                      <div className="w-7 h-7 rounded-lg overflow-hidden flex items-center justify-center">
                        <ch.Icon className="w-full h-full" />
                      </div>
                      <span className="text-[10px] text-[#a1a1a6] truncate w-full">
                        {isAr ? ch.nameAr : ch.nameEn}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. MINIMALIST APPLE EXECUTIVE FOOTER
         ===================================================================== */}
      <footer className="py-8 bg-[#000000] border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868b]">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/legends_official_3d.webp"
              alt="Legends"
              loading="lazy"
              className="w-6 h-6 object-contain"
            />
            <span>
              {isAr
                ? '© وكالة الأساطير (Legends Agency) — صناعة نجوم البث المباشر.'
                : '© Legends Agency — Official Live Creator Management.'}
            </span>
          </div>
          <div>
            {isAr
              ? 'جميع الخدمات مجانية 100% · مخصص للبالغين (+18 فقط)'
              : '100% Free Onboarding · Strictly Adults 18+ Only'}
          </div>
        </div>
      </footer>

      {/* =====================================================================
          FLOATING WHATSAPP + LAZY-LOADED AI ASSISTANT
         ===================================================================== */}
      <a
        href={`https://wa.me/201069560025?text=${encodeURIComponent(
          'السلام عليكم، أرغب في الاستفسار والانضمام لوكالة الأساطير (Legends Agency)'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
        className="fixed right-4 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#111f17] hover:bg-[#183022] border border-[#25D366]/50 shadow-[0_8px_24px_rgba(0,0,0,0.75)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      >
        <BrandIcons.WhatsApp className="w-6 h-6" />
      </a>

      {mountAIWidget && (
        <Suspense fallback={null}>
          <LazyAIChat lang={lang} />
        </Suspense>
      )}

      {/* =====================================================================
          LIGHTWEIGHT MODALS (MOUNTED ONLY ON USER ACTION)
         ===================================================================== */}
      {/* 1. TANGO OFFICIAL POSTER MODAL */}
      {tangoPosterOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setTangoPosterOpen(false)}
        >
          <div
            className="relative max-w-md w-full rounded-3xl bg-[#0d0d11] border border-white/15 p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setTangoPosterOpen(false)}
              className="absolute top-5 left-5 z-10 w-9 h-9 rounded-full bg-black/80 hover:bg-white hover:text-black border border-white/20 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src="/assets/tango_salary_system.jpg"
              alt="نظام الثابت وكالة الأساطير - تانجو لايف"
              className="w-full h-auto max-h-[78vh] object-contain rounded-2xl bg-black"
            />
            <div className="mt-3 flex items-center justify-between px-1 text-xs">
              <span className="font-bold text-[#e5c158]">
                {isAr ? 'البوستر المعتمد — تانجو لايف' : 'Official Tango Live System Poster'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setTangoPosterOpen(false);
                  choosePlatformAndApply('tango');
                }}
                className="px-4 py-1.5 rounded-full bg-[#f5f5f7] text-black font-bold cursor-pointer"
              >
                {isAr ? 'قدّم الآن' : 'Apply Now'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. XENA LIVE DETAILS SHEET MODAL */}
      {xenaDetailsOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setXenaDetailsOpen(false)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl bg-[#0d0d11] border border-white/15 p-6 sm:p-7 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/15">
                  <BrandIcons.Xena className="w-full h-full" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {isAr ? 'شروط ومستويات زينا لايف' : 'Xena Live Onboarding & Tiers'}
                  </h3>
                  <p className="text-xs text-[#86868b]">
                    {isAr ? 'الغرف الصوتية الرسمية · وكالة الأساطير' : 'Official Voice Rooms'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setXenaDetailsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  tAr: 'المستوى التأسيسي (40 ساعة / 18 يوم)',
                  dAr: 'تفعيل شارة المذيع الرسمي + متابعة وتوجيه أسبوعي.',
                  tEn: 'Starter Tier (40 hrs / 18 days)',
                  dEn: 'Official host badge activation + weekly coaching.',
                },
                {
                  tAr: 'المستوى الاحترافي (55 ساعة / 20 يوم)',
                  dAr: 'إدارة غرفة صوتية احترافية + جدولة جولات PK رسمية.',
                  tEn: 'Pro Host Tier (55 hrs / 20 days)',
                  dEn: 'Voice room growth management + scheduled PK battles.',
                },
                {
                  tAr: 'نخبة الأساطير VIP (70 ساعة / 22 يوم)',
                  dAr: 'أولوية الترويج والتصدر في الفعاليات + رعاية VIP كاملة.',
                  tEn: 'VIP Star Tier (70 hrs / 22 days)',
                  dEn: 'Priority promotion in official events + full VIP support.',
                },
              ].map((tier, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.08]">
                  <div className="text-xs sm:text-sm font-bold text-[#e5c158]">
                    {isAr ? tier.tAr : tier.tEn}
                  </div>
                  <div className="text-xs text-[#a1a1a6] mt-0.5">
                    {isAr ? tier.dAr : tier.dEn}
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-2 text-xs text-[#d2d2d7] border-t border-white/[0.08] pt-4">
              <li>• {isAr ? 'العمر 18 سنة فأكثر مع الالتزام بسياسات البث الآمن.' : 'Age 18+ with compliance to community guidelines.'}</li>
              <li>• {isAr ? 'حساب غير مربوط بوكالة أخرى (أو فتح حساب جديد معنا).' : 'Unbound account or fresh registration with our code.'}</li>
            </ul>

            <button
              type="button"
              onClick={() => {
                setXenaDetailsOpen(false);
                choosePlatformAndApply('xena');
              }}
              className="w-full py-3 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold cursor-pointer"
            >
              {isAr ? 'قدّم الآن في زينا لايف' : 'Apply Now for Xena Live'}
            </button>
          </div>
        </div>
      )}

      {/* 3. OFFICIAL QR MODAL */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="relative max-w-sm w-full rounded-3xl bg-[#0d0d11] border border-white/15 p-5 text-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-sm font-bold text-white pt-1">
              {isAr ? 'رمز QR الرسمي — وكالة الأساطير' : 'Official Legends Agency QR'}
            </div>
            <img
              src="/assets/legends_qr_official.webp"
              alt="Legends QR"
              className="w-full h-auto rounded-2xl border border-white/10"
            />
          </div>
        </div>
      )}

      {/* 4. YOUTUBE VIDEO MODAL (ON-DEMAND ONLY) */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl bg-[#0d0d11] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-xs font-bold text-white">
                {isAr ? activeVideo.titleAr : activeVideo.titleEn}
              </span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[9/16] w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&playsinline=1&rel=0`}
                title={activeVideo.titleEn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MonoformSite;
