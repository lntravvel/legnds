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
  Bell,
  ChevronDown,
  Layers,
  Radio,
  Video,
  Download,
  Users,
} from 'lucide-react';
import { BrandIcons } from '../components/BrandIcons';

// Lazy-load AI Assistant for instant mobile loading
const LazyAIChat = lazy(() =>
  import('../components/AIChat').then((mod) => ({ default: mod.AIChat }))
);

const OFFICIAL_TANGO_DOMAIN_URL = 'https://legendsagency.app/';

export type PlatformId = 'tango' | 'xena' | 'bigo';

interface YoutubeShowreelItem {
  id: string;
  code: string;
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
    code: '01',
    tagAr: 'العرض الرسمي',
    tagEn: 'Showreel',
    titleAr: 'منظومة الأساطير',
    titleEn: 'Legends Studio',
    descAr: 'إدارة وتأهيل صناع المحتوى باحترافية',
    descEn: 'Executive creator management',
    poster: '/assets/streamers/legends_host_1.webp',
  },
  {
    id: 'mby0aMdDG2w',
    code: '02',
    tagAr: 'توثيق VIP',
    tagEn: 'Verification',
    titleAr: 'نجوم البث المباشر',
    titleEn: 'Verified Stars',
    descAr: 'تفعيل الحسابات الرسمية وخطط النمو',
    descEn: 'Official account activation',
    poster: '/assets/streamers/legends_host_7.webp',
  },
  {
    id: 'aUA1wO2q_Xk',
    code: '03',
    tagAr: 'تحديات PK',
    tagEn: 'PK Battles',
    titleAr: 'بطولات وتصدر',
    titleEn: 'Official PKs',
    descAr: 'تنسيق الجولات الرسمية لرفع التفاعل',
    descEn: 'Coordinated daily battles',
    poster: '/assets/streamers/legends_host_6.webp',
  },
  {
    id: 'Fykwnnekw-U',
    code: '04',
    tagAr: 'قصص النجاح',
    tagEn: 'Success',
    titleAr: 'احتراف اللايف',
    titleEn: 'Live Mastery',
    descAr: 'تحقيق التميز بإشراف فريق الإدارة',
    descEn: 'Backed by 24/7 VIP support',
    poster: '/assets/streamers/legends_host_8.webp',
  },
];

const AGENCY_FAQS = [
  {
    qAr: 'من يستطيع الانضمام لوكالة الأساطير؟',
    qEn: 'Who can join Legends Agency?',
    aAr: 'أي مذيع أو صانع محتوى جاد (+18) على تانجو لايف أو زينا لايف — من المبدعين الصاعدين وحتى المحترفين من جميع الدول، مع التركيز على الاستمرارية وجودة البث.',
    aEn: 'Any serious adult (18+) broadcaster on Tango Live or Xena Live — from rising creators to experienced streamers worldwide.',
  },
  {
    qAr: 'هل هناك أي تكلفة أو رسوم للانضمام؟',
    qEn: 'Is there any cost to join?',
    aAr: 'لا، صفر رسوم. الانضمام للوكالة وتوثيق الحساب والتدريب مجاني تماماً 100%. نحن ننجح معاً؛ عندما ينمو بثك تنمو الوكالة.',
    aEn: 'Zero. Joining Legends Agency, verification, and mentorship are completely free.',
  },
  {
    qAr: 'كيف يتم صرف المستحقات والمكافآت الشهرية؟',
    qEn: 'How do monthly payouts and bonuses work?',
    aAr: 'تُصرف حصتك الأساسية عبر المنصة وفق جدولها الرسمي، وتُضاف المكافآت الشهرية المعتمدة للملتزمين في موعدها كل شهر. تُعرض كافة القيم والتفاصيل المالية حصرياً عبر إدارة الوكالة.',
    aEn: 'Platform shares settle on schedule, plus monthly agency bonuses for active creators. Exact financial details are shared privately by Management.',
  },
  {
    qAr: 'ما نوع الدعم الذي أحصل عليه بعد الانضمام؟',
    qEn: 'What kind of support do I get?',
    aAr: 'دعم بشري فوري 24/7، إرشاد وتدريب شخصي من أنجح المبدعين، حماية مباشرة للحساب بالتنسيق مع إدارات المنصات، ومجتمع عالمي من المذيعين.',
    aEn: '24/7 human support, direct mentorship from top broadcasters, account protection, and a global creator community.',
  },
  {
    qAr: 'ما مدة الاتفاق مع الوكالة؟',
    qEn: 'How long is the agreement?',
    aAr: 'مرن وواضح بدون قيود قاسية؛ نحن نحتفظ بالمبدعين لأنهم يلمسون الدعم الحقيقي ويرغبون بالبقاء، وليس لأنهم مجبرون.',
    aEn: 'Flexible with no harsh lock-ins — creators stay with Legends because they want to, not because they have to.',
  },
];

// Discreet Activity & Privilege Tiers (Zero public money figures — disclosed strictly via Management)
const FIXED_PRIVILEGE_TIERS = [
  {
    id: 0,
    code: 'TIER · 01',
    stars: 1,
    titleAr: 'المستوى الأول — الانطلاق',
    titleEn: 'Level 01 — Launch',
    badgeAr: 'شريحة البداية',
    badgeEn: 'Foundation',
    hoursAr: '90 ساعة بث شهرياً',
    hoursEn: '90 Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Days',
    progressPct: 45,
    tierTypeAr: 'مكافأة ثابتة للمستوى الأول + النسبة الشهرية',
    tierTypeEn: 'Tier 1 Fixed Monthly Bonus + Revenue Share',
  },
  {
    id: 1,
    code: 'TIER · 02',
    stars: 2,
    titleAr: 'المستوى الثاني — الاحتراف',
    titleEn: 'Level 02 — Advanced',
    badgeAr: 'شريحة الاحتراف',
    badgeEn: 'Professional',
    hoursAr: '150 ساعة بث شهرياً',
    hoursEn: '150 Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Days',
    progressPct: 75,
    tierTypeAr: 'مكافأة ثابتة مضاعفة للمستوى الثاني + النسبة الشهرية',
    tierTypeEn: 'Tier 2 Elevated Fixed Bonus + Revenue Share',
  },
  {
    id: 2,
    code: 'TIER · 03 VIP',
    stars: 3,
    titleAr: 'المستوى الثالث — نخبة VIP',
    titleEn: 'Level 03 — VIP Elite',
    badgeAr: 'أعلى امتيازات',
    badgeEn: 'Top VIP Tier',
    hoursAr: '200 ساعة بث شهرياً',
    hoursEn: '200 Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Days',
    progressPct: 100,
    tierTypeAr: 'أعلى شريحة مكافأة ثابتة للنخبة + النسبة الشهرية + دعم VIP',
    tierTypeEn: 'Highest Elite Fixed Bonus + Revenue Share + VIP Priority',
  },
];

