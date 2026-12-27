import React, { useState, useEffect } from 'react';
import {
  Download,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Crown,
  Mail,
  MessageCircle,
  Copy,
  Check,
  X,
  ExternalLink,
  Maximize2,
} from 'lucide-react';
import { BrandIcons } from './BrandIcons';

// Exact Direct Tango Live Android APK URL & Version from legendsagency.app
const TANGO_ANDROID_APK_URL =
  'https://resources.tango.me/web/tango-Tango_APK-android-9.84.7-20261110232620-production-assemblefullrelease-all.apk';
const TANGO_APK_VERSION = '9.84.7';

// Exact Tango WhatsApp & Social Links from legendsagency.app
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

const EmailBlueIcon: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`${className} rounded-xl bg-[#3b82f6]/15 border border-[#3b82f6]/40 flex items-center justify-center text-[#60a5fa]`}
  >
    <Mail className="w-4 h-4" />
  </div>
);

interface ChannelItem {
  id: string;
  nameEn: string;
  nameAr: string;
  url: string;
  inIosModal: boolean;
  Icon: React.FC<{ className?: string }>;
}

const STAY_CONNECTED_CHANNELS: ChannelItem[] = [
  {
    id: 'instagram',
    nameEn: 'Instagram',
    nameAr: 'Instagram',
    url: 'https://www.instagram.com/legendsleegends/?hl=ar',
    inIosModal: true,
    Icon: BrandIcons.Instagram,
  },
  {
    id: 'facebook',
    nameEn: 'Facebook',
    nameAr: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61595009116087',
    inIosModal: true,
    Icon: BrandIcons.Facebook,
  },
  {
    id: 'whatsapp',
    nameEn: 'WhatsApp',
    nameAr: 'WhatsApp',
    url: TANGO_WHATSAPP_URL,
    inIosModal: true,
    Icon: BrandIcons.WhatsApp,
  },
  {
    id: 'snapchat',
    nameEn: 'Snapchat',
    nameAr: 'Snapchat',
    url: 'https://www.snapchat.com/add/legends-agencyt?share_id=4qWfME7YYNE&locale=ar-AE',
    inIosModal: true,
    Icon: CrispSnapchatIcon,
  },
  {
    id: 'tiktok',
    nameEn: 'TikTok',
    nameAr: 'TikTok',
    url: 'https://www.tiktok.com/@legends_agencyt',
    inIosModal: false,
    Icon: BrandIcons.TikTok,
  },
  {
    id: 'email',
    nameEn: 'Email',
    nameAr: 'Email',
    url: 'mailto:legends56272@gmail.com',
    inIosModal: false,
    Icon: EmailBlueIcon,
  },
];

interface AdminMember {
  id: string;
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  tangoUrl: string;
}

const LEGENDS_ADMINS: AdminMember[] = [
  {
    id: 'abdullah',
    nameEn: 'Abdullah',
    nameAr: 'Abdullah · عبدالله',
    roleEn: 'AGENCY OWNER',
    roleAr: 'مالك الوكالة',
    tangoUrl: 'https://www.tango.me/scHzDs-g7kXh_YS3L63g5Q',
  },
  {
    id: 'khaled',
    nameEn: 'Khaled',
    nameAr: 'Khaled · خالد',
    roleEn: 'AGENCY ADMIN',
    roleAr: 'إداري الوكالة',
    tangoUrl: 'https://www.tango.me/6jQJbsYPNaQvCRmp6Ik0_w',
  },
  {
    id: 'hussam',
    nameEn: 'Hussam',
    nameAr: 'Hussam · حسام',
    roleEn: 'AGENCY ADMIN',
    roleAr: 'إداري الوكالة',
    tangoUrl: 'https://www.tango.me/dDkE4h56QAn1T1rqzzgYKQ',
  },
  {
    id: 'jumali',
    nameEn: 'Jumali',
    nameAr: 'Jumali · جومالي',
    roleEn: 'AGENCY ADMIN',
    roleAr: 'إداري الوكالة',
    tangoUrl: 'https://www.tango.me/_ggOwoDaW_PfYPkU8V9ZIw',
  },
];

