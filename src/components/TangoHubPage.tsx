import React, { useState, useEffect } from 'react';
import {
  Download,
  Smartphone,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Users,
  Award,
  Sparkles,
  QrCode,
  Copy,
  Check,
  X,
  Lock,
  Clock,
  CheckCircle2,
  Mail,
  Crown,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { BrandIcons } from './BrandIcons';

// Exact Direct Tango Live Android APK URL from legendsagency.app
const TANGO_ANDROID_APK_URL =
  'https://resources.tango.me/web/tango-Tango_APK-android-9.84.7-20261110232620-production-assemblefullrelease-all.apk';
const TANGO_APK_VERSION = '9.84.7';

// Official Tango Desk WhatsApp & Channels from legendsagency.app
const TANGO_WHATSAPP_URL = 'https://wa.me/447456068422';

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

const EmailCardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`${className} rounded-[22%] bg-gradient-to-br from-[#d4af37] to-[#8a6d1b] flex items-center justify-center text-black`}
  >
    <Mail className="w-4 h-4" />
  </div>
);

interface TangoChannelItem {
  id: string;
  nameAr: string;
  nameEn: string;
  url: string;
  inIosModal?: boolean;
  Icon: React.FC<{ className?: string }>;
}

const TANGO_SOCIAL_CHANNELS: TangoChannelItem[] = [
  {
    id: 'whatsapp',
    nameAr: 'واتساب تانجو',
    nameEn: 'WhatsApp',
    url: TANGO_WHATSAPP_URL,
    inIosModal: true,
    Icon: BrandIcons.WhatsApp,
  },
  {
    id: 'instagram',
    nameAr: 'انستجرام',
    nameEn: 'Instagram',
    url: 'https://www.instagram.com/legendsleegends/?hl=ar',
    inIosModal: true,
    Icon: BrandIcons.Instagram,
  },
  {
    id: 'snapchat',
    nameAr: 'سناب شات',
    nameEn: 'Snapchat',
    url: 'https://www.snapchat.com/add/legends-agencyt?share_id=4qWfME7YYNE&locale=ar-AE',
    inIosModal: true,
    Icon: CrispSnapchatIcon,
  },
  {
    id: 'facebook',
    nameAr: 'فيسبوك',
    nameEn: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61595009116087',
    inIosModal: true,
    Icon: BrandIcons.Facebook,
  },
  {
    id: 'tiktok',
    nameAr: 'تيك توك',
    nameEn: 'TikTok',
    url: 'https://www.tiktok.com/@legends_agencyt',
    inIosModal: false,
    Icon: BrandIcons.TikTok,
  },
  {
    id: 'email',
    nameAr: 'البريد الرسمي',
    nameEn: 'Email',
    url: 'mailto:legends56272@gmail.com',
    inIosModal: false,
    Icon: EmailCardIcon,
  },
];

interface TangoAdminMember {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  isOwner?: boolean;
  tangoUrl: string;
}

const TANGO_ADMINS: TangoAdminMember[] = [
  {
    id: 'abdullah',
    nameAr: 'عبدالله (Abdullah)',
    nameEn: 'Abdullah',
    roleAr: 'مالك الوكالة',
    roleEn: 'AGENCY OWNER',
    isOwner: true,
    tangoUrl: 'https://www.tango.me/scHzDs-g7kXh_YS3L63g5Q',
  },
  {
    id: 'khaled',
    nameAr: 'خالد (Khaled)',
    nameEn: 'Khaled',
    roleAr: 'إداري الوكالة',
    roleEn: 'AGENCY ADMIN',
    tangoUrl: 'https://www.tango.me/6jQJbsYPNaQvCRmp6Ik0_w',
  },
  {
    id: 'hussam',
    nameAr: 'حسام (Hussam)',
    nameEn: 'Hussam',
    roleAr: 'إداري الوكالة',
    roleEn: 'AGENCY ADMIN',
    tangoUrl: 'https://www.tango.me/dDkE4h56QAn1T1rqzzgYKQ',
  },
  {
    id: 'jumali',
    nameAr: 'جومالي (Jumali)',
    nameEn: 'Jumali',
    roleAr: 'إداري الوكالة',
    roleEn: 'AGENCY ADMIN',
    tangoUrl: 'https://www.tango.me/_ggOwoDaW_PfYPkU8V9ZIw',
  },
];

