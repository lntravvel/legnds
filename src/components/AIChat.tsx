import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Trash2, Sparkles, User, MessageCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const OPENROUTER_API_KEY =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_OPENROUTER_API_KEY || '';

const SYSTEM_PROMPT = `أنت المساعد الذكي الرسمي لوكالة الأساطير (Legends Agency — صناعة نجوم البث المباشر).
وكالة الأساطير هي الوكيل الرسمي المعتمد لإدارة وتوثيق وتأهيل صناع المحتوى والمذيعين البالغين (18+).

أسلوبك وقواعدك الصارمة:
- لبق، مختصر، واضح، وفخم (VIP)، وتجيب بنفس لغة المستخدم (عربي أو إنجليزي).
- قاعدة سرية صارمة جداً: يمنع منعاً باتاً ذكر أي مبالغ مالية أو أرقام بالدولار أو أسعار أو رواتب محددة. إذا سأل المستخدم عن قيمة المكافأة أو الراتب أو الفلوس، وضّح له بأسلوب راقٍ أن الوكالة توفر نظام مكافآت ثابتة إضافية مع النسبة الشهرية على 3 مستويات التزام، وأن عرض القيم والتفاصيل المالية يتم حصرياً وبشكل خاص عن طريق إدارة الوكالة عبر الواتساب حفاظاً على خصوصية العقود الرسمية.

المعلومات المعتمدة للمنصات حالياً:
1. تطبيق تانجو لايف (Tango Live) — [متاح التقديم والتفعيل الفوري الآن]:
   - يوجد أعلى الموقع تبويب مضيء بارز باسم «تحميل تانجو» (أو الرابط /tango) يحتوي على مركز تحميل تانجو الرسمي: تحميل ملف APK الرسمي المباشر للأندرويد (الإصدار 9.84.7)، دعم التحميل والتفعيل لأجهزة الآيفون والآيباد (iOS)، وحسابات ورموز QR لإداريي تانجو في الوكالة: عبدالله (مالك الوكالة)، خالد، حسام، وجومالي.
   - يتوفر نظام الثابت والمكافأة الشهرية (شهر واحد وقابل للتمديد حتى 3 أشهر) على 3 مستويات نشاط:
     * المستوى الأول: 90 ساعة بث شهرياً (حد أدنى 20 يوم نشط).
     * المستوى الثاني: 150 ساعة بث شهرياً (حد أدنى 20 يوم نشط).
     * المستوى الثالث VIP: 200 ساعة بث شهرياً (حد أدنى 20 يوم نشط).
   - شروط الاستحقاق: ممنوع الكتم أو إغلاق الكاميرا أثناء البث، وتصرف المستحقات بنهاية الشهر، وتُعرض القيمة المالية لكل مستوى حصرياً عبر إدارة الوكالة.

2. تطبيق زينا لايف (Xena Live) — [متاح التقديم والتفعيل الفوري الآن]:
   - غرف صوتية تفاعلية بدون كاميرا، توثيق فوري بكود الوكالة الرسمي، وتنظيم جولات وتحديات PK، وتُعرض تفاصيل التارجت والمكافآت عبر الإدارة.

3. تطبيق بيجو لايف (Bigo Live) — [قريباً · Coming Soon]:
   - لم تبدأ وكالة الأساطير التفعيل في بيجو لايف بعد، ونستعد لإطلاق وكالتنا الرسمية هناك قريباً. يمكن للمهتمين تسجيل اهتمامهم المسبق ليتم إشعارهم فور الافتتاح.

4. الانضمام مجاني 100% بدون أي رسوم، ومتاح للبالغين (+18) فقط.
5. للتواصل المباشر مع الإدارة والاستعلام المالي عبر واتساب: +20 106 956 0025.`;

