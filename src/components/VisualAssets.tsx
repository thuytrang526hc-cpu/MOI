import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, SortableObjectItem, TopicKey } from '../data/curriculum';
import { NarrationState, soundEngine } from '../utils/audio';

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackGradient?: string;
}> = ({ src, alt, className = '', fallbackTitle = 'Năng lượng', fallbackGradient = 'from-sky-100 to-amber-100' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackGradient} text-slate-700 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display font-bold text-lg">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const EnergyCrystalSvg: React.FC<{
  topic: TopicKey;
  restored: boolean;
  size?: number;
  className?: string;
}> = ({ topic, restored, size = 64, className = '' }) => {
  const palette = {
    light: {
      main: '#F59E0B',
      light: '#FDE68A',
      dark: '#B45309',
      glow: 'rgba(245, 158, 11, 0.45)',
    },
    sound: {
      main: '#0284C7',
      light: '#7DD3FC',
      dark: '#075985',
      glow: 'rgba(2, 132, 199, 0.45)',
    },
    heat: {
      main: '#EA580C',
      light: '#FDBA74',
      dark: '#9A3412',
      glow: 'rgba(234, 88, 12, 0.45)',
    },
  }[topic];

  const mainFill = restored ? palette.main : '#94A3B8';
  const lightFill = restored ? palette.light : '#CBD5E1';
  const darkFill = restored ? palette.dark : '#64748B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 96"
      fill="none"
      className={className}
      style={restored ? { filter: `drop-shadow(0 6px 14px ${palette.glow})` } : undefined}
      aria-hidden="true"
    >
      {/* Back aura */}
      {restored && <ellipse cx="40" cy="48" rx="28" ry="36" fill={palette.light} opacity="0.28" />}
      {/* Crystal facets */}
      <polygon points="40,6 64,34 40,88 16,34" fill={mainFill} />
      <polygon points="40,6 40,48 16,34" fill={lightFill} />
      <polygon points="40,6 64,34 40,48" fill={mainFill} />
      <polygon points="16,34 40,48 40,88" fill={darkFill} opacity="0.88" />
      <polygon points="64,34 40,48 40,88" fill={darkFill} opacity="0.65" />
      {/* Inner specular diamond */}
      <polygon points="40,18 52,36 40,66 28,36" fill="#FFFFFF" opacity={restored ? '0.32' : '0.12'} />
      {/* Sparkle stars when restored */}
      {restored && (
        <>
          <path d="M12 18L14 13L16 18L21 20L16 22L14 27L12 22L7 20L12 18Z" fill={palette.light} />
          <path d="M65 64L66.5 60L68 64L72 65.5L68 67L66.5 71L65 67L61 65.5L65 64Z" fill={palette.light} />
        </>
      )}
    </svg>
  );
};