const WHY_TANGO_LEGENDS = [
  {
    num: '01',
    Icon: TrendingUp,
    titleAr: 'نسب وعوائد من الطراز الأول',
    titleEn: 'Top-Tier Revenue Splits',
    descAr:
      'نسب مشاركة متميزة ومكافآت قائمة على تحقيق الأهداف تضاعف ثمار مجهودك، وتُعرض تفاصيلها عبر الإدارة.',
    descEn:
      'Top-tier revenue splits and goal-based rewards tailored to multiply your effort, shared privately via Management.',
  },
  {
    num: '02',
    Icon: Award,
    titleAr: 'مكافآت شهرية منتظمة',
    titleEn: 'Monthly Active Bonuses',
    descAr:
      'كل مبدع نشط ومستمر يحصل على نظام مكافآت شهرية إضافية فوق عوائد تانجو الأساسية، في موعدها كل شهر.',
    descEn:
      'Every active broadcaster qualifies for monthly agency bonuses on top of standard Tango shares, settled on schedule.',
  },
  {
    num: '03',
    Icon: Sparkles,
    titleAr: 'إرشاد وتدريب شخصي',
    titleEn: 'Direct 1-on-1 Mentorship',
    descAr:
      'تعلّم مباشرة من أنجح مذيعي ومشرفي تانجو لايف؛ تدريب عملي حقيقي لتصدر البث وجذب الداعمين بدون حشو.',
    descEn:
      'Learn directly from top Tango broadcasters and supervisors. Practical live coaching with zero fluff.',
  },
  {
    num: '04',
    Icon: Headphones,
    titleAr: 'دعم بشري فوري 24/7',
    titleEn: '24/7 Human Support',
    descAr:
      'واجهت أي استفسار أو عائق أثناء البث؟ مشرف حقيقي من فريقنا يرد عليك خلال دقائق في أي توقيت.',
    descEn:
      'Need help mid-stream? A real human supervisor replies within minutes across any timezone.',
  },
  {
    num: '05',
    Icon: ShieldCheck,
    titleAr: 'حماية الحساب المباشرة',
    titleEn: 'Direct Account Protection',
    descAr:
      'خط تواصل مباشر مع شركاء وإدارة تانجو الرسمية لمعالجة أي مشكلة تقنية أو بلاغ طارئ بسرعة وأمان.',
    descEn:
      'Direct escalation channel with Tango partners so technical or account issues get resolved fast and clean.',
  },
  {
    num: '06',
    Icon: Users,
    titleAr: 'مجتمع عالمي من المبدعين',
    titleEn: 'Global Creator Family',
    descAr:
      'عائلة تضم أكثر من 3,000 مذيع ومبدع عبر الشرق الأوسط وأوروبا وآسيا والأمريكتين ينمون معاً.',
    descEn:
      'A supportive family of 3,000+ broadcasters across MENA, Europe, Asia, and the Americas.',
  },
];

const TANGO_FAQS = [
  {
    qAr: 'من يستطيع الانضمام لوكالة الأساطير في تانجو؟',
    qEn: 'Who can join Legends Agency on Tango?',
    aAr: 'أي مذيع أو صانع محتوى جاد (+18) على تانجو لايف — سواء كنت في بداية مشوارك وتبحث عن التوجيه الصحيح، أو مذيعاً محترفاً يطمح لأعلى المستويات. نرحب بالمبدعين من كافة الدول مع التركيز على الاستمرارية وجودة البث.',
    aEn: 'Any serious adult (18+) Tango Live broadcaster — from rising newcomers to established top streamers worldwide, focused on consistency and stream quality.',
  },
  {
    qAr: 'هل هناك أي تكلفة أو رسوم للانضمام؟',
    qEn: 'Is there any cost to join?',
    aAr: 'صفر رسوم. الانضمام لوكالة الأساطير وتوثيق حسابك والتدريب مجاني بالكامل 100%. نحن ننجح معاً؛ عندما ينمو بثك تنمو الوكالة.',
    aEn: 'Zero. Joining Legends Agency, account verification, and coaching are 100% free.',
  },
  {
    qAr: 'كيف يتم صرف المستحقات والمكافآت الشهرية؟',
    qEn: 'How do payouts and monthly bonuses work?',
    aAr: 'تُصرف حصتك الأساسية عبر تطبيق تانجو مباشرة وفق الجدول المعتمد للمنصة، بالإضافة إلى نظام المكافآت الشهرية الإضافية من الوكالة في نهاية كل شهر للملتزمين. يتم توضيح كافة القيم والتفاصيل المالية حصرياً عن طريق إدارة الوكالة.',
    aEn: 'Tango settles your standard share directly to your account, while monthly agency bonuses are settled on top at month-end. Exact financial schedules are disclosed privately by Management.',
  },
  {
    qAr: 'كيف أحمّل تطبيق تانجو على الأندرويد أو الآيفون؟',
    qEn: 'How do I download Tango on Android or iPhone?',
    aAr: 'لمستخدمي الأندرويد: اضغط على زر «تحميل تانجو للأندرويد (APK مباشر)» أعلى هذه الصفحة لتثبيت النسخة الرسمية الكاملة فوراً. ولمستخدمي الآيفون أو الآيباد (iOS): اضغط على زر «للآيفون؟ تواصل معنا» ليرسل لك فريقنا خطوات التحميل والتفعيل الفورية.',
    aEn: 'For Android: tap the Direct APK Download button at the top of this page. For iPhone/iPad (iOS): tap "iPhone? Contact us" and our team will guide you immediately.',
  },
  {
    qAr: 'ما مدة الاتفاق مع الوكالة؟',
    qEn: 'How long is the agreement?',
    aAr: 'مرن وواضح بدون قيود معقدة؛ نحن نحافظ على مبدعينا لأنهم يلمسون الفرق ويرغبون بالاستمرار معنا، وليس لأنهم مجبرون.',
    aEn: 'Flexible and transparent — creators stay with Legends because of real support and growth, not harsh lock-ins.',
  },
];

