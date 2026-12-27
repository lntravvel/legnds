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

// Lazy-load AI Assistant & Tango Hub Page so initial mobile page load stays instantaneous
const LazyAIChat = lazy(() =>
  import('../components/AIChat').then((mod) => ({ default: mod.AIChat }))
);
const LazyTangoHubPage = lazy(() =>
  import('../components/TangoHubPage').then((mod) => ({ default: mod.TangoHubPage }))
);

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
    tagEn: 'Official Showreel',
    titleAr: 'منظومة وكالة الأساطير',
    titleEn: 'Legends Agency Studio',
    descAr: 'إدارة وتأهيل صناع المحتوى بأعلى المعايير الاحترافية',
    descEn: 'Executive creator management & official verification',
    poster: '/assets/streamers/legends_host_1.webp',
  },
  {
    id: 'mby0aMdDG2w',
    code: '02',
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
    code: '03',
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
    code: '04',
    tagAr: 'قصص النجاح',
    tagEn: 'Creator Success',
    titleAr: 'احتراف البث المباشر',
    titleEn: 'Live Streaming Mastery',
    descAr: 'تحقيق مستويات التميز بإشراف فريق الإدارة المتخصص',
    descEn: 'Consistent milestones backed by 24/7 VIP support',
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
    titleAr: 'المستوى الأول — الانطلاق المعتمد',
    titleEn: 'Level 01 — Certified Launch',
    badgeAr: 'شريحة البداية',
    badgeEn: 'Foundation',
    hoursAr: '90 ساعة بث خلال الشهر',
    hoursEn: '90 Broadcast Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Broadcast Days',
    progressPct: 45,
    tierTypeAr: 'مكافأة ثابتة للمستوى الأول + النسبة الشهرية',
    tierTypeEn: 'Tier 1 Fixed Monthly Bonus + Revenue Share',
  },
  {
    id: 1,
    code: 'TIER · 02',
    stars: 2,
    titleAr: 'المستوى الثاني — التميز المتقدم',
    titleEn: 'Level 02 — Advanced Broadcaster',
    badgeAr: 'شريحة الاحتراف',
    badgeEn: 'Professional',
    hoursAr: '150 ساعة بث خلال الشهر',
    hoursEn: '150 Broadcast Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Broadcast Days',
    progressPct: 75,
    tierTypeAr: 'مكافأة ثابتة مضاعفة للمستوى الثاني + النسبة الشهرية',
    tierTypeEn: 'Tier 2 Elevated Fixed Bonus + Revenue Share',
  },
  {
    id: 2,
    code: 'TIER · 03 VIP',
    stars: 3,
    titleAr: 'المستوى الثالث — نخبة الأساطير VIP',
    titleEn: 'Level 03 — Legends VIP Elite',
    badgeAr: 'أعلى شريحة امتيازات',
    badgeEn: 'Top VIP Tier',
    hoursAr: '200 ساعة بث خلال الشهر',
    hoursEn: '200 Broadcast Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Broadcast Days',
    progressPct: 100,
    tierTypeAr: 'أعلى شريحة مكافأة ثابتة للنخبة + النسبة الشهرية + دعم VIP',
    tierTypeEn: 'Highest Elite Fixed Bonus + Revenue Share + VIP Priority',
  },
];