export function TangoHubPage({
  isAr,
  onBackToMain,
}: {
  isAr: boolean;
  onBackToMain: () => void;
}) {
  // Pre-generate crisp Blue-on-Obsidian QR codes for every card (just like legendsagency.app!)
  const [qrMap, setQrMap] = useState<Record<string, string>>({});

  // Modals matching legendsagency.app 1:1
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [enlargedQr, setEnlargedQr] = useState<{
    title: string;
    url: string;
    qrSrc: string;
  } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // "Join Legends Agency" 3-field quick invite modal state (verbatim from legendsagency.app)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    let mounted = true;
    const allUrls = [
      ...STAY_CONNECTED_CHANNELS.map((c) => c.url),
      ...LEGENDS_ADMINS.map((a) => a.tangoUrl),
    ];

    import('qrcode')
      .then(async (QRCode) => {
        const entries = await Promise.all(
          allUrls.map(async (u) => {
            const dataUrl = await QRCode.toDataURL(u, {
              width: 280,
              margin: 1,
              color: {
                dark: '#4f9cf9',
                light: '#060911',
              },
            });
            return [u, dataUrl] as const;
          })
        );
        if (mounted) {
          setQrMap(Object.fromEntries(entries));
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  const handleCopyLink = (url: string) => {
    navigator.clipboard?.writeText(url).then(() => {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    });
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `✨ Join Legends Agency — دعوة انضمام تانغو`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 الاسم: ${fullName}`,
      `📞 الهاتف: ${phone}`,
      email ? `✉️ البريد: ${email}` : '',
    ].filter(Boolean);

    window.open(
      `${TANGO_WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
    setJoinModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#05070c] text-[#f5f5f7] pt-20 sm:pt-24 pb-20 overflow-hidden">
      {/* =====================================================================
          VERBATIM BACKGROUND: SUBTLE SQUARE GRID + SWEEPING BLUE/CYAN ARC
         ===================================================================== */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundSize: '42px 42px',
          backgroundImage:
            'linear-gradient(to right, rgba(79,156,249,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(79,156,249,0.045) 1px, transparent 1px)',
        }}
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] rounded-[100%] border border-[#3b82f6]/25 opacity-70"
        style={{
          boxShadow: '0 0 140px rgba(59,130,246,0.18), inset 0 0 90px rgba(59,130,246,0.10)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">
        {/* Top Bar: Back to Main Agency Info Page + NOW RECRUITING */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToMain}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs font-semibold text-white/85 transition cursor-pointer"
          >
            {isAr ? <ChevronRight className="w-4 h-4 text-[#4f9cf9]" /> : <ChevronLeft className="w-4 h-4 text-[#4f9cf9]" />}
            <span>{isAr ? 'العودة للصفحة الرئيسية ومعلومات الوكالة' : 'Back to Main Agency Info'}</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/35 text-[11px] font-mono font-bold tracking-wider text-[#7eb8ff]">
            <span className="w-2 h-2 rounded-full bg-[#3b82f6] shadow-[0_0_10px_#3b82f6] animate-pulse" />
            <span>{isAr ? 'نوظف الآن · NOW RECRUITING' : 'NOW RECRUITING'}</span>
          </div>
        </div>

        {/* ===================================================================
            1. HERO SHOWCASE CARD + OFFICIAL TANGO DOWNLOAD BOX (VERBATIM)
           =================================================================== */}
        <section className="max-w-3xl mx-auto text-center space-y-7">
          {/* Top Emblem Showcase Card ("LEGENDS · LIVE") */}
          <div className="relative mx-auto max-w-md rounded-[28px] bg-gradient-to-b from-[#0b101b] to-[#060911] border border-white/[0.09] p-7 sm:p-9 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(59,130,246,0.1)]">
            <span className="absolute top-4 left-5 text-[10px] font-mono tracking-[0.22em] text-white/45 uppercase">
              LEGENDS · LIVE
            </span>
            <img
              src="/assets/legends_official_3d.webp"
              alt="Legends Agency logo"
              className="w-28 h-28 sm:w-36 sm:h-36 mx-auto object-contain drop-shadow-[0_12px_35px_rgba(59,130,246,0.3)]"
            />
            <span className="absolute bottom-4 right-5 w-2.5 h-2.5 rounded-full bg-[#3b82f6] shadow-[0_0_12px_#3b82f6]" />
          </div>

          {/* Official Badge */}
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[11px] font-mono tracking-[0.18em] uppercase text-[#60a5fa] font-bold">
              {isAr ? 'وكالة تانغو الرسمية' : 'OFFICIAL TANGO AGENCY'}
            </span>
          </div>

          {/* Headline with Blue Italic Serif Accent */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
            {isAr ? (
              <>
                حيث يصبح المبدعون{' '}
                <span className="font-serif italic text-[#4f9cf9]">أسطورة.</span>
              </>
            ) : (
              <>
                Where creators become{' '}
                <span className="font-serif italic font-normal text-[#4f9cf9]">legends.</span>
              </>
            )}
          </h1>

          {/* Primary Join CTA */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setJoinModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#3b82f6] hover:bg-[#4f9cf9] text-white text-sm font-bold flex items-center gap-2 shadow-[0_10px_35px_rgba(59,130,246,0.4)] transition cursor-pointer"
            >
              <span>{isAr ? 'انضم إلى الوكالة' : 'Join the Agency'}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Verbatim 2-Column Download Row (Android APK 9.84.7 + iOS iPhone/iPad) */}
          <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4 text-start">
            {/* Android Direct APK */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0a0e17] border border-white/[0.09] hover:border-[#3b82f6]/45 transition space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                Android
              </div>
              <a
                href={TANGO_ANDROID_APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-full bg-[#3b82f6] hover:bg-[#4f9cf9] text-white text-xs sm:text-sm font-bold flex items-center justify-between gap-2 shadow-[0_8px_25px_rgba(59,130,246,0.3)] transition"
              >
                <span className="flex items-center gap-2 truncate">
                  <Download className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {isAr ? 'تحميل تانغو للأندرويد' : 'Download Tango for Android'}
                  </span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/30 text-[10.5px] font-mono shrink-0">
                  {TANGO_APK_VERSION}
                </span>
              </a>
            </div>

            {/* iOS iPhone / iPad */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0a0e17] border border-white/[0.09] hover:border-white/25 transition space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                iOS · iPhone / iPad
              </div>
              <button
                type="button"
                onClick={() => setIosModalOpen(true)}
                className="w-full py-3 px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-white text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <BrandIcons.Apple className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'للآيفون؟ تواصل معنا' : 'iPhone? Contact us'}</span>
                </span>
                <MessageCircle className="w-4 h-4 text-[#4f9cf9] shrink-0" />
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. STAY CONNECTED — ALL 6 OFFICIAL LINKS + VISIBLE QR CODES ON CARDS
           =================================================================== */}
        <section id="connect" className="space-y-8">
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#4f9cf9]">
              {isAr ? 'ابقَ على تواصل · STAY CONNECTED' : 'STAY CONNECTED'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {isAr ? (
                <>
                  الرسائل مفتوحة.{' '}
                  <span className="font-serif italic text-[#4f9cf9]">اختر القناة.</span>
                </>
              ) : (
                <>
                  DMs open.{' '}
                  <span className="font-serif italic font-normal text-[#4f9cf9]">
                    Pick a channel.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {STAY_CONNECTED_CHANNELS.map((ch) => {
              const qrSrc = qrMap[ch.url];
              return (
                <div
                  key={ch.id}
                  className="rounded-2xl bg-[#090d16] border border-white/[0.09] hover:border-[#3b82f6]/45 p-4 flex flex-col justify-between space-y-4 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 min-w-0 group"
                    >
                      <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                        <ch.Icon className="w-full h-full" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate group-hover:text-[#4f9cf9] transition">
                          {isAr ? ch.nameAr : ch.nameEn}
                        </div>
                        <div className="text-[10px] font-mono text-[#4f9cf9] flex items-center gap-0.5">
                          <span>{isAr ? 'افتح' : 'OPEN'}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Visible Blue-on-Black QR Code Directly on Card (Click to Enlarge) */}
                  <button
                    type="button"
                    onClick={() =>
                      qrSrc &&
                      setEnlargedQr({
                        title: ch.nameEn,
                        url: ch.url,
                        qrSrc,
                      })
                    }
                    aria-label="Enlarge QR code"
                    className="group relative w-full aspect-square rounded-xl bg-[#060911] border border-[#3b82f6]/20 hover:border-[#4f9cf9]/60 p-2 flex items-center justify-center overflow-hidden cursor-pointer transition"
                  >
                    {qrSrc ? (
                      <img
                        src={qrSrc}
                        alt={`${ch.nameEn} QR`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-full rounded-lg bg-white/[0.02]" />
                    )}
                    <span className="absolute bottom-1.5 right-1.5 p-1 rounded-md bg-black/75 border border-white/15 text-[#4f9cf9] opacity-0 group-hover:opacity-100 transition">
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            3. THE TEAM — ALL 4 TANGO ADMINS + DIRECT LINKS + VISIBLE QR CODES
           =================================================================== */}
        <section id="team" className="space-y-8">
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#4f9cf9]">
              {isAr ? 'الفريق · THE TEAM' : 'THE TEAM'}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {isAr ? (
                <>
                  تعرف على إداريي{' '}
                  <span className="font-serif italic text-[#4f9cf9]">Legends.</span>
                </>
              ) : (
                <>
                  Meet the Legends{' '}
                  <span className="font-serif italic font-normal text-[#4f9cf9]">admins.</span>
                </>
              )}
            </h2>
            <p className="text-sm text-white/60">
              {isAr
                ? 'الأشخاص خلف الوكالة. تواصل معنا في أي وقت — نحن هنا من أجلك.'
                : "The people behind the agency. Reach out anytime — we're here for you."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEGENDS_ADMINS.map((admin) => {
              const qrSrc = qrMap[admin.tangoUrl];
              return (
                <div
                  key={admin.id}
                  className="rounded-2xl bg-[#090d16] border border-white/[0.09] hover:border-[#3b82f6]/45 p-5 flex flex-col justify-between space-y-5 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-xl bg-[#3b82f6]/15 border border-[#3b82f6]/35 flex items-center justify-center text-[#4f9cf9]">
                        <Crown className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">
                          {isAr ? admin.nameAr : admin.nameEn}
                        </h3>
                        <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#4f9cf9] mt-0.5">
                          {isAr ? admin.roleAr : admin.roleEn}
                        </div>
                      </div>
                    </div>

                    <a
                      href={admin.tangoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-[#3b82f6]/15 hover:bg-[#3b82f6] text-[#7eb8ff] hover:text-white border border-[#3b82f6]/30 text-[10.5px] font-bold flex items-center gap-1 transition shrink-0"
                    >
                      <span>Tango</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Visible Blue-on-Black QR Code Linking to Tango Admin Profile */}
                  <button
                    type="button"
                    onClick={() =>
                      qrSrc &&
                      setEnlargedQr({
                        title: isAr ? admin.nameAr : admin.nameEn,
                        url: admin.tangoUrl,
                        qrSrc,
                      })
                    }
                    aria-label="Enlarge QR code"
                    className="group relative w-full aspect-square max-w-[190px] mx-auto rounded-xl bg-[#060911] border border-[#3b82f6]/20 hover:border-[#4f9cf9]/60 p-2.5 flex items-center justify-center cursor-pointer transition"
                  >
                    {qrSrc ? (
                      <img
                        src={qrSrc}
                        alt={`${admin.nameEn} Tango QR`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-full rounded-lg bg-white/[0.02]" />
                    )}
                    <span className="absolute bottom-2 right-2 p-1.5 rounded-md bg-black/75 border border-white/15 text-[#4f9cf9] opacity-0 group-hover:opacity-100 transition">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            4. READY? BOTTOM CTA BANNER (VERBATIM)
           =================================================================== */}
        <section className="rounded-[28px] bg-gradient-to-b from-[#0b111e] to-[#060911] border border-[#3b82f6]/25 p-8 sm:p-12 text-center space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4f9cf9]">
            {isAr ? 'جاهز؟ · READY?' : 'READY?'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            {isAr ? (
              <>
                لحظتك <span className="font-serif italic text-[#4f9cf9]">تبدأ الآن.</span>
              </>
            ) : (
              <>
                Your moment{' '}
                <span className="font-serif italic font-normal text-[#4f9cf9]">starts now.</span>
              </>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-white/65 max-w-md mx-auto">
            {isAr
              ? 'نقرة واحدة. دعوة واحدة. فريق كامل خلف بثك القادم.'
              : 'One tap. One invite. A full team behind your next live stream.'}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setJoinModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#3b82f6] hover:bg-[#4f9cf9] text-white text-sm font-bold shadow-[0_10px_30px_rgba(59,130,246,0.35)] transition cursor-pointer"
            >
              {isAr ? 'احجز مكاني' : 'Claim my spot'}
            </button>
            <button
              type="button"
              onClick={onBackToMain}
              className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-white/85 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              {isAr ? 'معلومات ومزايا الوكالة بالرئيسية' : 'Agency Details on Main Page'}
            </button>
          </div>
        </section>
      </div>

      {/* =====================================================================
          MODAL 1: "JOIN LEGENDS AGENCY" (VERBATIM 3-FIELD PRIVATE INVITE MODAL)
         ===================================================================== */}
      {joinModalOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setJoinModalOpen(false)}
        >
          <div
            className="relative max-w-md w-full rounded-3xl bg-[#090d16] border border-white/15 p-6 sm:p-7 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setJoinModalOpen(false)}
              className="absolute top-5 left-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="text-xs font-mono text-[#4f9cf9]">
                {isAr ? 'كن أسطورة.' : 'Become a legend.'}
              </div>
              <h3 className="text-xl font-bold text-white">
                {isAr ? 'انضم إلى ليجندز' : 'Join Legends Agency'}
              </h3>
              <p className="text-xs text-white/60">
                {isAr
                  ? 'بيانات سريعة، ثم نفتح لك الدعوة الخاصة.'
                  : "Quick details — then we'll open your private invite."}
              </p>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-white/75 mb-1">
                  {isAr ? 'الاسم الكامل' : 'Full name'}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isAr ? 'اسمك' : 'Your name'}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#05070c] border border-white/15 focus:border-[#4f9cf9] text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/75 mb-1">
                  {isAr ? 'رقم الهاتف (مع رمز الدولة)' : 'Phone (with country code)'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 5xx xxx xxxx"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#05070c] border border-white/15 focus:border-[#4f9cf9] text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/75 mb-1">
                  {isAr ? 'البريد الإلكتروني (اختياري)' : 'Email (optional)'}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#05070c] border border-white/15 focus:border-[#4f9cf9] text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#3b82f6] hover:bg-[#4f9cf9] text-white text-sm font-bold shadow-lg transition cursor-pointer"
              >
                {isAr ? 'احصل على دعوتي' : 'Get my invite'}
              </button>
              <p className="text-[11px] text-center text-white/45">
                {isAr
                  ? 'بانضمامك فإنك توافق على تواصل فريق الإدارة معك.'
                  : 'By joining you agree to be contacted by our team.'}
              </p>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: "TANGO ON iOS" (VERBATIM 4 CHANNELS + QR CODES)
         ===================================================================== */}
      {iosModalOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setIosModalOpen(false)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl bg-[#090d16] border border-white/15 p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
                  <BrandIcons.Apple className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {isAr ? 'تانغو على iOS' : 'Tango on iOS'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIosModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              {isAr
                ? 'تواصل معنا عبر القناة اللي بتناسبك بخصوص تطبيق تانغو على الآيفون أو الآيباد.'
                : 'Contact us on your preferred social channel about Tango for iPhone or iPad.'}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {STAY_CONNECTED_CHANNELS.filter((c) => c.inIosModal).map((ch) => {
                const qrSrc = qrMap[ch.url];
                return (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-[#060911] hover:bg-white/[0.06] border border-white/10 hover:border-[#4f9cf9]/50 flex flex-col items-center text-center gap-2.5 transition"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md overflow-hidden">
                        <ch.Icon className="w-full h-full" />
                      </div>
                      <span className="text-xs font-bold text-white">{ch.nameEn}</span>
                    </div>
                    {qrSrc && (
                      <img
                        src={qrSrc}
                        alt={ch.nameEn}
                        className="w-28 h-28 object-contain rounded-lg border border-[#3b82f6]/20"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: "QR CODE" ENLARGE + DOWNLOAD + COPY LINK MODAL (VERBATIM)
         ===================================================================== */}
      {enlargedQr && (
        <div
          className="fixed inset-0 z-[125] bg-black/88 flex items-center justify-center p-4"
          onClick={() => {
            setEnlargedQr(null);
            setCopiedUrl(false);
          }}
        >
          <div
            className="relative max-w-sm w-full rounded-3xl bg-[#090d16] border border-white/15 p-6 text-center space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">{enlargedQr.title} · QR Code</h3>
              <button
                type="button"
                onClick={() => {
                  setEnlargedQr(null);
                  setCopiedUrl(false);
                }}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-60 h-60 mx-auto rounded-2xl bg-[#060911] border border-[#3b82f6]/30 p-3 flex items-center justify-center">
              <img
                src={enlargedQr.qrSrc}
                alt={enlargedQr.title}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <a
              href={enlargedQr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-[#7eb8ff] hover:underline truncate px-2"
            >
              {enlargedQr.url}
            </a>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={enlargedQr.qrSrc}
                download={`${enlargedQr.title.toLowerCase()}-qr.png`}
                className="py-2.5 px-3 rounded-xl bg-[#3b82f6] hover:bg-[#4f9cf9] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isAr ? 'تحميل QR' : 'Download'}</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyLink(enlargedQr.url)}
                className="py-2.5 px-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {copiedUrl ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedUrl ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ الرابط' : 'Copy link'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TangoHubPage;