const FIXED_TIERS = [
  {
    code: 'TIER · 01',
    stars: 1,
    titleAr: 'المستوى الأول — الانطلاق',
    titleEn: 'Level 01 — Foundation',
    hoursAr: '90 ساعة بث شهرياً',
    hoursEn: '90 Broadcast Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Days',
    pct: 45,
  },
  {
    code: 'TIER · 02',
    stars: 2,
    titleAr: 'المستوى الثاني — الاحتراف',
    titleEn: 'Level 02 — Advanced',
    hoursAr: '150 ساعة بث شهرياً',
    hoursEn: '150 Broadcast Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Days',
    pct: 75,
  },
  {
    code: 'TIER · 03 VIP',
    stars: 3,
    titleAr: 'المستوى الثالث — نخبة الأساطير VIP',
    titleEn: 'Level 03 — VIP Elite',
    hoursAr: '200 ساعة بث شهرياً',
    hoursEn: '200 Broadcast Hours / Month',
    daysAr: 'حد أدنى 20 يوم بث نشط',
    daysEn: 'Min. 20 Active Days',
    pct: 100,
  },
];

const SpotlightBox: React.FC<{
  children: React.ReactNode;
  className?: string;
  gold?: boolean;
}> = ({ children, className = '', gold = false }) => {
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
        className={`pointer-events-none absolute top-0 inset-x-8 h-[1px] ${
          gold
            ? 'bg-gradient-to-r from-transparent via-[#f5d08a]/65 to-transparent'
            : 'bg-gradient-to-r from-transparent via-white/25 to-transparent'
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export function TangoHubPage({
  isAr,
  onBackToMain,
}: {
  isAr: boolean;
  onBackToMain: () => void;
}) {
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Discreet Fixed Rewards Vault (collapsed by default, management-only financials)
  const [vaultOpen, setVaultOpen] = useState(false);
  const [tierIdx, setTierIdx] = useState(2);

  // Dynamic QR Modal State (for any Admin Tango Profile or Social Channel)
  const [qrTarget, setQrTarget] = useState<{
    title: string;
    subtitle: string;
    url: string;
  } | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Private Invite Form State
  const [inviteName, setInviteName] = useState('');
  const [invitePhone, setInvitePhone] = useState('');
  const [inviteTangoLink, setInviteTangoLink] = useState('');
  const [inviteDevice, setInviteDevice] = useState<'android' | 'ios'>('android');

  // Generate crisp Gold-on-Obsidian QR code dynamically only when QR modal opens
  useEffect(() => {
    let active = true;
    if (!qrTarget) {
      setQrDataUrl('');
      setCopiedUrl(false);
      return;
    }
    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(qrTarget.url, {
          width: 360,
          margin: 2,
          color: {
            dark: '#f5d08a',
            light: '#090a0f',
          },
        })
      )
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [qrTarget]);

  const handleCopyLink = (url: string) => {
    navigator.clipboard?.writeText(url).then(() => {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    });
  };

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrivateInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `✨ طلب دعوة انضمام خاصة — وكالة الأساطير الرسمية (Tango Live)`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 الاسم: ${inviteName || 'غير محدد'}`,
      `📞 رقم الهاتف / الواتساب: ${invitePhone || 'غير محدد'}`,
      `📱 نوع الجهاز: ${inviteDevice === 'android' ? 'Android (أندرويد)' : 'iPhone / iPad (iOS)'}`,
      inviteTangoLink ? `🔗 رابط حساب تانجو: ${inviteTangoLink}` : '',
    ].filter(Boolean);

    window.open(
      `${TANGO_WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const currentTier = FIXED_TIERS[tierIdx] || FIXED_TIERS[0];

  return (
    <div className="pt-20 sm:pt-24 pb-16 min-h-screen bg-[#000000] text-[#f5f5f7]">
      {/* =====================================================================
          TOP CONTEXT BAR: BACK TO MAIN SITE + LIVE RECRUITING BADGE
         ===================================================================== */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <button
            type="button"
            onClick={onBackToMain}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.12] text-xs font-semibold text-[#f5f5f7] transition cursor-pointer"
          >
            {isAr ? <ChevronRight className="w-4 h-4 text-[#d4af37]" /> : <ChevronLeft className="w-4 h-4 text-[#d4af37]" />}
            <span>{isAr ? 'العودة للصفحة الرئيسية للوكالة' : 'Back to Main Agency Page'}</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-bold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{isAr ? 'نوظف الآن · وكالة تانجو الرسمية' : 'NOW RECRUITING · OFFICIAL TANGO AGENCY'}</span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          1. HERO & OFFICIAL TANGO DOWNLOAD CENTER (ANDROID APK + iOS SUPPORT)
         ===================================================================== */}
      <section className="relative pb-14 sm:pb-20 border-b border-white/[0.07] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 vip-arch-grid opacity-80" />
        <div
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.16) 0%, rgba(212,175,55,0.14) 45%, transparent 75%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          {/* Center Hero Title & Emblem */}
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-3 p-2 pr-4 pl-4 rounded-full bg-white/[0.05] border border-white/[0.12]">
              <div className="w-7 h-7 rounded-lg overflow-hidden">
                <BrandIcons.Tango className="w-full h-full" />
              </div>
              <span className="text-xs font-bold text-[#f5d08a]">
                {isAr ? 'مركز تحميل Tango Live الرسمي · وكالة الأساطير' : 'Official Tango Live Download & Agency Hub'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#f5f5f7]">
              <span className="block">
                {isAr ? 'حيث يصبح المبدعون ' : 'Where creators become '}
                <span className="bg-gradient-to-r from-[#fff3d6] via-[#d4af37] to-[#f472b6] bg-clip-text text-transparent">
                  {isAr ? 'أسطورة.' : 'legends.'}
                </span>
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-[#a1a1a6] max-w-2xl mx-auto leading-relaxed">
              {isAr
                ? 'وكالة بث مباشر نخبوية على تانجو، مبنية للمذيعين الجادين. حمّل النسخة الرسمية المعتمدة للتطبيق، واحصل على دعوتك الخاصة مع نظام مكافآت شهرية وإرشاد شخصي 24/7.'
                : 'An elite Tango live-streaming agency built for serious broadcasters. Download the official broadcaster release, claim your private invite, and unlock monthly rewards & 24/7 mentorship.'}
            </p>
          </div>

          {/* DUAL OFFICIAL DOWNLOAD CARDS (ANDROID DIRECT APK + iOS CONCIERGE) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* ANDROID DIRECT APK DOWNLOAD CARD */}
            <SpotlightBox gold className="p-6 sm:p-7">
              <div className="h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-bold text-emerald-300">
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Android · أندرويد</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.07] border border-white/[0.12] text-[11px] font-mono font-bold text-[#f5d08a]">
                      v{TANGO_APK_VERSION}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/20 p-0.5 bg-black shrink-0 shadow-lg">
                      <BrandIcons.Tango className="w-full h-full rounded-xl" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-white">
                        {isAr ? 'تحميل تانجو للأندرويد' : 'Download Tango for Android'}
                      </h2>
                      <p className="text-xs text-[#a1a1a6] mt-0.5">
                        {isAr
                          ? 'ملف APK الرسمي الكامل والمعتمد للبث المباشر'
                          : 'Official full production APK directly from Tango servers'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-black/55 border border-white/[0.07] text-[11.5px] text-[#d2d2d7] leading-relaxed">
                    {isAr
                      ? '• نسخة المذيعين الرسمية المحدثة بتحميل مباشر وسريع لجميع هواتف الأندرويد.'
                      : '• Direct official broadcaster release compatible with all Android devices.'}
                  </div>
                </div>

                <a
                  href={TANGO_ANDROID_APK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vip-btn-shimmer w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#fff3d6] via-[#e5c158] to-[#d4af37] hover:brightness-105 text-black text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>
                    {isAr
                      ? `تحميل تانجو للأندرويد (${TANGO_APK_VERSION})`
                      : `Download Tango APK (${TANGO_APK_VERSION})`}
                  </span>
                </a>
              </div>
            </SpotlightBox>

            {/* iOS (iPHONE / iPAD) DOWNLOAD & ACTIVATION CARD */}
            <SpotlightBox className="p-6 sm:p-7">
              <div className="h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] border border-white/[0.15] text-[11px] font-bold text-white">
                      <BrandIcons.Apple className="w-3.5 h-3.5" />
                      <span>iOS · iPhone / iPad</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.1] text-[11px] font-mono text-[#a1a1a6]">
                      VIP DESK
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-white/15 to-white/5 border border-white/20 flex items-center justify-center text-white shrink-0 shadow-lg">
                      <BrandIcons.Apple className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-white">
                        {isAr ? 'تطبيق تانجو للآيفون والآيباد' : 'Tango for iPhone & iPad'}
                      </h2>
                      <p className="text-xs text-[#a1a1a6] mt-0.5">
                        {isAr
                          ? 'تواصل مع فريقنا لتزويدك بطريقة التحميل والتفعيل على iOS'
                          : 'Connect with our team for direct iOS download & setup guidance'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-black/55 border border-white/[0.07] text-[11.5px] text-[#d2d2d7] leading-relaxed">
                    {isAr
                      ? '• لمستخدمي أجهزة Apple، يرسل لك مشرفو الوكالة رابط وطريقة التثبيت المحدثة فوراً.'
                      : '• Our supervisors provide instant iPhone/iPad installation support on your preferred app.'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIosModalOpen(true)}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? 'للآيفون؟ تواصل معنا للتحميل' : 'iPhone? Contact Us Now'}</span>
                </button>
              </div>
            </SpotlightBox>
          </div>

          {/* Quick Action Strip + 3 Stats */}
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToId('tango-invite-form')}
                className="px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.16] text-xs sm:text-sm font-bold text-white flex items-center gap-2 transition cursor-pointer"
              >
                <span>{isAr ? 'احصل على دعوة الانضمام للوكالة' : 'Claim Private Agency Invite'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#d4af37]" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('tango-admins')}
                className="px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] text-xs sm:text-sm font-semibold text-[#d2d2d7] transition cursor-pointer"
              >
                {isAr ? 'تعرّف على إداريي تانجو ↓' : 'Meet Tango Admins ↓'}
              </button>
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-4 sm:p-5 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">+3,000</div>
                <div className="text-[11px] sm:text-xs text-[#86868b] mt-0.5">
                  {isAr ? 'مبدع ومذيع نشط' : 'ACTIVE CREATORS'}
                </div>
              </div>
              <div className="border-x border-white/[0.08] px-2">
                <div className="text-xl sm:text-2xl font-extrabold text-[#f5d08a]">+1M</div>
                <div className="text-[11px] sm:text-xs text-[#86868b] mt-0.5">
                  {isAr ? 'ساعة بث مباشر' : 'LIVE HOURS'}
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">24/7</div>
                <div className="text-[11px] sm:text-xs text-[#86868b] mt-0.5">
                  {isAr ? 'دعم بشري فوري' : 'HUMAN SUPPORT'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY LEGENDS ON TANGO (6 MODERN SPOTLIGHT CARDS + DISCREET VAULT)
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-[#050508] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'WHY LEGENDS · لماذا الأساطير' : 'WHY LEGENDS'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr
                ? 'صُممت للمبدعين الذين لم يعودوا يقبلون بالقليل.'
                : 'Built for creators who are done settling.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b]">
              {isAr
                ? 'ستة أسباب تجعل نخبة صناع المحتوى على تانجو يختارون وكالة الأساطير.'
                : 'Six reasons top Tango creators choose Legends over everyone else.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_TANGO_LEGENDS.map((item) => (
              <SpotlightBox key={item.num} className="p-6">
                <div className="h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[#f5d08a]">
                        <item.Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-white/35">{item.num}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#f5f5f7]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#86868b] leading-relaxed">
                      {isAr ? item.descAr : item.descEn}
                    </p>
                  </div>
                </div>
              </SpotlightBox>
            ))}
          </div>

          {/* Discreet Collapsible Fixed System & Rewards Vault (Zero Public Dollars) */}
          <SpotlightBox gold className="p-5 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#f5d08a] shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#e5c158]">
                    {isAr ? 'PRIVATE REWARDS VAULT · نظام الثابت والمكافآت' : 'CONFIDENTIAL REWARDS SYSTEM'}
                  </span>
                  <h3 className="text-base sm:text-xl font-bold text-[#f5f5f7] mt-0.5">
                    {isAr
                      ? 'مستويات الالتزام الشهري ونظام المكافآت الإضافية'
                      : 'Monthly Activity Levels & Extra Bonus Eligibility'}
                  </h3>
                  <p className="text-xs text-[#a1a1a6] mt-0.5">
                    {isAr
                      ? 'اضغط لاستعراض شروط الساعات الشهرية — يتم عرض القيم المالية حصرياً عبر إدارة الوكالة.'
                      : 'Expand to view monthly hour milestones — payout amounts are disclosed strictly via Management.'}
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
                      ? 'إخفاء المستويات'
                      : 'Hide Levels'
                    : isAr
                    ? 'عرض مستويات وشروط النظام'
                    : 'View Activity Levels'}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    vaultOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {vaultOpen && (
              <div className="mt-6 pt-6 border-t border-white/[0.09] space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex p-1 rounded-2xl bg-black/70 border border-white/[0.1] gap-1">
                    {FIXED_TIERS.map((t, i) => (
                      <button
                        key={t.code}
                        type="button"
                        onClick={() => setTierIdx(i)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                          tierIdx === i
                            ? 'bg-gradient-to-r from-[#fff3d6] to-[#d4af37] text-black'
                            : 'text-[#a1a1a6] hover:text-white'
                        }`}
                      >
                        {isAr ? `المستوى 0${i + 1}` : `Level 0${i + 1}`}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-[#a1a1a6] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>
                      {isAr
                        ? 'شهر واحد وقابل للتمديد حتى 3 أشهر'
                        : '1 Month Contract (Renewable up to 3 Months)'}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 p-5 rounded-2xl bg-black/65 border border-white/[0.08] space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-white">
                        {isAr ? currentTier.titleAr : currentTier.titleEn}
                      </h4>
                      <span className="text-xs font-mono text-[#d4af37]">{currentTier.code}</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#a1a1a6]">
                          {isAr ? 'هدف الساعات الشهري' : 'Monthly Hours'}
                        </span>
                        <span className="font-bold text-white">
                          {isAr ? currentTier.hoursAr : currentTier.hoursEn}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/[0.07] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#fff0c2] transition-all duration-500"
                          style={{ width: `${currentTier.pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#d2d2d7]">
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                        <span>{isAr ? currentTier.daysAr : currentTier.daysEn}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                        <span>
                          {isAr ? 'ممنوع الكتم أو إغلاق الكاميرا' : 'No muting or camera off'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-5 rounded-2xl bg-black/75 border border-[#d4af37]/35 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[10.5px] font-bold text-[#f5d08a]">
                          <Lock className="w-3 h-3" />
                          <span>{isAr ? 'يُعرض عبر الإدارة' : 'Via Management'}</span>
                        </span>
                        <span className="text-sm text-[#d4af37]">
                          {'★'.repeat(currentTier.stars)}
                          {'☆'.repeat(3 - currentTier.stars)}
                        </span>
                      </div>
                      <p className="text-xs text-[#a1a1a6] leading-relaxed pt-1">
                        {isAr
                          ? 'تُصرف المكافأة الشهرية الإضافية مع النسبة بنهاية كل شهر. لمعرفة القيمة المالية المخصصة لهذا المستوى، تواصل مباشرة مع إدارة تانجو.'
                          : 'Monthly rewards settle at month-end alongside your share. Contact Tango Management directly for exact payout figures.'}
                      </p>
                    </div>
                    <a
                      href={`${TANGO_WHATSAPP_URL}?text=${encodeURIComponent(
                        `السلام عليكم، أرغب في الاستفسار من إدارة تانجو عن تفاصيل ومستحقات (${currentTier.titleAr}) في نظام الثابت.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold flex items-center justify-center gap-2 transition"
                    >
                      <BrandIcons.WhatsApp className="w-4 h-4" />
                      <span>{isAr ? 'استعلم عن المكافأة من الإدارة' : 'Ask Management on WhatsApp'}</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </SpotlightBox>
        </div>
      </section>

      {/* =====================================================================
          3. MEET THE TANGO ADMINS (4 OFFICIAL TANGO PROFILES + LIVE QR CODES)
         ===================================================================== */}
      <section id="tango-admins" className="py-16 sm:py-20 bg-[#000000] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'THE TEAM · فريق إدارة تانجو' : 'THE TANGO TEAM'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'تعرّف على إداريي وكالة الأساطير في تانجو.' : 'Meet the Legends Tango Admins.'}
            </h2>
            <p className="text-sm sm:text-base text-[#86868b]">
              {isAr
                ? 'الأشخاص خلف نجاح المذيعين في الوكالة — افتح الحساب الرسمي مباشرة في تانجو أو امسح رمز الـ QR للتواصل.'
                : 'The people behind the agency. Open their official Tango profile directly or scan their QR code anytime.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TANGO_ADMINS.map((admin) => (
              <SpotlightBox key={admin.id} gold={Boolean(admin.isOwner)} className="p-6">
                <div className="h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${
                          admin.isOwner
                            ? 'bg-[#d4af37]/20 border-[#d4af37]/50 text-[#f5d08a]'
                            : 'bg-white/[0.05] border-white/[0.12] text-[#e5c158]'
                        }`}
                      >
                        <Crown className="w-5 h-5" />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setQrTarget({
                            title: isAr ? admin.nameAr : admin.nameEn,
                            subtitle: isAr ? `${admin.roleAr} · حساب تانجو` : `${admin.roleEn} · Tango Profile`,
                            url: admin.tangoUrl,
                          })
                        }
                        className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.12] text-[#f5d08a] transition cursor-pointer"
                        title={isAr ? 'عرض رمز QR لحساب تانجو' : 'Show Tango Profile QR'}
                      >
                        <QrCode className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#d4af37]">
                        {isAr ? admin.roleAr : admin.roleEn}
                      </div>
                      <h3 className="text-lg font-bold text-white mt-0.5">
                        {isAr ? admin.nameAr : admin.nameEn}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={admin.tangoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-3.5 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      <span>{isAr ? 'فتح الحساب في تانجو' : 'Open Tango Profile'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setQrTarget({
                          title: isAr ? admin.nameAr : admin.nameEn,
                          subtitle: isAr ? `${admin.roleAr} · حساب تانجو` : `${admin.roleEn} · Tango Profile`,
                          url: admin.tangoUrl,
                        })
                      }
                      className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-[11px] font-semibold text-[#d2d2d7] flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>{isAr ? 'تكبير QR أو نسخ الرابط' : 'QR Code & Copy Link'}</span>
                    </button>
                  </div>
                </div>
              </SpotlightBox>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. STAY CONNECTED — TANGO DEDICATED CHANNELS (WITH QR SUPPORT)
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-[#050508] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {isAr ? 'STAY CONNECTED · ابقَ على تواصل' : 'STAY CONNECTED'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f5f5f7]">
              {isAr ? 'الرسائل مفتوحة. اختر قناتك المفضلة.' : 'DMs open. Pick a channel.'}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TANGO_SOCIAL_CHANNELS.map((ch) => (
              <SpotlightBox key={ch.id} className="p-4">
                <div className="h-full flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center">
                      <ch.Icon className="w-full h-full" />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setQrTarget({
                          title: isAr ? ch.nameAr : ch.nameEn,
                          subtitle: 'Legends Tango Official Channel',
                          url: ch.url,
                        })
                      }
                      className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] text-[#d4af37] transition cursor-pointer"
                      title="QR Code"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white">
                      {isAr ? ch.nameAr : ch.nameEn}
                    </div>
                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#f5d08a] hover:underline"
                    >
                      <span>{isAr ? 'افتح الآن' : 'OPEN'}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </SpotlightBox>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FAQ ACCORDION + PRIVATE TANGO INVITE FORM
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-[#000000]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* FAQ Column (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                {isAr ? 'FAQ · الأسئلة الشائعة' : 'FREQUENTLY ASKED QUESTIONS'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f7]">
                {isAr ? 'أسئلة تهمك، بإجابات واضحة.' : 'Questions, answered.'}
              </h2>
            </div>

            <div className="space-y-3">
              {TANGO_FAQS.map((faq, idx) => {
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

          {/* Private Tango Invite Form Column (6 Cols) */}
          <div id="tango-invite-form" className="lg:col-span-6">
            <SpotlightBox gold className="p-6 sm:p-8">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#e5c158]">
                    {isAr ? 'READY? · لحظتك تبدأ الآن' : 'CLAIM YOUR SPOT'}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {isAr ? 'احصل على دعوتك الخاصة في تانجو' : 'Get Your Private Tango Invite'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#a1a1a6]">
                    {isAr
                      ? 'نقرة واحدة، دعوة رسمية واحدة، وفريق إدارة كامل خلف بثك القادم.'
                      : 'One tap. One official invite. A full team behind your next live stream.'}
                  </p>
                </div>

                <form onSubmit={handlePrivateInviteSubmit} className="space-y-4">
                  {/* Device Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[#d2d2d7]">
                      {isAr ? 'نوع جهازك' : 'Your Device'}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setInviteDevice('android')}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                          inviteDevice === 'android'
                            ? 'bg-[#f5f5f7] text-black border-white'
                            : 'bg-black/60 border-white/[0.1] text-[#a1a1a6]'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>Android</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setInviteDevice('ios')}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                          inviteDevice === 'ios'
                            ? 'bg-[#f5f5f7] text-black border-white'
                            : 'bg-black/60 border-white/[0.1] text-[#a1a1a6]'
                        }`}
                      >
                        <BrandIcons.Apple className="w-4 h-4" />
                        <span>iPhone / iPad</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={inviteName}
                      onChange={(e) => setInviteName(e.target.value)}
                      placeholder={isAr ? 'اسمك أو لقبك في البث' : 'Your name'}
                      className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'رقم الهاتف / الواتساب (مع رمز الدولة) *' : 'Phone / WhatsApp (with country code) *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={invitePhone}
                      onChange={(e) => setInvitePhone(e.target.value)}
                      placeholder="+966 5xx xxx xxxx"
                      className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                      {isAr ? 'رابط ملفك في تانجو إن وجد (اختياري)' : 'Tango Profile Link (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={inviteTangoLink}
                      onChange={(e) => setInviteTangoLink(e.target.value)}
                      placeholder="https://www.tango.me/..."
                      className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/[0.12] focus:border-[#d4af37] text-sm text-white placeholder:text-white/30 focus:outline-none transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="vip-btn-shimmer w-full py-3.5 rounded-2xl bg-[#f5f5f7] hover:bg-white text-black text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
                  >
                    <BrandIcons.WhatsApp className="w-4 h-4" />
                    <span>{isAr ? 'احصل على دعوتي الخاصة الآن' : 'Get My Private Invite'}</span>
                  </button>
                </form>
              </div>
            </SpotlightBox>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MODAL 1: TANGO ON iOS (iPHONE / iPAD) CONCIERGE MODAL
         ===================================================================== */}
      {iosModalOpen && (
        <div
          className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setIosModalOpen(false)}
        >
          <div
            className="vip-card relative max-w-md w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
                  <BrandIcons.Apple className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {isAr ? 'تانجو على الآيفون والآيباد (iOS)' : 'Tango on iPhone & iPad'}
                  </h3>
                  <p className="text-xs text-[#86868b]">Legends Tango VIP Support</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIosModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#d2d2d7] leading-relaxed">
              {isAr
                ? 'تواصل معنا عبر القناة التي تناسبك بالأسفل ليقوم مشرفو تانجو بتزويدك برابط التحميل والتفعيل الخاص بأجهزة الآيفون والآيباد فوراً:'
                : 'Contact us on your preferred channel below for immediate Tango iPhone / iPad download and onboarding assistance:'}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {TANGO_SOCIAL_CHANNELS.filter((c) => c.inIosModal).map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] flex items-center gap-3 transition"
                >
                  <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                    <ch.Icon className="w-full h-full" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {isAr ? ch.nameAr : ch.nameEn}
                    </div>
                    <div className="text-[10px] text-[#f5d08a]">{isAr ? 'تواصل الآن' : 'Chat'}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: DYNAMIC QR CODE + DOWNLOAD PNG + COPY LINK MODAL
         ===================================================================== */}
      {qrTarget && (
        <div
          className="fixed inset-0 z-[115] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setQrTarget(null)}
        >
          <div
            className="vip-card relative max-w-sm w-full p-6 text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrTarget(null)}
              className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pt-1">
              <div className="text-[11px] font-mono text-[#d4af37]">{qrTarget.subtitle}</div>
              <h3 className="text-base font-bold text-white mt-0.5">{qrTarget.title}</h3>
            </div>

            <div className="w-56 h-56 mx-auto rounded-2xl bg-[#090a0f] border border-[#d4af37]/35 p-3 flex items-center justify-center">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt={qrTarget.title} className="w-full h-full object-contain rounded-xl" />
              ) : (
                <div className="text-xs text-[#86868b]">...</div>
              )}
            </div>

            <a
              href={qrTarget.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[11px] text-[#a1a1a6] hover:text-white truncate px-2 underline"
            >
              {qrTarget.url}
            </a>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleCopyLink(qrTarget.url)}
                className="py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-bold text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ الرابط' : 'Copy Link'}</span>
              </button>

              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download={`legends-tango-qr.png`}
                  className="py-2.5 px-3 rounded-xl bg-[#f5f5f7] hover:bg-white text-black text-xs font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isAr ? 'حفظ QR' : 'Download'}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TangoHubPage;