export const ObjectIllustrationSvg: React.FC<{
  id: SortableObjectItem['id'];
  size?: number;
}> = ({ id, size = 76 }) => {
  switch (id) {
    case 'glass':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="16" y="14" width="64" height="68" rx="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3.5" />
          <rect x="22" y="20" width="52" height="56" rx="4" fill="#BAE6FD" fillOpacity="0.45" />
          <path d="M26 36L46 20M26 56L62 24M44 72L70 46" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
          <circle cx="64" cy="30" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="18" y="16" width="58" height="66" rx="6" fill="#2563EB" />
          <rect x="24" y="16" width="52" height="60" rx="5" fill="#3B82F6" />
          <path d="M24 72H74V78C74 80.2 72.2 82 70 82H24V72Z" fill="#FEF3C7" />
          <rect x="18" y="16" width="10" height="66" rx="3" fill="#1D4ED8" />
          <rect x="35" y="28" width="32" height="14" rx="3" fill="#DBEAFE" />
          <line x1="38" y1="50" x2="64" y2="50" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="38" y1="58" x2="58" y2="58" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'aluminum-pot':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true">
          {/* Side handles */}
          <path d="M14 44H24V52H14C11.8 52 10 50.2 10 48C10 45.8 11.8 44 14 44Z" fill="#475569" />
          <path d="M72 44H82C84.2 44 86 45.8 86 48C86 50.2 84.2 52 82 52H72V44Z" fill="#475569" />
          {/* Pot metallic body */}
          <path d="M22 38H74V68C74 74.6 68.6 80 62 80H34C27.4 80 22 74.6 22 68V38Z" fill="url(#potGrad)" stroke="#64748B" strokeWidth="2.5" />
          {/* Metallic gleam */}
          <rect x="30" y="42" width="8" height="32" rx="4" fill="#FFFFFF" opacity="0.55" />
          {/* Lid */}
          <path d="M20 38C20 30 32 26 48 26C64 26 76 30 76 38H20Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <rect x="42" y="19" width="12" height="7" rx="3.5" fill="#334155" />
          <defs>
            <linearGradient id="potGrad" x1="22" y1="59" x2="74" y2="59" gradientUnits="userSpaceOnUse">
              <stop stopColor="#94A3B8" />
              <stop offset="0.45" stopColor="#F1F5F9" />
              <stop offset="1" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'wood-door':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="22" y="12" width="52" height="74" rx="5" fill="#92400E" stroke="#78350F" strokeWidth="3" />
          <rect x="29" y="20" width="38" height="24" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <rect x="29" y="50" width="38" height="26" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <circle cx="63" cy="48" r="4.5" fill="#FBBF24" stroke="#78350F" strokeWidth="1.5" />
          <path d="M35 28H58M35 60H54" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
  }
};

export const EnerSpeechCard: React.FC<{
  message: string;
  tone?: 'default' | 'success' | 'hint';
  compact?: boolean;
}> = ({ message, tone = 'default', compact = false }) => {
  const [narration, setNarration] = useState<NarrationState>(() => soundEngine.getNarrationState());

  useEffect(() => {
    return soundEngine.subscribeNarration(setNarration);
  }, []);

  const clipId = `ener:${message.slice(0, 48)}`;
  const isThisLoading = narration.activeId === clipId && narration.status === 'loading';
  const isThisPlaying = narration.activeId === clipId && narration.status === 'playing';

  const toneStyles = {
    default: 'bg-white border-slate-200 text-slate-800',
    success: 'bg-emerald-50 border-emerald-300 text-emerald-950',
    hint: 'bg-amber-50 border-amber-300 text-amber-950',
  }[tone];

  const handleSpeak = () => {
    soundEngine.speakVietnamese(message, { id: clipId, persona: 'ener' });
  };

  return (
    <div className={`flex items-start gap-3.5 rounded-2xl border p-4 shadow-sm ${toneStyles}`}>
      <div className={`${compact ? 'w-12 h-12' : 'w-14 h-14'} rounded-xl overflow-hidden shrink-0 border border-sky-200 bg-sky-50`}>
        <SafeImage
          src={ASSETS.robotEner}
          alt="Robot ENER"
          className="w-full h-full object-cover"
          fallbackTitle="ENER"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-display font-bold text-sm text-sky-800">Robot ENER</span>
          <button
            type="button"
            onClick={handleSpeak}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 px-2.5 py-1 rounded-lg hover:bg-sky-100/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Nghe Robot ENER đọc diễn cảm"
          >
            {isThisLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isThisPlaying ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
            {isThisLoading ? 'Đang chuẩn bị...' : isThisPlaying ? 'Dừng đọc' : 'Nghe đọc'}
          </button>
        </div>
        <p className="text-sm sm:text-base leading-relaxed">{message}</p>
      </div>
    </div>
  );
};

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#F59E0B', '#0284C7', '#EA580C', '#10B981', '#FACC15', '#38BDF8'];
    const particles = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 240,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 3.4,
      vy: 2.2 + Math.random() * 3.6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frameId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let anyVisible = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.rot += p.vRot;
        if (p.y < canvas.height + 30) anyVisible = true;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = elapsed > 3600 ? Math.max(0, 1 - (elapsed - 3600) / 1000) : 1;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (anyVisible && elapsed < 4700) {
        frameId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 no-print"
      aria-hidden="true"
    />
  );
};