// ============================================================================
// NEXT-GEN INTERACTIVE SPOTLIGHT CARD (ZERO REACT STATE RE-RENDERS!)
// Updates CSS custom properties directly on DOM node for silky 120fps hover glow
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
      {/* Top Precision Laser Hairline Accent */}
      <div
        className={`pointer-events-none absolute top-0 inset-x-8 h-[1px] ${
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

  // Active Page View ('main' | 'tango') synced cleanly with /tango URL path
  const [activeView, setActiveView] = useState<'main' | 'tango'>(() =>
    typeof window !== 'undefined' && window.location.pathname.toLowerCase().startsWith('/tango')
      ? 'tango'
      : 'main'
  );

  // Deferred background video & AI widget for instant mobile First Contentful Paint
  const [enableHeroVideo, setEnableHeroVideo] = useState(false);
  const [mountAIWidget, setMountAIWidget] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  // Discreet Fixed System & Rewards Vault State (Collapsed by default so it stays subtle & exclusive!)
  const [vaultOpen, setVaultOpen] = useState(false);
  const [selectedTierIdx, setSelectedTierIdx] = useState(2);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Lightweight On-Demand Modals
  const [xenaDetailsOpen, setXenaDetailsOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<YoutubeShowreelItem | null>(null);

  // Modern Tactile Application Form State
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('tango');
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [experienceIdx, setExperienceIdx] = useState(0);
  const [accountId, setAccountId] = useState('');

  const experienceOptions = [
    {
      ar: 'مبتدئ (أرغب بالتدريب)',
      en: 'Beginner (Need Coaching)',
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

  // Sync HTML dir/lang
  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
  }, [isAr]);

  // Sync browser Back/Forward navigation with /tango dedicated page
  useEffect(() => {
    const onPopState = () => {
      setActiveView(
        window.location.pathname.toLowerCase().startsWith('/tango') ? 'tango' : 'main'
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const switchView = (nextView: 'main' | 'tango') => {
    setActiveView(nextView);
    const targetPath = nextView === 'tango' ? '/tango' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Hardware-Accelerated Scroll Reveal Observer (fires once per element, zero scroll lag)
  useEffect(() => {
    if (activeView !== 'main') return;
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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [activeView]);

  // Defer desktop hero video & AI widget after initial render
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

  // Auto-pause desktop Hero video when scrolled off-screen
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
    if (activeView !== 'main') {
      switchView('main');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
        ? 'Tango Live — تانجو لايف (تقديم فوري + الاستعلام عن نظام الامتيازات)'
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
          1. FLOATING EXECUTIVE PILL NAVBAR (APPLE × BMW 2026 ARCHITECTURE)
         ===================================================================== */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-2.5 sm:px-6 pointer-events-none">
        <div className="max-w-6xl mx-auto h-13 sm:h-14 px-3 sm:px-5 rounded-full bg-[#090a0f]/92 border border-white/[0.12] shadow-[0_14px_40px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-between gap-2 sm:gap-3 pointer-events-auto">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => switchView('main')}
            className="flex items-center gap-2 cursor-pointer group text-start shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.05] border border-white/[0.12] p-1 flex items-center justify-center shrink-0">
              <img
                src="/assets/legends_official_3d.webp"
                alt="Legends Agency"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight hidden xs:block sm:block">
              <div className="text-xs sm:text-sm font-bold tracking-tight text-[#f5f5f7] group-hover:text-white transition">
                {isAr ? 'وكالة الأساطير' : 'Legends'}
              </div>
              <div className="text-[8.5px] font-mono tracking-[0.18em] text-[#d4af37] uppercase hidden sm:block">
                STAR MAKERS
              </div>
            </div>
          </button>

          {/* ALWAYS-VISIBLE GLOWING ILLUMINATED TANGO DOWNLOAD TAB (MOBILE + DESKTOP!) */}
          <div className="flex items-center gap-3 lg:gap-5">
            <button
              type="button"
              onClick={() => switchView(activeView === 'tango' ? 'main' : 'tango')}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 sm:gap-2 transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer shrink-0 ${
                activeView === 'tango'
                  ? 'tango-glow-tab-active'
                  : 'tango-glow-tab text-[#fff5db]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  activeView === 'tango' ? 'bg-black animate-pulse' : 'bg-amber-300 animate-ping'
                }`}
              />
              <div className="w-4 h-4 rounded-md overflow-hidden shrink-0 border border-white/25">
                <BrandIcons.Tango className="w-full h-full" />
              </div>
              <span>{isAr ? 'تحميل تانجو والروابط' : 'Tango & Links'}</span>
              <Download className="w-3.5 h-3.5 shrink-0" />
            </button>

            {/* Desktop Navigation Links */}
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
              className="px-2.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[11px] font-medium text-[#d2d2d7] flex items-center gap-1 transition cursor-pointer"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#d4af37]" />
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

      {activeView === 'tango' ? (
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-black text-[#f5d08a] text-sm font-bold">
              {isAr ? 'جاري فتح مركز تحميل تانجو...' : 'Loading Tango Hub...'}
            </div>
          }
        >
          <LazyTangoHubPage isAr={isAr} onBackToMain={() => switchView('main')} />
        </Suspense>
      ) : (
        <>

      {/* =====================================================================
          2. CINEMATIC FLAGSHIP HERO SECTION
         ===================================================================== */}
      <section
        ref={heroSectionRef}
        className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 min-h-[86vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.07]"
      >
        {/* Architectural Micro-Grid + Instant Poster + Deferred Desktop Video */}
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
                'radial-gradient(circle at 50% 22%, rgba(212,175,55,0.14) 0%, rgba(56,189,248,0.04) 38%, transparent 62%), linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.52) 46%, #000000 100%)',
            }}
          />
        </div>

        {/* Sound Toggle */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 flex justify-end">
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

        {/* Center Hero Lockup */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 my-auto py-8 sm:py-10 text-center space-y-5 sm:space-y-6">
          <div className="relative inline-flex items-center justify-center">
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-[#d4af37]/15 blur-2xl" />
            <img
              src="/assets/legends_official_3d.webp"
              alt="شعار وكالة الأساطير"
              className="relative w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_14px_35px_rgba(212,175,55,0.4)]"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.12] text-[11px] sm:text-xs font-medium text-[#f5d08a]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {isAr
                  ? 'الوكيل الرسمي المعتمد لإدارة وتوثيق صناع المحتوى'
                  : 'Official Certified Creator Management Agency'}
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-6xl md:text-[68px] font-extrabold tracking-tight leading-[1.08] text-[#f5f5f7]">
            <span className="block">{isAr ? 'وكالة الأساطير.' : 'Legends Agency.'}</span>
            <span className="block mt-1.5 bg-gradient-to-r from-[#fff3d6] via-[#d4af37] to-[#f5f5f7] bg-clip-text text-transparent">
              {isAr ? 'صناعة نجوم البث المباشر.' : 'Where Live Stars Are Made.'}
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-[#a1a1a6] max-w-2xl mx-auto leading-relaxed">
            {isAr
              ? 'إدارة احترافية، توثيق رسمي فوري، وتأهيل متكامل للمذيعين مع حماية ودعم للحساب على مدار الساعة عبر Tango Live و Xena Live — وقريباً انطلاق وكالتنا في Bigo Live.'
              : 'Executive talent management, instant official verification, and 24/7 account protection on Tango Live & Xena Live — with our Bigo Live division launching soon.'}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="vip-btn-shimmer w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#f5f5f7] hover:bg-white text-black text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-[0_12px_35px_rgba(255,255,255,0.16)]"
            >
              <span>{isAr ? 'قدّم طلب انضمامك' : 'Apply for Membership'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => switchView('tango')}
              className="tango-glow-tab w-full sm:w-auto px-6 py-3.5 rounded-full text-[#fff5db] text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>{isAr ? 'تحميل تطبيق تانجو الرسمي' : 'Download Official Tango App'}</span>
            </button>
          </div>
        </div>

        {/* Modern Glass Telemetry Spec Bar */}
        <div className="relative z-10 max-w-4xl w-full mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-4 sm:p-5 grid grid-cols-3 gap-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div>
              <div className="text-lg sm:text-2xl font-bold text-[#f5f5f7] tracking-tight">+12,000</div>
              <div className="text-[10.5px] sm:text-xs text-[#86868b] mt-0.5">
                {isAr ? 'مذيع وصانع محتوى' : 'Managed Creators'}
              </div>
            </div>
            <div className="border-x border-white/[0.08] px-2">
              <div className="text-lg sm:text-2xl font-bold text-[#f5d08a] tracking-tight">24/7</div>
              <div className="text-[10.5px] sm:text-xs text-[#86868b] mt-0.5">
                {isAr ? 'إدارة ودعم وحماية VIP' : 'VIP Account Desk'}
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-[#f5f5f7] tracking-tight">
                {isAr ? 'مجاناً 100%' : '100% Free'}
              </div>
              <div className="text-[10.5px] sm:text-xs text-[#86868b] mt-0.5">
                {isAr ? 'توثيق وتدريب بدون رسوم' : 'Zero Onboarding Fees'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. NEXT-GEN PLATFORM SHOWROOM CARDS + DISCREET VIP REWARDS VAULT
         ===================================================================== */}
      <section id="platforms" className="relative py-16 sm:py-24 bg-[#050508] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10 sm:space-y-14">
          {/* Section Header */}
          <div className="reveal-item max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              <Layers className="w-3.5 h-3.5" />
              <span>{isAr ? 'PARTNER ECOSYSTEM · المنصات المعتمدة' : 'OFFICIAL PARTNER PLATFORMS'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'اختر منصتك المفضلة للبث المباشر.' : 'Choose Your Broadcasting Stage.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b] leading-relaxed">
              {isAr
                ? 'توثيق وتفعيل فوري حالياً على تانجو لايف وزينا لايف، مع الاستعداد لإطلاق وكالتنا الرسمية في بيجو لايف قريباً.'
                : 'Immediate official onboarding is active on Tango Live and Xena Live, while our Bigo Live agency prepares to launch soon.'}
            </p>
          </div>

          {/* 3 NEXT-GEN ARCHITECTURAL PLATFORM CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 01: TANGO LIVE — MODERN DOUBLE-BEZEL SPOTLIGHT CARD */}
            <VipSpotlightCard className="reveal-item p-6 sm:p-7">
              <div className="space-y-5">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-2xl p-[1.5px] bg-gradient-to-b from-white/30 to-white/5 shrink-0">
                      <div className="w-full h-full rounded-[14px] overflow-hidden bg-black p-0.5">
                        <BrandIcons.Tango className="w-full h-full rounded-xl" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-[#f5f5f7]">Tango Live</h3>
                        <span className="text-[10px] font-mono text-[#86868b]">01</span>
                      </div>
                      <span className="text-xs text-[#a1a1a6] flex items-center gap-1">
                        <Video className="w-3 h-3 text-[#d4af37]" />
                        <span>{isAr ? 'تانجو لايف · بث مرئي عالمي' : 'Global Video Stream'}</span>
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[11px] font-semibold text-emerald-300 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{isAr ? 'متاح الآن' : 'Active'}</span>
                  </span>
                </div>

                {/* Next-Gen Glass Media Viewport with Camera HUD Reticles */}
                <div className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/[0.1]">
                  <img
                    src="/assets/streamers/legends_host_7.webp"
                    alt="Tango Live Broadcaster"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-black/25 to-black/30" />

                  {/* Subtle HUD Camera Frame Corners */}
                  <div className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-white/40" />
                  <div className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-white/40" />

                  <div className="absolute top-2.5 inset-x-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-black/70 border border-white/15 text-[10px] font-mono text-white/90 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                      LIVE · HD
                    </span>
                  </div>

                  <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      {isAr ? '+10,000 صانع محتوى' : '10,000+ Creators'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/45 text-[#f5d08a] font-semibold text-[10px] flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      <span>{isAr ? 'نظام امتيازات ثابت' : 'Fixed Tier System'}</span>
                    </span>
                  </div>
                </div>

                {/* Discreet Privilege Callout (Zero Public Money!) */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#d4af37]/[0.09] to-white/[0.02] border border-[#d4af37]/25 flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#f5d08a]">
                      {isAr
                        ? 'نظام الثابت الشهري + النسبة المعتمدة'
                        : 'Monthly Fixed Bonus Program + Revenue Share'}
                    </div>
                    <div className="text-[11px] text-[#a1a1a6] mt-0.5 leading-relaxed">
                      {isAr
                        ? 'يتوفر 3 مستويات مكافآت إضافية للملتزمين؛ تُعرض التفاصيل المالية حصرياً عبر الإدارة.'
                        : '3 exclusive monthly reward tiers; financial details disclosed privately via Management.'}
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#d2d2d7]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#f5d08a]" />
                    </span>
                    <span>
                      {isAr
                        ? 'تفعيل حساب مذيع رسمي ودعم الظهور في Explore.'
                        : 'Official broadcaster activation & Explore visibility.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#f5d08a]" />
                    </span>
                    <span>
                      {isAr
                        ? 'توجيه احترافي لرفع التفاعل وبناء قاعدة داعمين.'
                        : 'Personalized coaching to grow audience & engagement.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#f5d08a]" />
                    </span>
                    <span>
                      {isAr
                        ? 'متابعة وحماية مباشرة للحساب على مدار الساعة.'
                        : '24/7 direct technical support and account protection.'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => switchView('tango')}
                  className="tango-glow-tab w-full py-3 rounded-2xl text-[#fff5db] text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>{isAr ? 'صفحة تحميل تانجو وإدارة الوكالة' : 'Tango Download & Official Hub'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('tango')}
                  className="w-full py-2.5 rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
                >
                  <span>{isAr ? 'تقديم سريع في تانجو' : 'Quick Apply for Tango'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={openRewardsVault}
                  className="w-full py-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-xs font-semibold text-[#e5c158] flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{isAr ? 'بوابة نظام الثابت والمكافآت' : 'Fixed Privileges Vault'}</span>
                </button>
              </div>
            </VipSpotlightCard>

            {/* 02: XENA LIVE — MODERN VOICE WAVEFORM SPOTLIGHT CARD */}
            <VipSpotlightCard className="reveal-item p-6 sm:p-7">
              <div className="space-y-5">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-2xl p-[1.5px] bg-gradient-to-b from-white/30 to-white/5 shrink-0">
                      <div className="w-full h-full rounded-[14px] overflow-hidden bg-black p-0.5">
                        <BrandIcons.Xena className="w-full h-full rounded-xl" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-[#f5f5f7]">Xena Live</h3>
                        <span className="text-[10px] font-mono text-[#86868b]">02</span>
                      </div>
                      <span className="text-xs text-[#a1a1a6] flex items-center gap-1">
                        <Radio className="w-3 h-3 text-sky-400" />
                        <span>{isAr ? 'زينا لايف · غرف صوتية وتفاعل' : 'Interactive Voice Rooms'}</span>
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[11px] font-semibold text-emerald-300 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{isAr ? 'متاح الآن' : 'Active'}</span>
                  </span>
                </div>

                {/* Next-Gen Glass Media Viewport with Live Animated Audio Equalizer */}
                <div className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/[0.1]">
                  <img
                    src="/assets/streamers/legends_host_1.webp"
                    alt="Xena Live Voice Host"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-black/25 to-black/30" />

                  {/* Live GPU Animated Audio Equalizer Pill */}
                  <div className="absolute top-2.5 inset-x-3 flex items-center justify-between">
                    <div className="px-2.5 py-1 rounded-md bg-black/75 border border-white/15 flex items-center gap-2">
                      <div className="flex items-end gap-[2px] h-3">
                        <span className="w-[2.5px] h-full bg-sky-400 rounded-full animate-eq-bar" />
                        <span
                          className="w-[2.5px] h-full bg-[#d4af37] rounded-full animate-eq-bar"
                          style={{ animationDelay: '0.2s' }}
                        />
                        <span
                          className="w-[2.5px] h-full bg-sky-400 rounded-full animate-eq-bar"
                          style={{ animationDelay: '0.4s' }}
                        />
                        <span
                          className="w-[2.5px] h-full bg-white rounded-full animate-eq-bar"
                          style={{ animationDelay: '0.1s' }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-white/90">VOICE · PK</span>
                    </div>
                  </div>

                  <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      {isAr ? '+2,000 مذيع ومذيعة' : '2,000+ Voice Hosts'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-white font-semibold text-[10px]">
                      {isAr ? 'بث صوتي بدون كاميرا' : 'No Camera Needed'}
                    </span>
                  </div>
                </div>

                {/* Highlight Box */}
                <div className="p-3.5 rounded-2xl bg-white/[0.035] border border-white/[0.09] flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#f5f5f7]">
                      {isAr
                        ? 'توثيق رسمي فوري + إدارة غرف صوتية وجولات PK'
                        : 'Instant Official Badge + Voice Room & PK Growth'}
                    </div>
                    <div className="text-[11px] text-[#a1a1a6] mt-0.5 leading-relaxed">
                      {isAr
                        ? 'مثالي لتقديم البث الحواري والترفيهي الصوتي مع نظام مستحقات يُوضح عبر الإدارة.'
                        : 'Ideal for audio entertainment rooms; target tiers shared privately by Management.'}
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#d2d2d7]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-sky-400/15 border border-sky-400/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-sky-300" />
                    </span>
                    <span>
                      {isAr
                        ? 'ربط فوري بكود وكالة الأساطير وتفعيل شارة المذيع المعتمد.'
                        : 'Direct linking to Legends Agency official code & host badge.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-sky-400/15 border border-sky-400/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-sky-300" />
                    </span>
                    <span>
                      {isAr
                        ? 'تنسيق تحديات PK ومسابقات ترفع تفاعل وتصدر غرفتك.'
                        : 'Scheduled daily & weekly PK tournaments to boost room traffic.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-sky-400/15 border border-sky-400/35 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-sky-300" />
                    </span>
                    <span>
                      {isAr
                        ? 'تدريب مجاني للمبتدئين وإشراف مباشر من إدارة الوكالة.'
                        : 'Step-by-step coaching for newcomers by dedicated supervisors.'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('xena')}
                  className="w-full py-3 rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
                >
                  <span>{isAr ? 'قدّم في زينا لايف' : 'Apply for Xena Live'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setXenaDetailsOpen(true)}
                  className="w-full py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-xs font-semibold text-[#d2d2d7] transition cursor-pointer"
                >
                  {isAr ? 'شروط ومستويات النشاط في زينا' : 'View Xena Activity Levels'}
                </button>
              </div>
            </VipSpotlightCard>

            {/* 03: BIGO LIVE — FUTURISTIC TITANIUM LAUNCH CHAMBER (COMING SOON) */}
            <VipSpotlightCard gold className="reveal-item p-6 sm:p-7">
              <div className="space-y-5">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-2xl p-[1.5px] bg-gradient-to-b from-[#d4af37]/50 to-white/10 shrink-0">
                      <div className="w-full h-full rounded-[14px] overflow-hidden bg-black p-0.5">
                        <BrandIcons.Bigo className="w-full h-full rounded-xl opacity-90" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-[#f5f5f7]">Bigo Live</h3>
                        <span className="text-[10px] font-mono text-[#d4af37]">03</span>
                      </div>
                      <span className="text-xs text-[#e5c158]">
                        {isAr ? 'بيجو لايف · قسم جديد قيد الإطلاق' : 'Upcoming Agency Division'}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/45 text-[11px] font-bold text-[#f5d08a] shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{isAr ? 'قريباً' : 'Coming Soon'}</span>
                  </span>
                </div>

                {/* Futuristic Architectural Radar Launch Chamber */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#07070b] border border-[#d4af37]/25 flex flex-col items-center justify-center p-5 text-center">
                  {/* Concentric Orbital Rings */}
                  <div className="pointer-events-none absolute w-44 h-44 rounded-full border border-[#d4af37]/15" />
                  <div className="pointer-events-none absolute w-28 h-28 rounded-full border border-[#d4af37]/25" />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.18) 0%, rgba(56,189,248,0.06) 45%, transparent 72%)',
                    }}
                  />

                  <div className="relative z-10 w-12 h-12 rounded-2xl overflow-hidden border border-white/25 mb-2.5 shadow-[0_0_25px_rgba(212,175,55,0.25)]">
                    <BrandIcons.Bigo className="w-full h-full" />
                  </div>
                  <div className="relative z-10 px-2.5 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[10px] font-mono tracking-[0.22em] uppercase text-[#f5d08a] font-bold">
                    COMING SOON
                  </div>
                  <div className="relative z-10 text-xs sm:text-sm font-bold text-white mt-1.5">
                    {isAr
                      ? 'قريباً افتتاح وكالة الأساطير في بيجو لايف'
                      : 'Official Bigo Live Agency Launching Soon'}
                  </div>
                </div>

                {/* Honest Status Box */}
                <div className="p-3.5 rounded-2xl bg-black/50 border border-white/[0.08] flex items-start gap-2.5">
                  <Bell className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#f5d08a]">
                      {isAr ? 'لم نبدأ التفعيل في بيجو لايف بعد' : 'Not Active Yet — Pre-Launch Phase'}
                    </div>
                    <div className="text-[11px] text-[#a1a1a6] mt-0.5 leading-relaxed">
                      {isAr
                        ? 'نستكمل حالياً تجهيز وكالتنا المعتمدة في Bigo Live. سجّل اهتمامك المسبق ليصلك إشعار خاص فور الافتتاح.'
                        : 'Our official Bigo Live agency is in final preparation. Join the priority waitlist for launch-day access.'}
                    </div>
                  </div>
                </div>

                {/* Upcoming Points */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#a1a1a6]">
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'منظومة توثيق وامتيازات خاصة قيد الإعداد النهائي.'
                        : 'Official verification & privilege system in final setup.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'أولوية القبول والتأهيل للمسجلين في قائمة الانتظار.'
                        : 'Priority onboarding for creators on our early waitlist.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'إشعار مباشر من الإدارة فور بدء استقبال المذيعين.'
                        : 'Direct management notification as soon as registration opens.'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => choosePlatformAndApply('bigo')}
                  className="w-full py-3 rounded-2xl bg-[#d4af37]/15 hover:bg-[#d4af37]/25 border border-[#d4af37]/45 text-[#f5d08a] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  <span>{isAr ? 'سجّل اهتمامك عند الافتتاح' : 'Join Priority Waitlist'}</span>
                </button>
                <div className="text-center text-[11px] text-[#86868b] py-1">
                  {isAr
                    ? 'للتفعيل الفوري اليوم، اختر تانجو لايف أو زينا لايف'
                    : 'For immediate activation today, choose Tango or Xena'}
                </div>
              </div>
            </VipSpotlightCard>
          </div>

          {/* =================================================================
              DISCREET INTERACTIVE VIP PRIVILEGES & FIXED SYSTEM VAULT
              - Tucked neatly in an executive expandable drawer ("بطريقة مخفية شوية")
              - Zero public prices/dollars ("عرض أي فلوس أو أسعار عن طريق الإدارة")
             ================================================================= */}
          <div id="vip-vault" className="reveal-item pt-2">
            <VipSpotlightCard gold className="p-5 sm:p-7">
              {/* Collapsible Vault Header Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#f5d08a] shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#e5c158]">
                        {isAr ? 'PRIVATE CREATOR VAULT · خاص بمذيعي الوكالة' : 'PRIVATE CREATOR PRIVILEGES'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-[10px] text-[#d2d2d7]">
                        Tango Live
                      </span>
                    </div>
                    <h3 className="text-base sm:text-xl font-bold text-[#f5f5f7] mt-0.5">
                      {isAr
                        ? 'بوابة نظام الثابت والمكافآت الشهرية المعتمدة'
                        : 'Official Fixed System & Monthly Reward Tiers'}
                    </h3>
                    <p className="text-xs text-[#a1a1a6] mt-0.5">
                      {isAr
                        ? 'استعرض مستويات ساعات البث وشروط الاستحقاق — يتم إطلاع المذيع على القيم المالية والمستحقات حصرياً عبر إدارة الوكالة.'
                        : 'Explore monthly activity levels & eligibility rules — all financial figures are shared privately by Management.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setVaultOpen(!vaultOpen)}
                  className="self-start md:self-auto px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#d4af37]/35 text-xs font-bold text-[#f5d08a] flex items-center gap-2 transition cursor-pointer shrink-0"
                >
                  <span>
                    {vaultOpen
                      ? isAr
                        ? 'إخفاء تفاصيل المستويات'
                        : 'Hide Tier Details'
                      : isAr
                      ? 'فتح مستويات وشروط نظام الثابت'
                      : 'Reveal Tiers & Requirements'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      vaultOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Expandable Interactive Tier Explorer (Zero Dollars / Zero Public Prices!) */}
              {vaultOpen && (
                <div className="mt-6 pt-6 border-t border-white/[0.09] space-y-6">
                  {/* Segmented Level Selector Pills */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="inline-flex p-1 rounded-2xl bg-black/70 border border-white/[0.1] gap-1">
                      {FIXED_PRIVILEGE_TIERS.map((tItem, idx) => {
                        const active = selectedTierIdx === idx;
                        return (
                          <button
                            key={tItem.id}
                            type="button"
                            onClick={() => setSelectedTierIdx(idx)}
                            className={`flex-1 sm:flex-initial px-3.5 sm:px-5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                              active
                                ? 'bg-gradient-to-r from-[#f5e6c8] to-[#d4af37] text-black shadow-md'
                                : 'text-[#a1a1a6] hover:text-white'
                            }`}
                          >
                            {isAr ? `المستوى 0${idx + 1}` : `Level 0${idx + 1}`}
                          </button>
                        );
                      })}
                    </div>

                    <div className="text-[11.5px] text-[#a1a1a6] flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>
                        {isAr
                          ? 'مدة التعاقد: شهر واحد وقابل للتمديد حتى 3 أشهر'
                          : 'Duration: 1 Month (Renewable up to 3 Months)'}
                      </span>
                    </div>
                  </div>

                  {/* Interactive 2-Column Telemetry & Protected Financial Disclosure */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Left/Start: Hours & Activity Telemetry */}
                    <div className="lg:col-span-7 p-5 rounded-2xl bg-black/65 border border-white/[0.09] space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10.5px] font-mono text-[#d4af37]">
                            {activeTier.code}
                          </span>
                          <h4 className="text-base sm:text-lg font-bold text-white">
                            {isAr ? activeTier.titleAr : activeTier.titleEn}
                          </h4>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-semibold text-[#e5c158]">
                          {isAr ? activeTier.badgeAr : activeTier.badgeEn}
                        </span>
                      </div>

                      {/* Visual Commitment Gauge */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#a1a1a6]">
                            {isAr ? 'مؤشر ساعات البث المطلوبة' : 'Monthly Broadcast Target'}
                          </span>
                          <span className="font-bold text-white">
                            {isAr ? activeTier.hoursAr : activeTier.hoursEn}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/[0.07] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#fff0c2] transition-all duration-500"
                            style={{ width: `${activeTier.progressPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-2 text-[#d2d2d7]">
                          <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                          <span>{isAr ? activeTier.daysAr : activeTier.daysEn}</span>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-2 text-[#d2d2d7]">
                          <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                          <span>
                            {isAr
                              ? 'بث تفاعلي بدون كتم أو إغلاق كاميرا'
                              : 'Active stream (no mute / no cam off)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right/End: Management-Gated Financial Card (Zero Exposed Prices!) */}
                    <div className="lg:col-span-5 p-5 rounded-2xl bg-gradient-to-b from-[#17140d] to-[#09090d] border border-[#d4af37]/35 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[10.5px] font-bold text-[#f5d08a]">
                            <Lock className="w-3 h-3" />
                            <span>{isAr ? 'بيانات مالية خاصة بالإدارة' : 'Management Confidential'}</span>
                          </span>
                          <span className="text-sm text-[#d4af37] tracking-widest">
                            {'★'.repeat(activeTier.stars)}
                            {'☆'.repeat(3 - activeTier.stars)}
                          </span>
                        </div>

                        <div className="text-sm sm:text-base font-bold text-white pt-1">
                          {isAr ? activeTier.tierTypeAr : activeTier.tierTypeEn}
                        </div>

                        <p className="text-xs text-[#a1a1a6] leading-relaxed">
                          {isAr
                            ? 'وفقاً لسياسة الخصوصية في وكالة الأساطير، لا يتم نشر أي أرقام أو مبالغ مالية علناً على الموقع. يتم عرض قيمة المكافأة وجدول الصرف النهائي مباشرة عبر إدارة الوكالة.'
                            : 'Per Legends Agency privacy policy, financial figures are never displayed publicly. Exact payout details are provided directly by Management.'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          inquireManagementAboutTier(
                            isAr ? activeTier.titleAr : activeTier.titleEn
                          )
                        }
                        className="w-full py-2.5 px-4 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <BrandIcons.WhatsApp className="w-4 h-4" />
                        <span>
                          {isAr
                            ? 'استعلم عن قيمة المكافأة من الإدارة'
                            : 'Request Payout Details from Management'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* General Compliance Note */}
                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#86868b]">
                    <span>
                      {isAr
                        ? '• تصرف النسبة الشهرية في نهاية كل شهر، ويشترط استيفاء كامل ساعات وأيام المستوى لاستحقاق المكافأة الثابتة الإضافية.'
                        : '• Monthly share settles at month-end; full completion of tier hours & active days is required for the extra fixed reward.'}
                    </span>
                  </div>
                </div>
              )}
            </VipSpotlightCard>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WHY LEGENDS (ALL 6 REASONS EXCLUSIVE TO MAIN PAGE — ZERO DUPLICATION)
         ===================================================================== */}
      <section id="benefits" className="py-16 sm:py-24 bg-[#000000] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="reveal-item max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'WHY LEGENDS · لماذا ليجندز' : 'WHY LEGENDS'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr
                ? 'صُممت للمبدعين الذين لم يعودوا يقبلون بالقليل.'
                : 'Built for creators who are done settling.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b]">
              {isAr
                ? 'ستة أسباب تجعل أفضل صناع المحتوى والمذيعين يختارون وكالة الأساطير.'
                : 'Six reasons top creators choose Legends Agency over everyone else.'}
            </p>
          </div>

          {/* 6 Modern Bento 2.0 Spotlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                Icon: TrendingUp,
                chipAr: 'عوائد متميزة',
                chipEn: 'Top Splits',
                titleAr: 'نسب وعوائد من الطراز الأول',
                titleEn: 'Top-Tier Revenue Splits',
                descAr:
                  'نسب مشاركة متميزة ومكافآت قائمة على الأهداف تضاعف ثمار مجهودك، وتُعرض تفاصيلها عبر الإدارة.',
                descEn:
                  'Top-tier revenue splits and goal-based rewards tailored to multiply your effort.',
              },
              {
                num: '02',
                Icon: Award,
                chipAr: 'مكافآت منتظمة',
                chipEn: 'Monthly Bonus',
                titleAr: 'مكافآت شهرية دائمة',
                titleEn: 'Permanent Monthly Bonuses',
                descAr:
                  'كل مبدع نشط يحصل على نظام مكافآت شهرية إضافية بجانب حصته الأساسية، تُعتمد في موعدها كل شهر.',
                descEn:
                  'Active broadcasters qualify for monthly agency bonuses on top of platform shares.',
              },
              {
                num: '03',
                Icon: Sparkles,
                chipAr: 'توجيه مباشر',
                chipEn: 'Mentorship',
                titleAr: 'إرشاد وتدريب شخصي',
                titleEn: 'Direct 1-on-1 Mentorship',
                descAr:
                  'تعلّم مباشرة من أنجح المبدعين ومشرفي البث؛ تدريب عملي حقيقي لتصدر البث بدون حشو.',
                descEn:
                  'Learn directly from top broadcasters and supervisors. Real coaching, zero fluff.',
              },
              {
                num: '04',
                Icon: Headphones,
                chipAr: 'استجابة 24/7',
                chipEn: '24/7 Support',
                titleAr: 'دعم بشري فوري 24/7',
                titleEn: '24/7 Human Support',
                descAr:
                  'علقت أثناء البث أو لديك استفسار؟ مشرف بشري حقيقي يرد عليك خلال دقائق في أي توقيت.',
                descEn:
                  'Got stuck mid-live? A real human supervisor replies in minutes across any timezone.',
              },
              {
                num: '05',
                Icon: ShieldCheck,
                chipAr: 'حماية رسمية',
                chipEn: 'Protection',
                titleAr: 'حماية الحساب المباشرة',
                titleEn: 'Direct Account Protection',
                descAr:
                  'خط تواصل مباشر مع شركاء وإدارات المنصات لمعالجة أي مشكلة تقنية أو طارئة بسرعة ونظافة.',
                descEn:
                  'Direct line to platform partners so account issues get resolved fast and clean.',
              },
              {
                num: '06',
                Icon: Users,
                chipAr: '+12,000 مبدع',
                chipEn: 'Global Family',
                titleAr: 'مجتمع عالمي من النجوم',
                titleEn: 'Global Creator Community',
                descAr:
                  'عائلة من آلاف المذيعين عبر الشرق الأوسط وأوروبا وآسيا والأمريكتين ينمون ويتألقون معاً.',
                descEn:
                  'A family of thousands of broadcasters across MENA, Europe, Asia, and the Americas.',
              },
            ].map((item) => (
              <VipSpotlightCard key={item.num} className="reveal-item p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#d4af37]/20 to-[#d4af37]/5 border border-[#d4af37]/30 flex items-center justify-center text-[#f5d08a] shadow-inner">
                      <item.Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-[#a1a1a6]">
                      {isAr ? item.chipAr : item.chipEn}
                    </span>
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <h3 className="text-base font-bold text-[#f5f5f7]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#86868b] leading-relaxed">
                      {isAr ? item.descAr : item.descEn}
                    </p>
                  </div>
                </div>
                <div className="pt-5 mt-4 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-white/35">
                  <span>LEGENDS · VIP</span>
                  <span>{item.num}</span>
                </div>
              </VipSpotlightCard>
            ))}
          </div>

          {/* 3-Step Connected Architectural Timeline Card */}
          <VipSpotlightCard className="reveal-item p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/[0.07]">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#d4af37]">
                {isAr ? 'ONBOARDING FLOW · خطوات الانضمام في 3 دقائق' : '3 SIMPLE STEPS TO JOIN'}
              </div>
              <span className="text-xs text-[#86868b]">
                {isAr ? 'انضمام مجاني بالكامل بدون أي رسوم' : '100% Free Official Registration'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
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
                  titleAr: 'أرسل استمارة التقديم',
                  titleEn: 'Submit VIP Application',
                  descAr: 'أدخل بياناتك الأساسية بالأسفل ليتم تحويل طلبك فوراً لمكتب إدارة الوكالة.',
                  descEn: 'Complete your basic profile below to connect directly with our onboarding desk.',
                },
                {
                  step: '03',
                  titleAr: 'التوثيق واستلام النظام',
                  titleEn: 'Verify & Receive Brief',
                  descAr: 'يتواصل معك المشرف المختص لتوثيق حسابك وشرح نظام المستحقات والمكافآت الخاص بك.',
                  descEn: 'A supervisor activates your agency code and shares your private reward schedule.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-xs font-mono font-bold text-[#f5d08a] shrink-0">
                    {s.step}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-[#f5f5f7]">
                      {isAr ? s.titleAr : s.titleEn}
                    </h4>
                    <p className="text-xs text-[#86868b] leading-relaxed">
                      {isAr ? s.descAr : s.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </VipSpotlightCard>
        </div>
      </section>

      {/* =====================================================================
          5. CURATED CINEMA SHOWREEL CARDS (ON-DEMAND PLAYBACK)
         ===================================================================== */}
      <section id="showreel" className="py-16 sm:py-24 bg-[#050508] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="reveal-item max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'STUDIO HIGHLIGHTS · لمحات من الأساطير' : 'AGENCY SHOWREEL'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'أجواء النجاح داخل وكالة الأساطير.' : 'Inside the Legends Ecosystem.'}
            </h2>
          </div>

          <div className="reveal-item flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar">
            {SHOWREEL_VIDEOS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="vip-card group relative min-w-[240px] sm:min-w-0 snap-start aspect-[9/13.5] text-start flex flex-col justify-between p-4 cursor-pointer"
              >
                <img
                  src={vid.poster}
                  alt={isAr ? vid.titleAr : vid.titleEn}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/35" />

                <div className="relative z-10 flex items-center justify-between w-full">
                  <span className="px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[10px] font-semibold text-[#f5d08a]">
                    {isAr ? vid.tagAr : vid.tagEn}
                  </span>
                  <span className="text-[10px] font-mono text-white/60">EP·{vid.code}</span>
                </div>

                <div className="relative z-10 my-auto self-center w-12 h-12 rounded-full bg-white/90 group-hover:bg-white text-black flex items-center justify-center shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-5 h-5 fill-black ml-0.5" />
                </div>

                <div className="relative z-10 p-3 rounded-2xl bg-black/70 border border-white/10 space-y-0.5">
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
          5B. FAQ SECTION (EXCLUSIVE TO MAIN PAGE — ZERO DUPLICATION)
         ===================================================================== */}
      <section id="faq" className="py-16 sm:py-20 bg-[#000000] border-b border-white/[0.07]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="reveal-item text-center space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'FAQ · الأسئلة الشائعة' : 'FREQUENTLY ASKED QUESTIONS'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'أسئلة، بإجاباتها الواضحة.' : 'Questions, answered.'}
            </h2>
          </div>

          <div className="reveal-item space-y-3">
            {AGENCY_FAQS.map((faq, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#0b0c11] border border-white/[0.09] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    className="w-full p-4 sm:p-5 text-start flex items-center justify-between gap-3 cursor-pointer hover:bg-white/[0.02] transition"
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
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-[13px] text-[#a1a1a6] leading-relaxed border-t border-white/[0.06] pt-3">
                      {isAr ? faq.aAr : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. TACTILE VIP APPLICATION DESK & PORTAL TO DOWNLOAD/LINKS PAGE
         ===================================================================== */}
      <section id="apply" className="py-16 sm:py-24 bg-[#050508]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* APPLICATION CARD (7 COLS) */}
            <VipSpotlightCard className="reveal-item lg:col-span-7 p-6 sm:p-9">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                    {isAr ? 'OFFICIAL ONBOARDING · بوابة التسجيل المعتمدة' : 'DIRECT VIP APPLICATION'}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f7]">
                    {isAr ? 'قدّم طلب انضمامك لوكالة الأساطير' : 'Apply to Join Legends Agency'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#86868b]">
                    {isAr
                      ? 'التسجيل مجاني 100% للبالغين (+18). يقوم فريق الإدارة بمراجعة طلبك وتوضيح كافة الأنظمة والمكافآت مباشرة عبر الواتساب.'
                      : '100% free for adults (18+). Our management desk reviews your request and shares all reward tiers directly via WhatsApp.'}
                  </p>
                </div>

                <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                  {/* Tactile Platform Selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#d2d2d7]">
                      {isAr ? '1. اختر المنصة المطلوبة *' : '1. Select Platform *'}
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
                                  ? 'bg-[#d4af37]/15 border-[#d4af37] text-white shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                                  : 'bg-[#f5f5f7] text-black border-white shadow-md'
                                : 'bg-white/[0.03] border-white/[0.1] text-[#d2d2d7] hover:border-white/25'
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
                          ? 'ملاحظة: وكالتنا في بيجو لايف ستنطلق قريباً (لم نبدأ هناك بعد). إرسالك للطلب يحجز اسمك في قائمة الأولوية لإبلاغك فور الافتتاح.'
                          : 'Note: Our Bigo Live agency has not launched yet. Submitting reserves your spot on our priority notification waitlist.'}
                      </div>
                    )}
                  </div>

                  {/* Inputs */}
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
                        className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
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
                        className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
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
                        className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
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
                        className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  {/* Modern Tactile Segmented Experience Pills (Replaces outdated native <select>) */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-[#a1a1a6]">
                      {isAr ? 'مستوى الخبرة في البث المباشر' : 'Streaming Experience'}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {experienceOptions.map((exp, idx) => {
                        const active = experienceIdx === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setExperienceIdx(idx)}
                            className={`py-2.5 px-2 rounded-xl border text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
                              active
                                ? 'bg-white/[0.14] border-[#d4af37] text-white'
                                : 'bg-black/60 border-white/[0.09] text-[#86868b] hover:text-white'
                            }`}
                          >
                            {isAr ? exp.ar : exp.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'آيدي الحساب إن وجد (اختياري)' : 'App Account ID (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={accountId}
                      onChange={(e) => setAccountId(e.target.value)}
                      placeholder={isAr ? 'اختياري' : 'Optional'}
                      className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.11] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="vip-btn-shimmer w-full py-3.5 rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
                  >
                    <BrandIcons.WhatsApp className="w-4 h-4" />
                    <span>
                      {selectedPlatform === 'bigo'
                        ? isAr
                          ? 'إرسال طلب تسجيل الاهتمام المسبق (بيجو قريباً)'
                          : 'Submit Bigo Early Waitlist Request'
                        : isAr
                        ? 'إرسال الطلب والتواصل مع الإدارة عبر واتساب'
                        : 'Submit & Connect with Management on WhatsApp'}
                    </span>
                  </button>
                </form>
              </div>
            </VipSpotlightCard>

            {/* SIDE COLUMN: EXECUTIVE MANAGEMENT DESK & SOCIAL CHANNELS (5 COLS) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Direct Management Inquiry Card */}
              <VipSpotlightCard gold className="reveal-item p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/35 flex items-center justify-center shrink-0">
                      <BrandIcons.WhatsApp className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#f5f5f7]">
                        {isAr ? 'مكتب الإدارة والاستعلام المالي' : 'VIP Management & Rewards Desk'}
                      </h3>
                      <p className="text-xs text-[#a1a1a6]">
                        {isAr
                          ? 'تواصل خاص ومباشر للاستفسار عن أنظمة المكافآت والتوثيق'
                          : 'Private consultation on reward tiers & instant verification'}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/201069560025?text=${encodeURIComponent(
                      'السلام عليكم، أرغب في التواصل مع إدارة وكالة الأساطير للاستفسار عن الانضمام ونظام المكافآت المعتمد'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-2xl bg-[#25D366] hover:bg-[#22c35e] text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <BrandIcons.WhatsApp className="w-4 h-4" />
                    <span>{isAr ? 'تحدث مع الإدارة مباشرة (24/7)' : 'Message Management Desk'}</span>
                  </a>
                </div>
              </VipSpotlightCard>

              {/* Portal Card to Dedicated Download, Links, Team & QR Page (Zero Duplicate Link Grids!) */}
              <VipSpotlightCard className="reveal-item p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl overflow-hidden border border-white/15 p-0.5 bg-black shrink-0">
                        <BrandIcons.Tango className="w-full h-full rounded-xl" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#f5f5f7]">
                          {isAr ? 'صفحة التحميل والروابط الرسمية' : 'Download, Links & Admins Hub'}
                        </h3>
                        <p className="text-xs text-[#86868b]">
                          {isAr
                            ? 'تحميل تانجو (أندرويد وآيفون) + روابط السوشيال وحسابات الإداريين بالـ QR'
                            : 'Tango APK/iOS downloads, all social QR codes & admin profiles'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-semibold text-[#f5d08a] flex items-center gap-1.5 transition cursor-pointer shrink-0"
                      title="QR"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => switchView('tango')}
                    className="tango-glow-tab w-full py-3 px-4 rounded-2xl text-[#fff5db] text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-amber-300" />
                    <span>
                      {isAr
                        ? 'افتح صفحة التحميل والروابط وفريق الإدارة'
                        : 'Open Download, Links & Team Page'}
                    </span>
                  </button>
                </div>
              </VipSpotlightCard>
            </div>
          </div>
        </div>
      </section>
      </>
      )}

      {/* =====================================================================
          7. MINIMALIST EXECUTIVE FOOTER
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
              ? 'انضمام مجاني 100% · للبالغين (+18 فقط) · تُعتمد كافة الأنظمة عبر الإدارة'
              : '100% Free Onboarding · Adults 18+ Only'}
          </div>
        </div>
      </footer>

      {/* =====================================================================
          FLOATING WHATSAPP + LAZY-LOADED AI CONCIERGE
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
          ON-DEMAND LIGHTWEIGHT MODALS (ZERO FINANCIAL FIGURES EXPOSED)
         ===================================================================== */}
      {/* 1. XENA LIVE ACTIVITY LEVELS MODAL */}
      {xenaDetailsOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setXenaDetailsOpen(false)}
        >
          <div
            className="vip-card relative max-w-lg w-full p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/15">
                  <BrandIcons.Xena className="w-full h-full" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {isAr ? 'مستويات النشاط والتأهيل — زينا لايف' : 'Xena Live Activity Tiers'}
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
                  <div className="text-xs sm:text-sm font-bold text-[#f5d08a]">
                    {isAr ? tier.tAr : tier.tEn}
                  </div>
                  <div className="text-xs text-[#a1a1a6] mt-0.5">
                    {isAr ? tier.dAr : tier.dEn}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 text-xs text-[#f5d08a] flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'يتم توضيح تفاصيل التارجت والمكافآت مباشرة عبر إدارة الوكالة عند التسجيل.'
                  : 'Target and reward details are shared directly by Management upon registration.'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setXenaDetailsOpen(false);
                choosePlatformAndApply('xena');
              }}
              className="w-full py-3 rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-bold cursor-pointer"
            >
              {isAr ? 'قدّم الآن في زينا لايف' : 'Apply Now for Xena Live'}
            </button>
          </div>
        </div>
      )}

      {/* 2. OFFICIAL QR MODAL */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="vip-card relative max-w-sm w-full p-5 text-center space-y-3"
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

      {/* 3. YOUTUBE VIDEO MODAL (ON-DEMAND ONLY) */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="vip-card relative w-full max-w-sm overflow-hidden"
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