// ============================================================================
// NEXT-GEN COMPACT SPOTLIGHT CARD (ZERO REACT STATE RE-RENDERS)
// ============================================================================
const VipSpotlightCard = React.memo(function VipSpotlightCard({
  children,
  className = '',
  gold = false,
}: {
  children: React.ReactNode;
  className?: string;
  gold?: boolean;
}) {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`vip-card ${gold ? 'vip-card-gold' : ''} ${className}`}
    >
      <div
        className={`pointer-events-none absolute top-0 inset-x-6 h-[1px] ${
          gold
            ? 'bg-gradient-to-r from-transparent via-[#f5d08a]/60 to-transparent'
            : 'bg-gradient-to-r from-transparent via-white/25 to-transparent'
        }`}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
});

export function MonoformSite() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const isAr = lang === 'ar';

  // Redirect /tango directly to https://legendsagency.app/
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname.toLowerCase().startsWith('/tango')
    ) {
      window.location.replace(OFFICIAL_TANGO_DOMAIN_URL);
    }
  }, []);

  // Deferred desktop video & AI widget for instant mobile First Contentful Paint
  const [enableHeroVideo, setEnableHeroVideo] = useState(false);
  const [mountAIWidget, setMountAIWidget] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  // Discreet Fixed System & Rewards Vault State
  const [vaultOpen, setVaultOpen] = useState(false);
  const [selectedTierIdx, setSelectedTierIdx] = useState(2);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Lightweight On-Demand Modals
  const [xenaDetailsOpen, setXenaDetailsOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<YoutubeShowreelItem | null>(null);

  // Compact Tactile Application Form State
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('tango');
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [experienceIdx, setExperienceIdx] = useState(0);
  const [accountId, setAccountId] = useState('');

  const experienceOptions = [
    {
      ar: 'مبتدئ',
      en: 'Beginner',
      val: 'مبتدئ (أرغب بالتدريب والتأهيل)',
    },
    {
      ar: 'خبرة متوسطة',
      en: 'Intermediate',
      val: 'لدي خبرة سابقة في البث المباشر',
    },
    {
      ar: 'مذيع محترف',
      en: 'Pro Streamer',
      val: 'مذيع محترف وأبحث عن وكالة رسمية',
    },
  ];

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
  }, [isAr]);

  useEffect(() => {
    const items = document.querySelectorAll('.reveal-item');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;

    const videoTimer = window.setTimeout(() => {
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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openRewardsVault = () => {
    setVaultOpen(true);
    window.setTimeout(() => {
      scrollToSection('vip-vault');
    }, 60);
  };

  const choosePlatformAndApply = (platform: PlatformId) => {
    setSelectedPlatform(platform);
    scrollToSection('apply');
  };

  const inquireManagementAboutTier = (tierTitle: string) => {
    const msg = `السلام عليكم، أرغب في التواصل مع إدارة وكالة الأساطير للاستفسار الخاص عن تفاصيل ومستحقات (${tierTitle}) في نظام الثابت لتطبيق تانجو لايف.`;
    window.open(
      `https://wa.me/201069560025?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const platformLabel =
      selectedPlatform === 'tango'
        ? 'Tango Live — تانجو لايف (تقديم فوري)'
        : selectedPlatform === 'xena'
        ? 'Xena Live — زينا لايف (تقديم فوري للغرف الصوتية)'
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
      `🎙️ الخبرة: ${experienceOptions[experienceIdx]?.val || ''}`,
      accountId ? `🆔 آيدي الحساب / ملاحظات: ${accountId}` : '',
    ].filter(Boolean);

    const encoded = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/201069560025?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const activeTier = FIXED_PRIVILEGE_TIERS[selectedTierIdx] || FIXED_PRIVILEGE_TIERS[0];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen w-full bg-[#000000] text-[#f5f5f7] font-sans antialiased selection:bg-[#d4af37]/30 selection:text-white"
    >
      {/* =====================================================================
          1. COMPACT FLOATING NAVBAR WITH GLOWING TANGO SITE TAB
         ===================================================================== */}
      <header className="fixed top-2 sm:top-3.5 inset-x-0 z-50 px-2.5 sm:px-6 pointer-events-none">
        <div className="max-w-6xl mx-auto h-11 sm:h-14 px-2.5 sm:px-5 rounded-full bg-[#090a0f]/94 border border-white/[0.12] shadow-[0_12px_35px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-between gap-2 pointer-events-auto">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 sm:gap-2 cursor-pointer group text-start shrink-0"
          >
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/[0.05] border border-white/[0.12] p-0.5 sm:p-1 flex items-center justify-center shrink-0">
              <img
                src="/assets/legends_official_3d.webp"
                alt="Legends Agency"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight hidden sm:block">
              <div className="text-xs sm:text-sm font-bold tracking-tight text-[#f5f5f7] group-hover:text-white transition">
                {isAr ? 'وكالة الأساطير' : 'Legends'}
              </div>
              <div className="text-[8.5px] font-mono tracking-[0.18em] text-[#d4af37] uppercase">
                STAR MAKERS
              </div>
            </div>
          </button>

          {/* ALWAYS-VISIBLE GLOWING OFFICIAL TANGO DOMAIN TAB (legendsagency.app) */}
          <div className="flex items-center gap-3 lg:gap-5">
            <a
              href={OFFICIAL_TANGO_DOMAIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tango-glow-tab px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10.5px] sm:text-xs font-extrabold text-[#fff5db] flex items-center gap-1.5 transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer shrink-0"
            >
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-300 animate-ping shrink-0" />
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-md overflow-hidden shrink-0 border border-white/25">
                <BrandIcons.Tango className="w-full h-full" />
              </div>
              <span>{isAr ? 'تحميل تانجو والروابط' : 'Tango & Links'}</span>
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-amber-300" />
            </a>

            <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#a1a1a6]">
              <button
                type="button"
                onClick={() => scrollToSection('platforms')}
                className="hover:text-white transition cursor-pointer"
              >
                {isAr ? 'المنصات' : 'Platforms'}
              </button>
              <button
                type="button"
                onClick={openRewardsVault}
                className="hover:text-[#f5d08a] transition cursor-pointer flex items-center gap-1"
              >
                <Lock className="w-3 h-3 text-[#d4af37]" />
                <span>{isAr ? 'بوابة الامتيازات' : 'Privileges'}</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('benefits')}
                className="hover:text-white transition cursor-pointer"
              >
                {isAr ? 'مزايا الوكالة' : 'Standards'}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="hover:text-white transition cursor-pointer"
              >
                {isAr ? 'الأسئلة' : 'FAQ'}
              </button>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[10.5px] sm:text-[11px] font-medium text-[#d2d2d7] flex items-center gap-1 transition cursor-pointer"
              aria-label="Switch Language"
            >
              <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#d4af37]" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="vip-btn-shimmer hidden sm:inline-flex px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold tracking-tight transition cursor-pointer"
            >
              {isAr ? 'انضم الآن' : 'Join Now'}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. COMPACT PROPORTIONAL HERO SECTION (MOBILE-OPTIMIZED)
         ===================================================================== */}
          <section
            ref={heroSectionRef}
            className="relative pt-17 pb-8 sm:pt-28 sm:pb-16 sm:min-h-[82vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.07]"
          >
            <div className="pointer-events-none absolute inset-0 z-0">
              <img
                src="/assets/videos/drone_stage_poster.webp"
                alt=""
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover opacity-40"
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
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
              )}
              <div className="absolute inset-0 vip-arch-grid opacity-80" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 22%, rgba(212,175,55,0.14) 0%, rgba(56,189,248,0.04) 38%, transparent 62%), linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 46%, #000000 100%)',
                }}
              />
            </div>

            <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 hidden sm:flex justify-end">
              <button
                type="button"
                onClick={toggleHeroSound}
                className="px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.12] text-[11px] font-medium text-[#d2d2d7] flex items-center gap-1.5 transition cursor-pointer"
              >
                {heroMuted || !enableHeroVideo ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{isAr ? 'صوت العرض' : 'Audio'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{isAr ? 'كتم' : 'Mute'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Compact Editorial Hero Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 my-auto py-5 sm:py-10 text-center space-y-3.5 sm:space-y-6">
              <div className="relative inline-flex items-center justify-center">
                <div className="pointer-events-none absolute -inset-3 rounded-full bg-[#d4af37]/15 blur-xl" />
                <img
                  src="/assets/legends_official_3d.webp"
                  alt="شعار وكالة الأساطير"
                  className="relative w-14 h-14 sm:w-24 sm:h-24 object-contain drop-shadow-[0_10px_28px_rgba(212,175,55,0.4)]"
                />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full bg-white/[0.05] border border-white/[0.12] text-[10px] sm:text-xs font-medium text-[#f5d08a]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    {isAr
                      ? 'الوكيل الرسمي المعتمد لإدارة وتوثيق صناع المحتوى'
                      : 'Official Certified Creator Management Agency'}
                  </span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-6xl md:text-[66px] font-extrabold tracking-tight leading-[1.12] text-[#f5f5f7]">
                <span className="block">{isAr ? 'وكالة الأساطير.' : 'Legends Agency.'}</span>
                <span className="block mt-1 bg-gradient-to-r from-[#fff3d6] via-[#d4af37] to-[#f5f5f7] bg-clip-text text-transparent">
                  {isAr ? 'صناعة نجوم البث المباشر.' : 'Where Live Stars Are Made.'}
                </span>
              </h1>

              <p className="text-xs sm:text-lg text-[#a1a1a6] max-w-2xl mx-auto leading-relaxed">
                {isAr
                  ? 'توثيق رسمي فوري، تدريب متكامل، وحماية لحسابك 24/7 عبر Tango Live و Xena Live — وقريباً انطلاق وكالتنا في Bigo Live.'
                  : 'Instant verification, mentorship, and 24/7 account protection on Tango Live & Xena Live — with Bigo Live launching soon.'}
              </p>

              {/* Side-by-side Compact Buttons on Mobile */}
              <div className="pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('apply')}
                  className="vip-btn-shimmer px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-[0_10px_28px_rgba(255,255,255,0.16)]"
                >
                  <span>{isAr ? 'قدّم طلب انضمامك' : 'Apply Now'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                <a
                  href={OFFICIAL_TANGO_DOMAIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tango-glow-tab px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full text-[#fff5db] text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                  <span>{isAr ? 'تحميل تانجو والروابط' : 'Tango Download & Links'}</span>
                </a>
              </div>
            </div>

            {/* Compact Spec Bar */}
            <div className="relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-8 mt-3 sm:mt-0">
              <div className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.09] py-2.5 px-3 sm:p-5 grid grid-cols-3 gap-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div>
                  <div className="text-sm sm:text-2xl font-bold text-[#f5f5f7] tracking-tight">+12,000</div>
                  <div className="text-[9.5px] sm:text-xs text-[#86868b]">
                    {isAr ? 'صانع محتوى' : 'Creators'}
                  </div>
                </div>
                <div className="border-x border-white/[0.08] px-1">
                  <div className="text-sm sm:text-2xl font-bold text-[#f5d08a] tracking-tight">24/7</div>
                  <div className="text-[9.5px] sm:text-xs text-[#86868b]">
                    {isAr ? 'إدارة وحماية VIP' : 'VIP Support'}
                  </div>
                </div>
                <div>
                  <div className="text-sm sm:text-2xl font-bold text-[#f5f5f7] tracking-tight">
                    {isAr ? 'مجاناً 100%' : '100% Free'}
                  </div>
                  <div className="text-[9.5px] sm:text-xs text-[#86868b]">
                    {isAr ? 'توثيق بدون رسوم' : 'Zero Fees'}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              3. COMPACT NEXT-GEN PLATFORM CARDS + DISCREET VIP REWARDS VAULT
             ================================================================= */}
          <section id="platforms" className="relative py-10 sm:py-20 bg-[#050508] border-b border-white/[0.07]">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-12">
              <div className="reveal-item max-w-2xl space-y-1.5 sm:space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#d4af37]">
                  <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>{isAr ? 'PARTNER PLATFORMS · المنصات المعتمدة' : 'OFFICIAL PLATFORMS'}</span>
                </div>
                <h2 className="text-xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
                  {isAr ? 'اختر منصتك المفضلة للبث المباشر.' : 'Choose Your Broadcasting Stage.'}
                </h2>
                <p className="text-xs sm:text-base text-[#86868b] leading-relaxed">
                  {isAr
                    ? 'تفعيل فوري على تانجو لايف وزينا لايف، واستعداد لإطلاق وكالتنا في بيجو لايف قريباً.'
                    : 'Immediate onboarding on Tango Live and Xena Live, with Bigo Live launching soon.'}
                </p>
              </div>

              {/* 3 COMPACT PLATFORM CARDS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-6">
                {/* 01: TANGO LIVE */}
                <VipSpotlightCard className="reveal-item p-3.5 sm:p-6">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl p-[1px] bg-gradient-to-b from-white/30 to-white/5 shrink-0">
                          <div className="w-full h-full rounded-[11px] overflow-hidden bg-black p-0.5">
                            <BrandIcons.Tango className="w-full h-full rounded-lg" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-lg font-bold text-[#f5f5f7] leading-tight">
                            Tango Live
                          </h3>
                          <span className="text-[10.5px] sm:text-xs text-[#a1a1a6] flex items-center gap-1">
                            <Video className="w-3 h-3 text-[#d4af37]" />
                            <span>{isAr ? 'تانجو لايف · بث مرئي' : 'Global Video Stream'}</span>
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[10px] sm:text-[11px] font-semibold text-emerald-300 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{isAr ? 'متاح الآن' : 'Active'}</span>
                      </span>
                    </div>

                    {/* Sleek Compact Panoramic Strip on Mobile */}
                    <div className="group relative h-24 sm:h-auto sm:aspect-[16/9.5] rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-white/[0.09]">
                      <img
                        src="/assets/streamers/legends_host_7.webp"
                        alt="Tango Live"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top opacity-85 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-black/25 to-black/25" />
                      <div className="absolute top-2 inset-x-2.5 flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-black/70 border border-white/15 text-[9.5px] font-mono text-white/90 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                          LIVE · HD
                        </span>
                      </div>
                      <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-white">
                          {isAr ? '+10,000 صانع محتوى' : '10,000+ Creators'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/45 text-[#f5d08a] font-semibold text-[9.5px] flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" />
                          <span>{isAr ? 'نظام ثابت متاح' : 'Fixed System'}</span>
                        </span>
                      </div>
                    </div>

                    {/* Concise Benefits */}
                    <ul className="space-y-1.5 sm:space-y-2 text-[11.5px] sm:text-[13px] text-[#d2d2d7]">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#f5d08a] shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? 'تفعيل مذيع رسمي وتصدر Explore + حماية 24/7.'
                            : 'Official broadcaster activation, Explore boost & 24/7 support.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Lock className="w-3.5 h-3.5 text-[#e5c158] shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? 'نظام مكافآت ثابتة شهرية + النسبة (تُعرض عبر الإدارة).'
                            : 'Monthly fixed bonus + share (disclosed via Management).'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Compact Side-by-Side Buttons */}
                  <div className="pt-3.5 sm:pt-5 grid grid-cols-2 gap-2">
                    <a
                      href={OFFICIAL_TANGO_DOMAIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tango-glow-tab py-2 sm:py-2.5 px-2.5 rounded-xl text-[#fff5db] text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="truncate">{isAr ? 'التحميل والروابط' : 'Download'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => choosePlatformAndApply('tango')}
                      className="py-2 sm:py-2.5 px-2.5 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      <span className="truncate">{isAr ? 'تقديم سريع' : 'Quick Apply'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </VipSpotlightCard>

                {/* 02: XENA LIVE */}
                <VipSpotlightCard className="reveal-item p-3.5 sm:p-6">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl p-[1px] bg-gradient-to-b from-white/30 to-white/5 shrink-0">
                          <div className="w-full h-full rounded-[11px] overflow-hidden bg-black p-0.5">
                            <BrandIcons.Xena className="w-full h-full rounded-lg" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-lg font-bold text-[#f5f5f7] leading-tight">
                            Xena Live
                          </h3>
                          <span className="text-[10.5px] sm:text-xs text-[#a1a1a6] flex items-center gap-1">
                            <Radio className="w-3 h-3 text-sky-400" />
                            <span>{isAr ? 'زينا لايف · غرف صوتية' : 'Interactive Voice Rooms'}</span>
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[10px] sm:text-[11px] font-semibold text-emerald-300 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{isAr ? 'متاح الآن' : 'Active'}</span>
                      </span>
                    </div>

                    {/* Sleek Compact Panoramic Strip on Mobile */}
                    <div className="group relative h-24 sm:h-auto sm:aspect-[16/9.5] rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-white/[0.09]">
                      <img
                        src="/assets/streamers/legends_host_1.webp"
                        alt="Xena Live"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top opacity-85 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-black/25 to-black/25" />
                      <div className="absolute top-2 inset-x-2.5 flex items-center justify-between">
                        <div className="px-2 py-0.5 rounded bg-black/75 border border-white/15 flex items-center gap-1.5">
                          <div className="flex items-end gap-[2px] h-2.5">
                            <span className="w-[2px] h-full bg-sky-400 rounded-full animate-eq-bar" />
                            <span
                              className="w-[2px] h-full bg-[#d4af37] rounded-full animate-eq-bar"
                              style={{ animationDelay: '0.2s' }}
                            />
                            <span
                              className="w-[2px] h-full bg-sky-400 rounded-full animate-eq-bar"
                              style={{ animationDelay: '0.4s' }}
                            />
                          </div>
                          <span className="text-[9.5px] font-mono text-white/90">VOICE · PK</span>
                        </div>
                      </div>
                      <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-white">
                          {isAr ? '+2,000 مذيع ومذيعة' : '2,000+ Voice Hosts'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/20 text-white font-semibold text-[9.5px]">
                          {isAr ? 'بدون كاميرا' : 'Voice Only'}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-1.5 sm:space-y-2 text-[11.5px] sm:text-[13px] text-[#d2d2d7]">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? 'ربط وتوثيق فوري بكود الوكالة وبث صوتي بدون كاميرا.'
                            : 'Instant agency badge & audio broadcasting without camera.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? 'تنسيق تحديات PK ومسابقات مع نظام مستحقات عبر الإدارة.'
                            : 'Scheduled PK tournaments & rewards managed privately.'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-3.5 sm:pt-5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => choosePlatformAndApply('xena')}
                      className="py-2 sm:py-2.5 px-2.5 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      <span className="truncate">{isAr ? 'قدّم في زينا' : 'Apply Xena'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setXenaDetailsOpen(true)}
                      className="py-2 sm:py-2.5 px-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[11px] sm:text-xs font-semibold text-[#d2d2d7] transition cursor-pointer truncate"
                    >
                      {isAr ? 'شروط ومستويات زينا' : 'Xena Tiers'}
                    </button>
                  </div>
                </VipSpotlightCard>

                {/* 03: BIGO LIVE (COMING SOON) */}
                <VipSpotlightCard gold className="reveal-item p-3.5 sm:p-6">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl p-[1px] bg-gradient-to-b from-[#d4af37]/50 to-white/10 shrink-0">
                          <div className="w-full h-full rounded-[11px] overflow-hidden bg-black p-0.5">
                            <BrandIcons.Bigo className="w-full h-full rounded-lg opacity-90" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-lg font-bold text-[#f5f5f7] leading-tight">
                            Bigo Live
                          </h3>
                          <span className="text-[10.5px] sm:text-xs text-[#e5c158]">
                            {isAr ? 'بيجو لايف · قسم قيد الإطلاق' : 'Upcoming Division'}
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/45 text-[10px] sm:text-[11px] font-bold text-[#f5d08a] shrink-0">
                        <Clock className="w-3 h-3" />
                        <span>{isAr ? 'قريباً' : 'Coming Soon'}</span>
                      </span>
                    </div>

                    {/* Sleek Compact Coming Soon Chamber */}
                    <div className="relative h-24 sm:h-auto sm:aspect-[16/9.5] rounded-xl sm:rounded-2xl overflow-hidden bg-[#07070b] border border-[#d4af37]/25 flex items-center sm:flex-col justify-center gap-3 sm:gap-1.5 px-4 text-start sm:text-center">
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.16) 0%, transparent 72%)',
                        }}
                      />
                      <div className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-white/25 shrink-0">
                        <BrandIcons.Bigo className="w-full h-full" />
                      </div>
                      <div className="relative z-10">
                        <div className="text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#f5d08a] font-bold">
                          COMING SOON
                        </div>
                        <div className="text-xs font-bold text-white mt-0.5">
                          {isAr
                            ? 'قريباً افتتاح وكالتنا في بيجو لايف'
                            : 'Official Bigo Agency Launching Soon'}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-1.5 sm:space-y-2 text-[11.5px] sm:text-[13px] text-[#a1a1a6]">
                      <li className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? 'لم نبدأ التفعيل في بيجو بعد — المنظومة قيد التجهيز النهائي.'
                            : 'Not active yet — official host system in final setup.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Bell className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? 'سجّل اهتمامك المسبق لإشعارك فور الافتتاح الرسمي.'
                            : 'Join our waitlist to get notified on launch day.'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-3.5 sm:pt-5">
                    <button
                      type="button"
                      onClick={() => choosePlatformAndApply('bigo')}
                      className="w-full py-2 sm:py-2.5 px-3 rounded-xl bg-[#d4af37]/15 hover:bg-[#d4af37]/25 border border-[#d4af37]/45 text-[#f5d08a] text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>{isAr ? 'سجّل اهتمامك عند الافتتاح' : 'Join Priority Waitlist'}</span>
                    </button>
                  </div>
                </VipSpotlightCard>
              </div>

              {/* DISCREET COMPACT VIP PRIVILEGES & FIXED SYSTEM VAULT */}
              <div id="vip-vault" className="reveal-item">
                <VipSpotlightCard gold className="p-3.5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start sm:items-center gap-2.5 sm:gap-3.5">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#f5d08a] shrink-0">
                        <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <div className="text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#e5c158]">
                          {isAr ? 'PRIVATE VAULT · نظام الثابت والمكافآت' : 'PRIVATE CREATOR PRIVILEGES'}
                        </div>
                        <h3 className="text-sm sm:text-lg font-bold text-[#f5f5f7]">
                          {isAr
                            ? 'بوابة نظام الثابت والمكافآت الشهرية (تانجو لايف)'
                            : 'Official Fixed System & Monthly Reward Tiers'}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#a1a1a6] mt-0.5">
                          {isAr
                            ? 'استعرض ساعات الالتزام — تُعرض القيم المالية حصرياً عبر إدارة الوكالة.'
                            : 'Explore hour milestones — financial figures shared privately by Management.'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setVaultOpen(!vaultOpen)}
                      className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#d4af37]/35 text-[11px] sm:text-xs font-bold text-[#f5d08a] flex items-center gap-1.5 transition cursor-pointer shrink-0"
                    >
                      <span>
                        {vaultOpen
                          ? isAr
                            ? 'إخفاء المستويات'
                            : 'Hide Tiers'
                          : isAr
                          ? 'عرض مستويات وشروط النظام'
                          : 'Reveal Tiers'}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          vaultOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {vaultOpen && (
                    <div className="mt-4 pt-4 border-t border-white/[0.09] space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex p-1 rounded-xl bg-black/70 border border-white/[0.1] gap-1">
                          {FIXED_PRIVILEGE_TIERS.map((tItem, idx) => (
                            <button
                              key={tItem.id}
                              type="button"
                              onClick={() => setSelectedTierIdx(idx)}
                              className={`px-3 sm:px-4 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                                selectedTierIdx === idx
                                  ? 'bg-gradient-to-r from-[#f5e6c8] to-[#d4af37] text-black'
                                  : 'text-[#a1a1a6] hover:text-white'
                              }`}
                            >
                              {isAr ? `المستوى 0${idx + 1}` : `Level 0${idx + 1}`}
                            </button>
                          ))}
                        </div>

                        <span className="text-[10.5px] sm:text-xs text-[#a1a1a6] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>
                            {isAr
                              ? 'شهر واحد وقابل للتمديد لـ 3 أشهر'
                              : '1 Month (Renewable up to 3 Months)'}
                          </span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5">
                        <div className="lg:col-span-7 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-black/65 border border-white/[0.09] space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm sm:text-base font-bold text-white">
                              {isAr ? activeTier.titleAr : activeTier.titleEn}
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-semibold text-[#e5c158]">
                              {isAr ? activeTier.badgeAr : activeTier.badgeEn}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11px] sm:text-xs">
                              <span className="text-[#a1a1a6]">
                                {isAr ? 'الساعات المطلوبة' : 'Monthly Hours'}
                              </span>
                              <span className="font-bold text-white">
                                {isAr ? activeTier.hoursAr : activeTier.hoursEn}
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#fff0c2] transition-all duration-500"
                                style={{ width: `${activeTier.progressPct}%` }}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[11px] text-[#d2d2d7]">
                            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                              <span>{isAr ? activeTier.daysAr : activeTier.daysEn}</span>
                            </div>
                            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                              <span>{isAr ? 'بدون كتم أو إغلاق كاميرا' : 'No mute / cam off'}</span>
                            </div>
                          </div>
                        </div>

                        <div className="lg:col-span-5 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#17140d] to-[#09090d] border border-[#d4af37]/35 flex flex-col justify-between space-y-3">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[10px] font-bold text-[#f5d08a]">
                                <Lock className="w-2.5 h-2.5" />
                                <span>{isAr ? 'خاص بالإدارة' : 'Confidential'}</span>
                              </span>
                              <span className="text-xs text-[#d4af37]">
                                {'★'.repeat(activeTier.stars)}
                                {'☆'.repeat(3 - activeTier.stars)}
                              </span>
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-white">
                              {isAr ? activeTier.tierTypeAr : activeTier.tierTypeEn}
                            </div>
                            <p className="text-[11px] text-[#a1a1a6] leading-relaxed">
                              {isAr
                                ? 'يتم إطلاع المذيع على قيمة المكافأة وجدول الصرف مباشرة عبر إدارة الوكالة.'
                                : 'Exact payout figures are provided directly by Agency Management.'}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              inquireManagementAboutTier(
                                isAr ? activeTier.titleAr : activeTier.titleEn
                              )
                            }
                            className="w-full py-2 px-3 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <BrandIcons.WhatsApp className="w-3.5 h-3.5" />
                            <span>{isAr ? 'استعلم عن المكافأة من الإدارة' : 'Ask Management'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </VipSpotlightCard>
              </div>
            </div>
          </section>

          {/* =================================================================
              4. WHY LEGENDS — COMPACT 2-COLUMN MOBILE BENTO GRID (6 REASONS)
             ================================================================= */}
          <section id="benefits" className="py-10 sm:py-20 bg-[#000000] border-b border-white/[0.07]">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-10">
              <div className="reveal-item max-w-2xl space-y-1.5 sm:space-y-2">
                <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#d4af37]">
                  {isAr ? 'WHY LEGENDS · لماذا ليجندز' : 'WHY LEGENDS'}
                </div>
                <h2 className="text-xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
                  {isAr
                    ? 'صُممت للمبدعين الذين لم يعودوا يقبلون بالقليل.'
                    : 'Built for creators who are done settling.'}
                </h2>
              </div>

              {/* 2-Column Compact Grid on Mobile -> 3-Column on Desktop */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
                {[
                  {
                    num: '01',
                    Icon: TrendingUp,
                    titleAr: 'نسب وعوائد متميزة',
                    titleEn: 'Top-Tier Splits',
                    descAr: 'نسب مشاركة معتمدة ومكافآت تضاعف ثمار مجهودك عبر الإدارة.',
                    descEn: 'Top-tier revenue splits and goal-based rewards.',
                  },
                  {
                    num: '02',
                    Icon: Award,
                    titleAr: 'مكافآت شهرية منتظمة',
                    titleEn: 'Monthly Bonuses',
                    descAr: 'نظام مكافآت شهرية إضافية للمذيعين النشطين في موعدها كل شهر.',
                    descEn: 'Monthly agency bonuses on top of platform shares.',
                  },
                  {
                    num: '03',
                    Icon: Sparkles,
                    titleAr: 'إرشاد وتدريب شخصي',
                    titleEn: 'Direct Mentorship',
                    descAr: 'تعلّم مباشرة من أنجح المبدعين لتصدر البث وجذب الداعمين.',
                    descEn: 'Real coaching directly from top broadcasters.',
                  },
                  {
                    num: '04',
                    Icon: Headphones,
                    titleAr: 'دعم بشري 24/7',
                    titleEn: '24/7 Support',
                    descAr: 'مشرف حقيقي يرد عليك خلال دقائق في أي وقت وأي توقيت.',
                    descEn: 'A real human replies in minutes, any timezone.',
                  },
                  {
                    num: '05',
                    Icon: ShieldCheck,
                    titleAr: 'حماية الحساب المباشرة',
                    titleEn: 'Account Protection',
                    descAr: 'خط مباشر مع إدارات المنصات لمعالجة أي مشكلة بسرعة وأمان.',
                    descEn: 'Direct line to platform partners for fast fixes.',
                  },
                  {
                    num: '06',
                    Icon: Users,
                    titleAr: 'مجتمع عالمي للنجوم',
                    titleEn: 'Global Community',
                    descAr: 'عائلة تضم آلاف المذيعين عبر الشرق الأوسط والعالم.',
                    descEn: 'Thousands of creators growing together worldwide.',
                  },
                ].map((item) => (
                  <VipSpotlightCard key={item.num} className="reveal-item p-3 sm:p-6">
                    <div className="space-y-2 sm:space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#d4af37]/20 to-[#d4af37]/5 border border-[#d4af37]/30 flex items-center justify-center text-[#f5d08a]">
                          <item.Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-[10px] font-mono text-white/30">{item.num}</span>
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xs sm:text-base font-bold text-[#f5f5f7] leading-snug">
                          {isAr ? item.titleAr : item.titleEn}
                        </h3>
                        <p className="text-[10.5px] sm:text-[13px] text-[#86868b] leading-snug sm:leading-relaxed">
                          {isAr ? item.descAr : item.descEn}
                        </p>
                      </div>
                    </div>
                  </VipSpotlightCard>
                ))}
              </div>

              {/* Compact 3-Step Strip */}
              <VipSpotlightCard className="reveal-item p-3.5 sm:p-7">
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#d4af37] mb-3 sm:mb-5">
                  {isAr ? 'خطوات الانضمام السريعة (مجاناً 100%)' : '3 QUICK STEPS TO JOIN'}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-5">
                  {[
                    {
                      step: '01',
                      titleAr: 'اختر منصتك',
                      titleEn: 'Pick Platform',
                      descAr: 'تانجو لايف للمرئي أو زينا لايف للصوتي (أو قائمة انتظار بيجو).',
                      descEn: 'Tango for video, Xena for voice, or Bigo waitlist.',
                    },
                    {
                      step: '02',
                      titleAr: 'أرسل بياناتك',
                      titleEn: 'Submit Form',
                      descAr: 'عبّئ الاستمارة المختصرة بالأسفل في أقل من دقيقة.',
                      descEn: 'Complete the quick form below in under a minute.',
                    },
                    {
                      step: '03',
                      titleAr: 'التوثيق والانطلاق',
                      titleEn: 'Verify & Stream',
                      descAr: 'يتواصل معك المشرف فوراً لتفعيل الكود وشرح نظام المكافآت.',
                      descEn: 'Supervisor activates your host code & reward plan.',
                    },
                  ].map((s) => (
                    <div
                      key={s.step}
                      className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.025] border border-white/[0.07] flex items-center sm:items-start gap-2.5 sm:gap-3.5"
                    >
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[11px] sm:text-xs font-mono font-bold text-[#f5d08a] shrink-0">
                        {s.step}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-[#f5f5f7]">
                          {isAr ? s.titleAr : s.titleEn}
                        </h4>
                        <p className="text-[10.5px] sm:text-xs text-[#86868b] leading-snug mt-0.5">
                          {isAr ? s.descAr : s.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </VipSpotlightCard>
            </div>
          </section>

          {/* =================================================================
              5. COMPACT STORY-SIZED SHOWREEL CARDS (2+ VISIBLE ON MOBILE)
             ================================================================= */}
          <section id="showreel" className="py-10 sm:py-20 bg-[#050508] border-b border-white/[0.07]">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-5 sm:space-y-8">
              <div className="reveal-item space-y-1">
                <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#d4af37]">
                  {isAr ? 'STUDIO HIGHLIGHTS · لمحات مصورة' : 'AGENCY SHOWREEL'}
                </div>
                <h2 className="text-xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
                  {isAr ? 'أجواء النجاح داخل وكالة الأساطير.' : 'Inside the Legends Ecosystem.'}
                </h2>
              </div>

              <div className="reveal-item flex sm:grid sm:grid-cols-4 gap-3 sm:gap-5 overflow-x-auto pb-1 snap-x snap-mandatory hide-scrollbar">
                {SHOWREEL_VIDEOS.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="vip-card group relative min-w-[150px] max-w-[165px] sm:min-w-0 sm:max-w-none snap-start aspect-[9/12.8] text-start flex flex-col justify-between p-2.5 sm:p-4 cursor-pointer shrink-0"
                  >
                    <img
                      src={vid.poster}
                      alt={isAr ? vid.titleAr : vid.titleEn}
                      loading="lazy"
                      decoding="async"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/30" />

                    <div className="relative z-10 flex items-center justify-between w-full">
                      <span className="px-2 py-0.5 rounded-full bg-black/75 border border-white/15 text-[9px] sm:text-[10px] font-semibold text-[#f5d08a]">
                        {isAr ? vid.tagAr : vid.tagEn}
                      </span>
                    </div>

                    <div className="relative z-10 my-auto self-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/90 group-hover:bg-white text-black flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-black ml-0.5" />
                    </div>

                    <div className="relative z-10 p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-black/75 border border-white/10">
                      <h3 className="text-[11.5px] sm:text-sm font-bold text-white truncate">
                        {isAr ? vid.titleAr : vid.titleEn}
                      </h3>
                      <p className="text-[9.5px] sm:text-[11px] text-white/70 line-clamp-1 sm:line-clamp-2 mt-0.5">
                        {isAr ? vid.descAr : vid.descEn}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* =================================================================
              6. COMPACT FAQ ACCORDION
             ================================================================= */}
          <section id="faq" className="py-10 sm:py-18 bg-[#000000] border-b border-white/[0.07]">
            <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-5 sm:space-y-8">
              <div className="reveal-item text-center space-y-1">
                <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#d4af37]">
                  {isAr ? 'FAQ · الأسئلة الشائعة' : 'FAQ'}
                </div>
                <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-[#f5f5f7]">
                  {isAr ? 'أسئلة، بإجاباتها الواضحة.' : 'Questions, answered.'}
                </h2>
              </div>

              <div className="reveal-item space-y-2 sm:space-y-3">
                {AGENCY_FAQS.map((faq, idx) => {
                  const open = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl sm:rounded-2xl bg-[#0b0c11] border border-white/[0.09] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(open ? null : idx)}
                        className="w-full p-3.5 sm:p-4.5 text-start flex items-center justify-between gap-2.5 cursor-pointer hover:bg-white/[0.02] transition"
                      >
                        <span className="text-xs sm:text-sm font-bold text-[#f5f5f7]">
                          {isAr ? faq.qAr : faq.qEn}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#d4af37] shrink-0 transition-transform duration-200 ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-3.5 sm:px-4.5 pb-3.5 sm:pb-4.5 text-[11.5px] sm:text-[13px] text-[#a1a1a6] leading-relaxed border-t border-white/[0.06] pt-2.5">
                          {isAr ? faq.aAr : faq.aEn}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =================================================================
              7. COMPACT TACTILE APPLICATION FORM & TANGO SITE PORTAL
             ================================================================= */}
          <section id="apply" className="py-10 sm:py-20 bg-[#050508]">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 items-start">
                {/* COMPACT APPLICATION FORM (7 COLS) */}
                <VipSpotlightCard className="reveal-item lg:col-span-7 p-4 sm:p-8">
                  <div className="space-y-4 sm:space-y-5">
                    <div className="space-y-1">
                      <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#d4af37]">
                        {isAr ? 'OFFICIAL ONBOARDING · استمارة التسجيل' : 'DIRECT APPLICATION'}
                      </div>
                      <h2 className="text-lg sm:text-3xl font-bold text-[#f5f5f7]">
                        {isAr ? 'قدّم طلب انضمامك لوكالة الأساطير' : 'Apply to Join Legends Agency'}
                      </h2>
                      <p className="text-[11px] sm:text-sm text-[#86868b]">
                        {isAr
                          ? 'انضمام مجاني للبالغين (+18). يراجع فريق الإدارة طلبك ويوضح كافة الأنظمة عبر الواتساب.'
                          : 'Free for adults (18+). Management reviews your request directly on WhatsApp.'}
                      </p>
                    </div>

                    <form onSubmit={handleWhatsAppSubmit} className="space-y-3.5 sm:space-y-4">
                      {/* 3-Column Horizontal Platform Selector even on Mobile! */}
                      <div className="space-y-1.5">
                        <label className="block text-[11px] sm:text-xs font-semibold text-[#d2d2d7]">
                          {isAr ? 'اختر المنصة المطلوبة *' : 'Select Platform *'}
                        </label>
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                          {[
                            {
                              id: 'tango' as PlatformId,
                              name: 'Tango',
                              subAr: 'متاح الآن',
                              subEn: 'Active',
                              Icon: BrandIcons.Tango,
                              soon: false,
                            },
                            {
                              id: 'xena' as PlatformId,
                              name: 'Xena',
                              subAr: 'متاح الآن',
                              subEn: 'Active',
                              Icon: BrandIcons.Xena,
                              soon: false,
                            },
                            {
                              id: 'bigo' as PlatformId,
                              name: 'Bigo',
                              subAr: 'قريباً',
                              subEn: 'Soon',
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
                                className={`p-2 sm:p-3 rounded-xl sm:rounded-2xl border text-start flex items-center gap-1.5 sm:gap-2.5 transition cursor-pointer ${
                                  active
                                    ? opt.soon
                                      ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                                      : 'bg-[#f5f5f7] text-black border-white shadow-sm'
                                    : 'bg-white/[0.03] border-white/[0.1] text-[#d2d2d7]'
                                }`}
                              >
                                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg overflow-hidden shrink-0 border border-black/15">
                                  <opt.Icon className="w-full h-full" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-[11px] sm:text-xs font-bold truncate leading-tight">
                                    {opt.name}
                                  </div>
                                  <div
                                    className={`text-[9px] sm:text-[10px] truncate ${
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
                          <div className="p-2.5 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 text-[11px] text-[#f5d08a]">
                            {isAr
                              ? 'وكالتنا في بيجو لايف ستنطلق قريباً — إرسالك للطلب يسجلك في قائمة الأولوية.'
                              : 'Our Bigo agency launches soon — submitting reserves your waitlist spot.'}
                          </div>
                        )}
                      </div>

                      {/* Compact 2-Column Inputs even on Mobile */}
                      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                        <div>
                          <label className="block text-[11px] sm:text-xs font-medium text-[#a1a1a6] mb-1">
                            {isAr ? 'الاسم أو اللقب *' : 'Name *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder={isAr ? 'سارة أحمد' : 'Name'}
                            className="w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-xs sm:text-sm text-white placeholder:text-white/30 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] sm:text-xs font-medium text-[#a1a1a6] mb-1">
                            {isAr ? 'الدولة *' : 'Country *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder={isAr ? 'السعودية، مصر...' : 'Country'}
                            className="w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-xs sm:text-sm text-white placeholder:text-white/30 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                        <div className="col-span-2">
                          <label className="block text-[11px] sm:text-xs font-medium text-[#a1a1a6] mb-1">
                            {isAr ? 'رقم الواتساب *' : 'WhatsApp *'}
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+966 / +20 ..."
                            className="w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-xs sm:text-sm text-white placeholder:text-white/30 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] sm:text-xs font-medium text-[#a1a1a6] mb-1">
                            {isAr ? 'العمر (+18) *' : 'Age (18+) *'}
                          </label>
                          <input
                            type="number"
                            min={18}
                            max={70}
                            required
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="22"
                            className="w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-xs sm:text-sm text-white placeholder:text-white/30 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 items-end">
                        <div>
                          <label className="block text-[11px] sm:text-xs font-medium text-[#a1a1a6] mb-1">
                            {isAr ? 'الخبرة في البث' : 'Experience'}
                          </label>
                          <div className="grid grid-cols-3 gap-1.5">
                            {experienceOptions.map((exp, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setExperienceIdx(idx)}
                                className={`py-2 px-1.5 rounded-xl border text-[10.5px] sm:text-xs font-semibold transition cursor-pointer truncate ${
                                  experienceIdx === idx
                                    ? 'bg-white/[0.14] border-[#d4af37] text-white'
                                    : 'bg-black/60 border-white/[0.09] text-[#86868b]'
                                }`}
                              >
                                {isAr ? exp.ar : exp.en}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] sm:text-xs font-medium text-[#a1a1a6] mb-1">
                            {isAr ? 'آيدي الحساب (اختياري)' : 'App ID (Optional)'}
                          </label>
                          <input
                            type="text"
                            value={accountId}
                            onChange={(e) => setAccountId(e.target.value)}
                            placeholder={isAr ? 'اختياري' : 'Optional'}
                            className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-xs sm:text-sm text-white placeholder:text-white/30 focus:outline-none"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="vip-btn-shimmer w-full py-3 rounded-xl sm:rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
                      >
                        <BrandIcons.WhatsApp className="w-4 h-4" />
                        <span>
                          {selectedPlatform === 'bigo'
                            ? isAr
                              ? 'إرسال تسجيل الاهتمام المسبق (بيجو قريباً)'
                              : 'Submit Bigo Waitlist Request'
                            : isAr
                            ? 'إرسال الطلب والتواصل مع الإدارة'
                            : 'Submit via WhatsApp'}
                        </span>
                      </button>
                    </form>
                  </div>
                </VipSpotlightCard>

                {/* COMPACT SIDE CARDS (5 COLS) */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-5">
                  <VipSpotlightCard gold className="reveal-item p-4 sm:p-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 flex items-center justify-center shrink-0">
                          <BrandIcons.WhatsApp className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-[#f5f5f7]">
                            {isAr ? 'مكتب الإدارة والاستعلام المالي' : 'VIP Management Desk'}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-[#a1a1a6]">
                            {isAr ? 'تواصل خاص للاستفسار عن المكافآت والتوثيق' : 'Direct consultation 24/7'}
                          </p>
                        </div>
                      </div>
                      <a
                        href={`https://wa.me/201069560025?text=${encodeURIComponent(
                          'السلام عليكم، أرغب في التواصل مع إدارة وكالة الأساطير للاستفسار عن الانضمام ونظام المكافآت المعتمد'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#22c35e] text-black text-xs font-bold flex items-center justify-center gap-1.5 transition"
                      >
                        <BrandIcons.WhatsApp className="w-4 h-4" />
                        <span>{isAr ? 'تحدث مع الإدارة مباشرة (24/7)' : 'Message Management'}</span>
                      </a>
                    </div>
                  </VipSpotlightCard>

                  <VipSpotlightCard className="reveal-item p-4 sm:p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-white/15 p-0.5 bg-black shrink-0">
                            <BrandIcons.Tango className="w-full h-full rounded-lg" />
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-[#f5f5f7]">
                              {isAr ? 'موقع التحميل والروابط الرسمي' : 'Tango Download & Links'}
                            </h3>
                            <p className="text-[11px] text-[#86868b]">
                              legendsagency.app
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setQrModalOpen(true)}
                          className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-[#f5d08a] transition cursor-pointer shrink-0"
                          title="QR"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                      </div>

                      <a
                        href={OFFICIAL_TANGO_DOMAIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tango-glow-tab w-full py-2.5 px-3 rounded-xl text-[#fff5db] text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-amber-300" />
                        <span>{isAr ? 'فتح موقع legendsagency.app الرسمي' : 'Open legendsagency.app'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-amber-300" />
                      </a>
                    </div>
                  </VipSpotlightCard>
                </div>
              </div>
            </div>
          </section>

      {/* =====================================================================
          8. COMPACT EXECUTIVE FOOTER
         ===================================================================== */}
      <footer className="py-6 bg-[#000000] border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] sm:text-xs text-[#86868b] text-center sm:text-start">
          <div className="flex items-center gap-2">
            <img
              src="/assets/legends_official_3d.webp"
              alt="Legends"
              loading="lazy"
              className="w-5 h-5 object-contain"
            />
            <span>
              {isAr
                ? '© وكالة الأساطير (Legends Agency) — صناعة نجوم البث المباشر.'
                : '© Legends Agency — Official Live Creator Management.'}
            </span>
          </div>
          <div>
            {isAr
              ? 'انضمام مجاني 100% · للبالغين (+18 فقط)'
              : '100% Free Onboarding · Adults 18+ Only'}
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP + LAZY AI CONCIERGE */}
      <a
        href={`https://wa.me/201069560025?text=${encodeURIComponent(
          'السلام عليكم، أرغب في الاستفسار والانضمام لوكالة الأساطير (Legends Agency)'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
        className="fixed right-3.5 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#111f17] hover:bg-[#183022] border border-[#25D366]/50 shadow-[0_8px_24px_rgba(0,0,0,0.75)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      >
        <BrandIcons.WhatsApp className="w-5 h-5 sm:w-6 sm:h-6" />
      </a>

      {mountAIWidget && (
        <Suspense fallback={null}>
          <LazyAIChat lang={lang} />
        </Suspense>
      )}

      {/* =====================================================================
          ON-DEMAND COMPACT MODALS
         ===================================================================== */}
      {xenaDetailsOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-3.5 overflow-y-auto"
          onClick={() => setXenaDetailsOpen(false)}
        >
          <div
            className="vip-card relative max-w-md w-full p-4.5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl overflow-hidden border border-white/15">
                  <BrandIcons.Xena className="w-full h-full" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {isAr ? 'مستويات النشاط — زينا لايف' : 'Xena Live Activity Tiers'}
                  </h3>
                  <p className="text-[11px] text-[#86868b]">
                    {isAr ? 'الغرف الصوتية الرسمية' : 'Official Voice Rooms'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setXenaDetailsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2">
              {[
                {
                  tAr: 'المستوى التأسيسي (40 ساعة / 18 يوم)',
                  dAr: 'تفعيل شارة المذيع الرسمي + متابعة أسبوعية.',
                  tEn: 'Starter Tier (40 hrs / 18 days)',
                  dEn: 'Official host badge activation + weekly coaching.',
                },
                {
                  tAr: 'المستوى الاحترافي (55 ساعة / 20 يوم)',
                  dAr: 'إدارة غرفة صوتية + جدولة جولات PK رسمية.',
                  tEn: 'Pro Host Tier (55 hrs / 20 days)',
                  dEn: 'Voice room growth + scheduled PK battles.',
                },
                {
                  tAr: 'نخبة الأساطير VIP (70 ساعة / 22 يوم)',
                  dAr: 'أولوية الترويج والتصدر + رعاية VIP كاملة.',
                  tEn: 'VIP Star Tier (70 hrs / 22 days)',
                  dEn: 'Priority promotion + full VIP support.',
                },
              ].map((tier, i) => (
                <div key={i} className="p-3 rounded-xl bg-black/60 border border-white/[0.08]">
                  <div className="text-xs font-bold text-[#f5d08a]">
                    {isAr ? tier.tAr : tier.tEn}
                  </div>
                  <div className="text-[11px] text-[#a1a1a6] mt-0.5">
                    {isAr ? tier.dAr : tier.dEn}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2.5 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 text-[11px] text-[#f5d08a] flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isAr
                  ? 'تُوضح تفاصيل التارجت والمكافآت مباشرة عبر الإدارة عند التسجيل.'
                  : 'Reward details are shared directly by Management upon registration.'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setXenaDetailsOpen(false);
                choosePlatformAndApply('xena');
              }}
              className="w-full py-2.5 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold cursor-pointer"
            >
              {isAr ? 'قدّم الآن في زينا لايف' : 'Apply Now for Xena Live'}
            </button>
          </div>
        </div>
      )}

      {qrModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="vip-card relative max-w-xs w-full p-4 text-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              className="absolute top-3.5 left-3.5 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="text-xs font-bold text-white pt-1">
              {isAr ? 'رمز QR الرسمي — وكالة الأساطير' : 'Official Legends Agency QR'}
            </div>
            <img
              src="/assets/legends_qr_official.webp"
              alt="Legends QR"
              className="w-full h-auto rounded-xl border border-white/10"
            />
          </div>
        </div>
      )}

      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="vip-card relative w-full max-w-xs sm:max-w-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10">
              <span className="text-xs font-bold text-white">
                {isAr ? activeVideo.titleAr : activeVideo.titleEn}
              </span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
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