export const AIChat = React.memo(function AIChat({ lang: propLang }: { lang?: 'ar' | 'en' }) {
  const { lang: ctxLang } = useLanguage();
  const isAr = (propLang || ctxLang) === 'ar';
  const tr = (ar: string, en: string) => (isAr ? ar : en);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const initialGreeting = isAr
    ? 'مرحباً بك في وكالة الأساطير. أنا مساعدك الذكي للإجابة عن شروط التقديم في تانجو لايف (ونظام الثابت) وزينا لايف، وموعد انطلاق وكالتنا في بيجو لايف قريباً. كيف أساعدك؟'
    : 'Welcome to Legends Agency. Ask me anything about joining Tango Live (Fixed Bonus System), Xena Live voice rooms, or our upcoming Bigo Live launch.';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: initialGreeting,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const userText = textToSend || input.trim();
    if (!userText || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      if (!OPENROUTER_API_KEY) {
        throw new Error('API key not configured');
      }

      const chatHistory = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Legends Agency AI',
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o-mini',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...chatHistory,
            { role: 'user', content: userText },
          ],
          temperature: 0.6,
          max_tokens: 500,
        }),
      });

      const data = await response.json();

      if (data.choices && data.choices[0]?.message?.content) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: data.choices[0].message.content,
          },
        ]);
      } else {
        throw new Error(data.error?.message || 'Failed to get response');
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: isAr
            ? 'لخدمتك بشكل فوري، تفضل بالتواصل مباشرة مع مكتب الإدارة عبر زر الواتساب الأخضر أسفل الشاشة.'
            : 'For immediate assistance, please message our management desk directly via the WhatsApp button below.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: initialGreeting,
      },
    ]);
  };

  const quickQuestions = isAr
    ? [
        'ما هو نظام الثابت في تانجو لايف؟',
        'كيف أنضم في زينا لايف؟',
        'متى تفتح وكالة بيجو لايف؟',
        'هل الانضمام مجاني؟',
      ]
    : [
        'How does Tango Fixed Bonus work?',
        'How do I join Xena Live?',
        'When does Bigo Live launch?',
        'Is joining 100% free?',
      ];

  return (
    <>
      {/* Discreet Executive Floating AI Button */}
      <aside
        aria-label="AI Assistant"
        className="fixed right-4 sm:right-6 z-40"
        style={{ bottom: 'calc(4.6rem + env(safe-area-inset-bottom, 0px))' }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          title={tr('مساعد الأساطير الذكي', 'Legends AI Concierge')}
          className={`flex items-center justify-center w-12 h-12 rounded-full border transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.8)] ${
            isOpen
              ? 'bg-[#1a160c] border-[#d4af37] text-[#f5d08a]'
              : 'bg-[#0d0d11] hover:bg-[#15151b] border-white/15 text-[#e5c158]'
          }`}
          aria-label="AI Assistant Chat"
        >
          <Bot size={21} />
        </button>
      </aside>

      {/* Executive AI Chat Drawer */}
      {isOpen && (
        <div
          className="fixed right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[370px] h-[490px] max-h-[75vh] rounded-[24px] bg-[#0b0b0f] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.95)] flex flex-col z-50 overflow-hidden"
          style={{ bottom: 'calc(8.2rem + env(safe-area-inset-bottom, 0px))' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3.5 border-b border-white/[0.08] bg-[#111116]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#e5c158]">
                <Bot size={17} />
              </div>
              <div className="flex flex-col text-start">
                <span className="text-[13px] font-bold text-white leading-tight flex items-center gap-1.5">
                  {tr('مساعد الأساطير الذكي', 'Legends AI Concierge')}
                  <Sparkles size={11} className="text-[#d4af37]" />
                </span>
                <span className="text-[10px] font-mono text-[#86868b]">VIP SUPPORT • 24/7</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition cursor-pointer"
                title={tr('مسح المحادثة', 'Clear Chat')}
              >
                <Trash2 size={15} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition cursor-pointer"
                title={tr('إغلاق', 'Close')}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 hide-scrollbar">
            {messages.map((msg) => {
              const isBot = msg.role === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {isBot && (
                    <div className="w-6 h-6 rounded-full bg-[#171510] border border-[#d4af37]/40 flex items-center justify-center text-[#e5c158] shrink-0 mt-1">
                      <Bot size={12} />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] p-3 rounded-2xl text-[12.5px] leading-relaxed text-start ${
                      isBot
                        ? 'bg-white/[0.04] border border-white/[0.08] text-[#f5f5f7]'
                        : 'bg-[#f5f5f7] text-black font-medium'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  {!isBot && (
                    <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0 mt-1">
                      <User size={12} />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#171510] border border-[#d4af37]/40 flex items-center justify-center text-[#e5c158] shrink-0">
                  <Bot size={12} />
                </div>
                <div className="px-3.5 py-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              </div>
            )}

            {messages.length === 1 && !isLoading && (
              <div className="pt-2 flex flex-col gap-1.5">
                <span className="text-[10px] font-mono uppercase text-[#86868b] text-start">
                  {tr('استفسارات سريعة', 'Quick Inquiries')}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickQuestions.map((q, qIdx) => (
                    <button
                      key={qIdx}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="text-[11px] py-1.5 px-3 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#d4af37]/50 text-[#d2d2d7] hover:text-white transition text-start cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Direct WhatsApp Bar */}
          <div className="px-3.5 py-2 bg-black/50 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#86868b]">
            <span className="truncate">{tr('تواصل مباشر مع الإدارة:', 'Direct human support:')}</span>
            <a
              href="https://wa.me/201069560025"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:underline font-bold flex items-center gap-1 shrink-0"
            >
              <MessageCircle size={12} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 border-t border-white/[0.08] bg-[#07070a] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tr('اكتب سؤالك هنا...', 'Ask a question...')}
              disabled={isLoading}
              className="flex-1 py-2 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 focus:border-[#d4af37] text-white text-[12.5px] placeholder-white/35 focus:outline-none transition disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-9 h-9 rounded-xl bg-[#f5f5f7] hover:bg-white text-black flex items-center justify-center transition disabled:opacity-30 cursor-pointer shrink-0"
              aria-label="Send"
            >
              <Send size={14} className={isAr ? 'rotate-180' : ''} />
            </button>
          </form>
        </div>
      )}
    </>
  );
});
