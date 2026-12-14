import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  HelpCircle,
  Lightbulb,
  Loader2,
  Maximize2,
  Mic,
  Puzzle,
  RotateCcw,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  getRandomEncourage,
  getRandomPraise,
  MIND_MAP_BRANCHES,
  MIND_MAP_FILL_SLOTS,
  MindMapBranch,
  MindMapSubNode,
  TopicKey,
} from '../data/curriculum';
import { AppProgressState, ScreenId } from '../store/useAppState';
import { NarrationState, soundEngine } from '../utils/audio';
import { EnerSpeechCard } from './VisualAssets';

interface MindMapScreenProps {
  state: AppProgressState;
  onVisitNode: (nodeId: string) => void;
  onCompleteFill: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const MiniConceptDiagram: React.FC<{ type: MindMapSubNode['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'light-source':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-amber-50 border border-amber-200">
          <circle cx="72" cy="56" r="24" fill="#F59E0B" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={72 + Math.cos((deg * Math.PI) / 180) * 29}
              y1={56 + Math.sin((deg * Math.PI) / 180) * 29}
              x2={72 + Math.cos((deg * Math.PI) / 180) * 37}
              y2={56 + Math.sin((deg * Math.PI) / 180) * 37}
              stroke="#D97706"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
          <text x="72" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">
            Mặt Trời (Tự phát sáng)
          </text>
          <path d="M120 56H226" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="226,50 238,56 226,62" fill="#F59E0B" />
          <text x="176" y="47" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B45309">
            Chiếu ánh sáng
          </text>
          <circle cx="282" cy="56" r="23" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <circle cx="275" cy="48" r="5" fill="#94A3B8" />
          <circle cx="290" cy="62" r="4" fill="#94A3B8" />
          <text x="282" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
            Mặt Trăng (Được chiếu sáng)
          </text>
        </svg>
      );
    case 'light-role':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-amber-50 border border-amber-200">
          <circle cx="180" cy="24" r="14" fill="#F59E0B" />
          <line x1="164" y1="34" x2="72" y2="62" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="180" y1="40" x2="180" y2="62" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="196" y1="34" x2="288" y2="62" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
          {/* Plant */}
          <rect x="26" y="64" width="92" height="48" rx="10" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.5" />
          <text x="72" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#166534">
            Thực vật
          </text>
          <text x="72" y="100" textAnchor="middle" fontSize="10" fill="#15803D">
            Quang hợp, lớn lên
          </text>
          {/* Animal */}
          <rect x="134" y="64" width="92" height="48" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="180" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
            Động vật
          </text>
          <text x="180" y="100" textAnchor="middle" fontSize="10" fill="#B45309">
            Kiếm ăn, di chuyển
          </text>
          {/* Human */}
          <rect x="242" y="64" width="92" height="48" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <text x="288" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#075985">
            Con người
          </text>
          <text x="288" y="100" textAnchor="middle" fontSize="10" fill="#0369A1">
            Nhìn rõ, Vitamin D
          </text>
        </svg>
      );
    case 'light-path':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-slate-900 border border-slate-700">
          <rect x="20" y="46" width="34" height="26" rx="5" fill="#F59E0B" />
          <polygon points="54,46 68,38 68,80 54,72" fill="#D97706" />
          <polygon points="68,42 325,14 325,104 68,76" fill="#FDE68A" opacity="0.28" />
          <line x1="68" y1="59" x2="188" y2="59" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="6 4" />
          {/* Obstacle */}
          <rect x="188" y="38" width="14" height="44" rx="3" fill="#38BDF8" />
          {/* Shadow behind obstacle */}
          <polygon points="202,38 325,22 325,96 202,82" fill="#020617" opacity="0.82" />
          <text x="195" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FDE68A">
            Ánh sáng truyền thẳng · Gặp vật cản tạo bóng phía sau
          </text>
        </svg>
      );
    case 'light-pass':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-amber-50 border border-amber-200">
          {/* Transparent glass */}
          <line x1="24" y1="50" x2="160" y2="50" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="158,44 170,50 158,56" fill="#F59E0B" />
          <rect x="82" y="20" width="18" height="60" rx="3" fill="#BAE6FD" fillOpacity="0.65" stroke="#0284C7" strokeWidth="2" />
          <text x="92" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">
            Tấm kính trong (Truyền qua)
          </text>
          {/* Opaque wood */}
          <line x1="205" y1="50" x2="262" y2="50" stroke="#F59E0B" strokeWidth="3" />
          <rect x="262" y="20" width="22" height="60" rx="3" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <rect x="284" y="24" width="52" height="52" fill="#334155" opacity="0.25" />
          <text x="275" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#78350F">
            Cửa gỗ (Cản ánh sáng)
          </text>
        </svg>
      );
    case 'sound-vibrate':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-sky-50 border border-sky-200">
          <ellipse cx="115" cy="64" rx="48" ry="20" fill="#0284C7" />
          <ellipse cx="115" cy="56" rx="48" ry="18" fill="#FEF3C7" stroke="#0369A1" strokeWidth="3" />
          <circle cx="102" cy="48" r="2.5" fill="#B45309" />
          <circle cx="118" cy="44" r="2.5" fill="#B45309" />
          <circle cx="130" cy="50" r="2.5" fill="#B45309" />
          <path d="M180 40C194 52 194 68 180 80" stroke="#0284C7" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M202 30C222 48 222 72 202 90" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M224 22C248 45 248 75 224 98" stroke="#7DD3FC" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="180" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#075985">
            Mặt trống rung động làm hạt gạo nảy lên và phát ra âm thanh
          </text>
        </svg>
      );
    case 'sound-spread':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-sky-50 border border-sky-200">
          <rect x="18" y="24" width="98" height="64" rx="12" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <text x="67" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">
            Chất khí
          </text>
          <text x="67" y="70" textAnchor="middle" fontSize="10" fill="#475569">
            Không khí
          </text>
          <rect x="131" y="24" width="98" height="64" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="180" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#075985">
            Chất lỏng
          </text>
          <text x="180" y="70" textAnchor="middle" fontSize="10" fill="#0369A1">
            Nước
          </text>
          <rect x="244" y="24" width="98" height="64" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="293" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">
            Chất rắn
          </text>
          <text x="293" y="70" textAnchor="middle" fontSize="10" fill="#B45309">
            Gỗ, kim loại
          </text>
          <text x="180" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075985">
            Âm thanh truyền qua 3 môi trường · Càng xa càng nhỏ dần
          </text>
        </svg>
      );
    case 'sound-life':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-sky-50 border border-sky-200">
          <rect x="22" y="22" width="146" height="68" rx="12" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          <text x="95" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">
            Âm thanh tự nhiên
          </text>
          <text x="95" y="68" textAnchor="middle" fontSize="10" fill="#15803D">
            Chim hót, mưa rơi, suối chảy
          </text>
          <rect x="192" y="22" width="146" height="68" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="265" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#075985">
            Âm thanh nhân tạo
          </text>
          <text x="265" y="68" textAnchor="middle" fontSize="10" fill="#0369A1">
            Tiếng nói, âm nhạc, còi xe
          </text>
          <text x="180" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
            Phân loại hai nhóm âm thanh quen thuộc quanh em
          </text>
        </svg>
      );
    case 'sound-role':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-sky-50 border border-sky-200">
          {[
            { x: 14, title: 'Giao tiếp', sub: 'Trò chuyện' },
            { x: 100, title: 'Học tập', sub: 'Nghe giảng' },
            { x: 186, title: 'Giải trí', sub: 'Âm nhạc' },
            { x: 272, title: 'Báo hiệu', sub: 'Trống, còi' },
          ].map((b) => (
            <g key={b.title}>
              <rect x={b.x} y="24" width="76" height="64" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
              <text x={b.x + 38} y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#075985">
                {b.title}
              </text>
              <text x={b.x + 38} y="70" textAnchor="middle" fontSize="9.5" fill="#475569">
                {b.sub}
              </text>
            </g>
          ))}
          <text x="180" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075985">
            Bốn vai trò quan trọng của âm thanh trong đời sống
          </text>
        </svg>
      );
    case 'sound-instruments':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-sky-50 border border-sky-200">
          <rect x="18" y="22" width="98" height="68" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="67" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#991B1B">
            Gõ / Lắc
          </text>
          <text x="67" y="68" textAnchor="middle" fontSize="10" fill="#7F1D1D">
            Trống, chuông
          </text>
          <rect x="131" y="22" width="98" height="68" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="180" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400E">
            Gảy / Kéo
          </text>
          <text x="180" y="68" textAnchor="middle" fontSize="10" fill="#78350F">
            Đàn ghi-ta, bầu
          </text>
          <rect x="244" y="22" width="98" height="68" rx="12" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
          <text x="293" y="48" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#166534">
            Thổi hơi
          </text>
          <text x="293" y="68" textAnchor="middle" fontSize="10" fill="#14532D">
            Sáo trúc, kèn
          </text>
          <text x="180" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075985">
            Ba cách làm rung nhạc cụ để tạo nên giai điệu
          </text>
        </svg>
      );
    case 'sound-noise':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-sky-50 border border-sky-200">
          <circle cx="70" cy="54" r="24" fill="#FFFFFF" stroke="#DC2626" strokeWidth="4" />
          <line x1="54" y1="38" x2="86" y2="70" stroke="#DC2626" strokeWidth="3.5" />
          <text x="70" y="58" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">
            CÒI
          </text>
          <text x="70" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">
            Cấm bấm còi
          </text>
          {/* Acoustic wall */}
          <rect x="148" y="30" width="64" height="48" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <text x="180" y="58" textAnchor="middle" fontSize="10" fontWeight="800" fill="#082F49">
            Cách âm
          </text>
          <text x="180" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#075985">
            Tấm cách âm
          </text>
          {/* Green tree */}
          <rect x="285" y="58" width="10" height="22" fill="#78350F" />
          <circle cx="290" cy="46" r="20" fill="#16A34A" />
          <text x="290" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">
            Trồng cây xanh
          </text>
        </svg>
      );
    case 'heat-temp':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-orange-50 border border-orange-200">
          {/* Thermometer bar */}
          <rect x="34" y="42" width="292" height="18" rx="9" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="34" y="42" width="96" height="18" rx="9" fill="#38BDF8" />
          <rect x="130" y="42" width="98" height="18" fill="#F59E0B" />
          <rect x="228" y="42" width="98" height="18" rx="9" fill="#DC2626" />
          {/* 3 markers */}
          <text x="64" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">
            0°C
          </text>
          <text x="64" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
            Nước đá tan
          </text>
          <text x="180" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B45309">
            37°C
          </text>
          <text x="180" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">
            Cơ thể khỏe mạnh
          </text>
          <text x="294" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B91C1C">
            100°C
          </text>
          <text x="294" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B91C1C">
            Nước đang sôi
          </text>
          <text x="180" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7C2D12">
            Ba mốc nhiệt độ quan trọng đo bằng nhiệt kế
          </text>
        </svg>
      );
    case 'heat-transfer':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-orange-50 border border-orange-200">
          <rect x="30" y="24" width="88" height="58" rx="12" fill="#EA580C" />
          <text x="74" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
            Vật nóng hơn
          </text>
          <text x="74" y="68" textAnchor="middle" fontSize="10" fill="#FFEDD5">
            (Tỏa nhiệt)
          </text>
          <path d="M130 53H222" stroke="#DC2626" strokeWidth="4.5" />
          <polygon points="222,44 238,53 222,62" fill="#DC2626" />
          <rect x="244" y="24" width="88" height="58" rx="12" fill="#0284C7" />
          <text x="288" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
            Vật lạnh hơn
          </text>
          <text x="288" y="68" textAnchor="middle" fontSize="10" fill="#E0F2FE">
            (Thu nhiệt)
          </text>
          <text x="180" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9A3412">
            Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn
          </text>
        </svg>
      );
    case 'heat-conduct':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-orange-50 border border-orange-200">
          <rect x="20" y="22" width="150" height="68" rx="12" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
          <text x="95" y="47" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">
            Dẫn nhiệt tốt
          </text>
          <text x="95" y="66" textAnchor="middle" fontSize="10" fill="#C2410C">
            Nhôm, đồng, sắt → Thân nồi
          </text>
          <rect x="190" y="22" width="150" height="68" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="265" y="47" textAnchor="middle" fontSize="12" fontWeight="800" fill="#075985">
            Dẫn nhiệt kém
          </text>
          <text x="265" y="66" textAnchor="middle" fontSize="10" fill="#0369A1">
            Gỗ, nhựa, vải → Tay cầm, áo ấm
          </text>
          <text x="180" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7C2D12">
            Ứng dụng chọn vật liệu nấu ăn nhanh và an toàn tránh bỏng
          </text>
        </svg>
      );
  }
};

const BranchSummaryMindMap: React.FC<{
  branch: MindMapBranch;
  compact?: boolean;
}> = ({ branch, compact = false }) => {
  const palette = {
    light: {
      bg: '#FFFBEB',
      centerFill: '#F59E0B',
      centerText: '#1C1917',
      line: '#D97706',
      spokeFill: '#FEF3C7',
      spokeStroke: '#F59E0B',
      spokeText: '#92400E',
      leafFill: '#FFFFFF',
      leafStroke: '#FCD34D',
      leafText: '#1E293B',
    },
    sound: {
      bg: '#F0F9FF',
      centerFill: '#0284C7',
      centerText: '#FFFFFF',
      line: '#0284C7',
      spokeFill: '#E0F2FE',
      spokeStroke: '#38BDF8',
      spokeText: '#075985',
      leafFill: '#FFFFFF',
      leafStroke: '#7DD3FC',
      leafText: '#1E293B',
    },
    heat: {
      bg: '#FFF7ED',
      centerFill: '#EA580C',
      centerText: '#FFFFFF',
      line: '#EA580C',
      spokeFill: '#FFEDD5',
      spokeStroke: '#FB923C',
      spokeText: '#9A3412',
      leafFill: '#FFFFFF',
      leafStroke: '#FDBA74',
      leafText: '#1E293B',
    },
  }[branch.id];

  const spokes = branch.summaryMindMap;
  const rowHeight = 82;
  const padY = 18;
  const svgHeight = spokes.length * rowHeight + padY * 2;
  const centerY = svgHeight / 2;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 760 ${svgHeight}`}
        className={`w-full h-auto block rounded-2xl border border-slate-200/80 ${
          compact ? 'min-w-[540px]' : 'min-w-[620px]'
        }`}
        style={{ backgroundColor: palette.bg }}
        role="img"
        aria-label={`Sơ đồ tư duy chốt kiến thức nhánh ${branch.title}`}
      >
        {/* Curved Bezier branches from Central Node to Spokes & Leaves */}
        {spokes.map((spoke, sIdx) => {
          const spokeY = padY + sIdx * rowHeight + rowHeight / 2;
          const leafTopY = spokeY - 18;
          const leafBotY = spokeY + 18;

          return (
            <g key={spoke.title}>
              {/* Center -> Primary Spoke smooth Bezier curve */}
              <path
                d={`M 142 ${centerY} C 185 ${centerY}, 182 ${spokeY}, 222 ${spokeY}`}
                fill="none"
                stroke={palette.line}
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Primary Spoke -> Leaf 1 & Leaf 2 curves */}
              {spoke.leaves.map((leaf, lIdx) => {
                const targetY = spoke.leaves.length === 1 ? spokeY : lIdx === 0 ? leafTopY : leafBotY;
                return (
                  <g key={leaf}>
                    <path
                      d={`M 392 ${spokeY} C 414 ${spokeY}, 414 ${targetY}, 434 ${targetY}`}
                      fill="none"
                      stroke={palette.spokeStroke}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <rect
                      x="434"
                      y={targetY - 15}
                      width="312"
                      height="30"
                      rx="9"
                      fill={palette.leafFill}
                      stroke={palette.leafStroke}
                      strokeWidth="1.6"
                    />
                    <text
                      x="446"
                      y={targetY + 4.5}
                      fontSize="12.5"
                      fontWeight="600"
                      fill={palette.leafText}
                    >
                      {leaf}
                    </text>
                  </g>
                );
              })}

              {/* Primary Spoke Node */}
              <rect
                x="222"
                y={spokeY - 20}
                width="170"
                height="40"
                rx="12"
                fill={palette.spokeFill}
                stroke={palette.spokeStroke}
                strokeWidth="2.2"
              />
              <text
                x="307"
                y={spokeY + 5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill={palette.spokeText}
              >
                {spoke.title}
              </text>
            </g>
          );
        })}

        {/* Central Topic Node */}
        <rect
          x="16"
          y={centerY - 26}
          width="126"
          height="52"
          rx="16"
          fill={palette.centerFill}
        />
        <text
          x="79"
          y={centerY + 6}
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill={palette.centerText}
        >
          {branch.title}
        </text>
      </svg>
    </div>
  );
};

export const MindMapScreen: React.FC<MindMapScreenProps> = ({
  state,
  onVisitNode,
  onCompleteFill,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'explore' | 'handbook' | 'complete'>('explore');
  const [expandedBranches, setExpandedBranches] = useState<Record<TopicKey, boolean>>({
    light: true,
    sound: true,
    heat: true,
  });
  const [handbookFilter, setHandbookFilter] = useState<'all' | TopicKey>('all');
  const [selectedNode, setSelectedNode] = useState<MindMapSubNode>(MIND_MAP_BRANCHES[0].nodes[0]);
  const [narration, setNarration] = useState<NarrationState>(() => soundEngine.getNarrationState());
  const [zoomedBranch, setZoomedBranch] = useState<MindMapBranch | null>(null);

  useEffect(() => {
    return soundEngine.subscribeNarration(setNarration);
  }, []);

  const flatNodes = useMemo(
    () => MIND_MAP_BRANCHES.flatMap((b) => b.nodes),
    []
  );
  const currentNodeIndex = flatNodes.findIndex((n) => n.id === selectedNode.id);

  // Fill-in-the-blank drag-and-drop / tap-to-place state
  const [placements, setPlacements] = useState<Record<string, string>>(() =>
    state.mindMapFillCompleted
      ? Object.fromEntries(MIND_MAP_FILL_SLOTS.map((s) => [s.id, s.correctKeyword]))
      : {}
  );
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [fillFeedback, setFillFeedback] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Em hãy kéo (hoặc chạm chọn) từng từ khóa khoa học rồi đặt vào đúng ô trống của sơ đồ tư duy nhé!',
  });

  const allKeywords = useMemo(() => {
    const words = MIND_MAP_FILL_SLOTS.map((s) => s.correctKeyword);
    return [words[2], words[4], words[0], words[5], words[1], words[3]];
  }, []);

  const usedKeywords = Object.values(placements);

  const toggleAllBranches = (open: boolean) => {
    soundEngine.playClick();
    setExpandedBranches({ light: open, sound: open, heat: open });
  };

  const handleSelectNode = (node: MindMapSubNode) => {
    soundEngine.playClick();
    soundEngine.stopSpeaking();
    setSelectedNode(node);
    onVisitNode(node.id);
  };

  const handleStepNode = (delta: number) => {
    const nextIdx = currentNodeIndex + delta;
    if (nextIdx < 0 || nextIdx >= flatNodes.length) return;
    handleSelectNode(flatNodes[nextIdx]);
  };

  const handleSpeakNode = (node: MindMapSubNode) => {
    const script = `${node.title}. ${node.narration} Ghi nhớ nhanh: ${node.quickRemember}`;
    soundEngine.speakVietnamese(script, {
      id: `node:${node.id}`,
      persona: narration.preferredPersona,
    });
  };

  const handleSpeakBranchSummary = (branch: MindMapBranch) => {
    const script = `Tổng kết kiến thức cần nhớ về ${branch.title}. ${branch.keyTakeaways.join(' ')}`;
    soundEngine.speakVietnamese(script, {
      id: `branch:${branch.id}`,
      persona: narration.preferredPersona === 'ener' ? 'ener' : 'summary',
    });
  };

  const tryPlaceKeyword = (slotId: string, keyword: string) => {
    const slot = MIND_MAP_FILL_SLOTS.find((s) => s.id === slotId);
    if (!slot) return;

    if (slot.correctKeyword === keyword) {
      soundEngine.playSuccess();
      const next = { ...placements, [slotId]: keyword };
      setPlacements(next);
      setSelectedKeyword(null);
      if (Object.keys(next).length === MIND_MAP_FILL_SLOTS.length) {
        soundEngine.playCrystalFanfare();
        onCompleteFill();
        setFillFeedback({
          tone: 'success',
          text: 'Xuất sắc! Em đã hoàn thành trọn vẹn Sơ đồ tư duy Năng lượng và nhận thêm 1 ngôi sao!',
        });
      } else {
        setFillFeedback({
          tone: 'success',
          text: `${getRandomPraise()} "${keyword}" khớp hoàn hảo với ý này!`,
        });
      }
    } else {
      soundEngine.playGentleHint();
      setFillFeedback({
        tone: 'hint',
        text: `${getRandomEncourage()} Gợi ý: Hãy đọc kỹ nhánh ${
          slot.branch === 'light' ? 'Ánh sáng' : slot.branch === 'sound' ? 'Âm thanh' : 'Nhiệt'
        } nhé!`,
      });
    }
  };

  const resetFillGame = () => {
    soundEngine.playClick();
    setPlacements({});
    setSelectedKeyword(null);
    setFillFeedback({
      tone: 'default',
      text: 'Sẵn sàng thử lại nào! Kéo hoặc chạm từ khóa để ghép vào sơ đồ tư duy nhé.',
    });
  };

  const branchStyles: Record<
    TopicKey,
    { headerBg: string; border: string; badge: string; softBg: string; icon: React.ReactNode }
  > = {
    light: {
      headerBg: 'bg-amber-50',
      border: 'border-amber-300',
      badge: 'text-amber-800',
      softBg: 'bg-amber-50/70',
      icon: <Sun className="w-5 h-5 text-amber-600" />,
    },
    sound: {
      headerBg: 'bg-sky-50',
      border: 'border-sky-300',
      badge: 'text-sky-800',
      softBg: 'bg-sky-50/70',
      icon: <Volume2 className="w-5 h-5 text-sky-600" />,
    },
    heat: {
      headerBg: 'bg-orange-50',
      border: 'border-orange-300',
      badge: 'text-orange-800',
      softBg: 'bg-orange-50/70',
      icon: <Flame className="w-5 h-5 text-orange-600" />,
    },
  };

  const totalNodes = flatNodes.length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header & 3-Mode Switch Toolbar */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              Màn hình 2 · Hệ thống hóa kiến thức chi tiết (13 nội dung trọng tâm)
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-0.5">
              Ôn tập & Sơ đồ tư duy: NĂNG LƯỢNG
            </h1>
          </div>

          {/* Expressive Voice Persona Selector */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 whitespace-nowrap">
              <Mic className="w-3.5 h-3.5 text-sky-600" />
              Giọng thuyết minh:
            </span>
            <div className="inline-flex p-0.5 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  soundEngine.setPreferredPersona('teacher');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  narration.preferredPersona === 'teacher'
                    ? 'bg-white text-sky-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Cô giáo truyền cảm
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  soundEngine.setPreferredPersona('ener');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  narration.preferredPersona === 'ener'
                    ? 'bg-white text-amber-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Robot ENER vui nhộn
              </button>
            </div>
          </div>
        </div>

        <div className="inline-flex flex-wrap p-1 rounded-2xl bg-slate-100 border border-slate-200 gap-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMode('explore');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'explore'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Sơ đồ tương tác ({state.mindMapVisited.length}/{totalNodes})
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMode('handbook');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'handbook'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            Sổ tay chi tiết cả 3 nhánh
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMode('complete');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'complete'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Puzzle className="w-4 h-4" />
            Ghép từ khóa {state.mindMapFillCompleted ? '✓' : ''}
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE MIND MAP + RICH DETAIL PANEL */}
      {mode === 'explore' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: 3-Branch Expandable Mind Map Tree */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-sky-500 to-orange-500 flex items-center justify-center text-white shadow-md">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500">Chủ đề trung tâm</span>
                  <h2 className="font-display font-extrabold text-lg text-slate-900">NĂNG LƯỢNG</h2>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleAllBranches(true)}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Mở tất cả
                </button>
                <button
                  type="button"
                  onClick={() => toggleAllBranches(false)}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Thu gọn
                </button>
              </div>
            </div>

            <div className="space-y-3.5">
              {MIND_MAP_BRANCHES.map((branch, idx) => {
                const st = branchStyles[branch.id];
                const isOpen = expandedBranches[branch.id];
                return (
                  <div
                    key={branch.id}
                    className={`rounded-2xl border ${st.border} overflow-hidden`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setExpandedBranches((prev) => ({ ...prev, [branch.id]: !prev[branch.id] }));
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-4 py-3 ${st.headerBg} cursor-pointer text-left`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-xs shrink-0">
                          {st.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className={`font-display font-extrabold text-sm sm:text-base ${st.badge}`}>
                              Nhánh {idx + 1}: {branch.title}
                            </span>
                            <span className="text-xs text-slate-500">· {branch.nodes.length} mục</span>
                          </div>
                          <p className="text-xs text-slate-600">{branch.subtitle}</p>
                        </div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="p-2.5 bg-white space-y-2.5">
                        {branch.nodes.map((node, nIdx) => {
                          const isSelected = selectedNode.id === node.id;
                          const isVisited = state.mindMapVisited.includes(node.id);
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => handleSelectNode(node)}
                              className={`w-full flex items-start justify-between gap-2 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                                  : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className="space-y-0.5">
                                <span className="text-sm font-bold leading-snug block">
                                  {idx + 1}.{nIdx + 1} {node.title}
                                </span>
                                <span
                                  className={`text-xs line-clamp-1 block ${
                                    isSelected ? 'text-slate-300' : 'text-slate-500'
                                  }`}
                                >
                                  {node.guidingQuestion}
                                </span>
                              </div>
                              {isVisited && (
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                                    isSelected ? 'text-emerald-300' : 'text-emerald-600'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}

                        {/* Branch-level Visual Mind Map: Chốt kiến thức cần nhớ */}
                        <div className={`rounded-2xl border ${st.border} ${st.softBg} p-3 space-y-2.5`}>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className={`inline-flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-sm ${st.badge}`}>
                              <Sparkles className="w-4 h-4 shrink-0" />
                              Sơ đồ chốt kiến thức – {branch.title}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  soundEngine.playClick();
                                  setZoomedBranch(branch);
                                }}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 hover:text-slate-950 px-2 py-1 rounded-lg bg-white border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                                Phóng to
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSpeakBranchSummary(branch)}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 hover:text-slate-950 px-2 py-1 rounded-lg bg-white border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                              >
                                {narration.activeId === `branch:${branch.id}` && narration.status === 'loading' ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : narration.activeId === `branch:${branch.id}` && narration.status === 'playing' ? (
                                  <VolumeX className="w-3.5 h-3.5" />
                                ) : (
                                  <Volume2 className="w-3.5 h-3.5" />
                                )}
                                {narration.activeId === `branch:${branch.id}` && narration.status === 'loading'
                                  ? 'Đang đọc...'
                                  : narration.activeId === `branch:${branch.id}` && narration.status === 'playing'
                                  ? 'Dừng'
                                  : 'Nghe'}
                              </button>
                            </div>
                          </div>
                          <BranchSummaryMindMap branch={branch} compact />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Rich Structured Concept Card */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-sm space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 flex-1 min-w-[220px]">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className={branchStyles[selectedNode.branch].badge}>
                    Nhánh{' '}
                    {selectedNode.branch === 'light'
                      ? 'Ánh sáng'
                      : selectedNode.branch === 'sound'
                      ? 'Âm thanh'
                      : 'Nhiệt'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">
                    Mục {currentNodeIndex + 1} / {totalNodes}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-snug">
                  {selectedNode.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleSpeakNode(selectedNode)}
                className="btn-3d btn-3d-blue inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                {narration.activeId === `node:${selectedNode.id}` && narration.status === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : narration.activeId === `node:${selectedNode.id}` && narration.status === 'playing' ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                {narration.activeId === `node:${selectedNode.id}` && narration.status === 'loading'
                  ? 'Đang chuẩn bị giọng...'
                  : narration.activeId === `node:${selectedNode.id}` && narration.status === 'playing'
                  ? 'Dừng đọc'
                  : 'Nghe thuyết minh'}
              </button>
            </div>

            {/* Guiding Question Highlight */}
            <div className={`rounded-2xl border ${branchStyles[selectedNode.branch].border} ${branchStyles[selectedNode.branch].softBg} p-4 flex items-start gap-3`}>
              <HelpCircle className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-slate-600 block">Câu hỏi trọng tâm cần trả lời</span>
                <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                  {selectedNode.guidingQuestion}
                </p>
              </div>
            </div>

            {/* Bespoke Concept Diagram */}
            <MiniConceptDiagram type={selectedNode.visualType} />

            {/* Intro Summary */}
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {selectedNode.summary}
            </p>

            {/* Structured Multi-Section Breakdown */}
            <div className="space-y-3.5">
              {selectedNode.detailSections.map((section) => (
                <div
                  key={section.heading}
                  className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2"
                >
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                    {section.heading}
                  </h3>
                  <ul className="space-y-1.5 list-disc pl-5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {section.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Concrete Examples */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <h3 className="font-display font-bold text-sm text-slate-800">
                Ví dụ minh họa thực tế
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {selectedNode.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="text-sm text-slate-800 rounded-xl bg-amber-50/60 border border-amber-200/80 px-4 py-2.5 leading-relaxed"
                  >
                    {ex}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Remember Box */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-emerald-800 block">Ghi nhớ nhanh</span>
                <p className="text-sm sm:text-base font-bold text-emerald-950 mt-0.5">
                  {selectedNode.quickRemember}
                </p>
              </div>
            </div>

            {/* Sequential Prev / Next + Jump to Quiz/Challenges */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentNodeIndex <= 0}
                  onClick={() => handleStepNode(-1)}
                  className="btn-3d btn-3d-slate inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Mục trước
                </button>
                <button
                  type="button"
                  disabled={currentNodeIndex >= totalNodes - 1}
                  onClick={() => handleStepNode(1)}
                  className="btn-3d btn-3d-slate inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  Mục tiếp theo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setMode('complete');
                  }}
                  className="btn-3d btn-3d-amber inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  <Puzzle className="w-4 h-4" />
                  Ghép sơ đồ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('challenges');
                  }}
                  className="btn-3d btn-3d-emerald inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  Vào 3 thử thách
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: COMPLETE HANDBOOK VIEW (ALL BRANCHES & DETAILS AT A GLANCE) */}
      {mode === 'handbook' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white border border-slate-200">
              {[
                { key: 'all' as const, label: 'Tất cả 3 chủ đề (13 mục)' },
                { key: 'light' as const, label: 'Nhánh 1: Ánh sáng (4 mục)' },
                { key: 'sound' as const, label: 'Nhánh 2: Âm thanh (6 mục)' },
                { key: 'heat' as const, label: 'Nhánh 3: Nhiệt (3 mục)' },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setHandbookFilter(f.key);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    handbookFilter === f.key
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {MIND_MAP_BRANCHES.filter((b) => handbookFilter === 'all' || b.id === handbookFilter).map(
              (branch, bIdx) => {
                const st = branchStyles[branch.id];
                return (
                  <section key={branch.id} className="space-y-4">
                    <div className={`rounded-2xl border ${st.border} ${st.headerBg} px-5 py-4 flex items-center gap-3`}>
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs shrink-0">
                        {st.icon}
                      </div>
                      <div>
                        <h2 className={`font-display font-extrabold text-xl ${st.badge}`}>
                          Nhánh {bIdx + 1}: {branch.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600">{branch.subtitle}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {branch.nodes.map((node, nIdx) => (
                        <article
                          key={node.id}
                          className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-4">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-xs font-bold text-slate-500">
                                  Mục {bIdx + 1}.{nIdx + 1}
                                </span>
                                <h3 className="font-display font-extrabold text-lg text-slate-900 mt-0.5">
                                  {node.title}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  onVisitNode(node.id);
                                  handleSpeakNode(node);
                                }}
                                className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-900 px-2.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200 cursor-pointer whitespace-nowrap shrink-0"
                              >
                                {narration.activeId === `node:${node.id}` && narration.status === 'loading' ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : narration.activeId === `node:${node.id}` && narration.status === 'playing' ? (
                                  <VolumeX className="w-3.5 h-3.5" />
                                ) : (
                                  <Volume2 className="w-3.5 h-3.5" />
                                )}
                                {narration.activeId === `node:${node.id}` && narration.status === 'loading'
                                  ? 'Chuẩn bị...'
                                  : narration.activeId === `node:${node.id}` && narration.status === 'playing'
                                  ? 'Dừng'
                                  : 'Đọc'}
                              </button>
                            </div>

                            <p className="text-xs sm:text-sm font-bold text-amber-900 bg-amber-50/80 border border-amber-200 rounded-xl px-3.5 py-2.5">
                              {node.guidingQuestion}
                            </p>

                            <MiniConceptDiagram type={node.visualType} />

                            <div className="space-y-3">
                              {node.detailSections.map((sec) => (
                                <div key={sec.heading} className="space-y-1">
                                  <h4 className="font-display font-bold text-sm text-slate-900">
                                    {sec.heading}
                                  </h4>
                                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 leading-relaxed">
                                    {sec.points.map((p, i) => (
                                      <li key={i}>{p}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>

                            <div className="pt-2 border-t border-slate-100 space-y-1.5">
                              <span className="text-xs font-bold text-slate-600 block">
                                Ví dụ minh họa:
                              </span>
                              <ul className="space-y-1.5">
                                {node.examples.map((ex, i) => (
                                  <li
                                    key={i}
                                    className="text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-xl px-3 py-2 border border-slate-200/70"
                                  >
                                    {ex}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-emerald-900">
                            Ghi nhớ: {node.quickRemember}
                          </div>
                        </article>
                      ))}
                    </div>

                    {/* Branch-level Visual Mind Map: Chốt kiến thức cần nhớ in Handbook View */}
                    <div className={`rounded-3xl border-2 ${st.border} ${st.softBg} p-5 sm:p-6 space-y-4`}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <Sparkles className={`w-5 h-5 ${st.badge}`} />
                          <h3 className={`font-display font-extrabold text-base sm:text-lg ${st.badge}`}>
                            Sơ đồ tư duy chốt kiến thức – Nhánh {bIdx + 1}: {branch.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setZoomedBranch(branch);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-slate-950 px-3 py-1.5 rounded-xl bg-white border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Maximize2 className="w-4 h-4" />
                            Phóng to sơ đồ
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpeakBranchSummary(branch)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-slate-950 px-3 py-1.5 rounded-xl bg-white border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            {narration.activeId === `branch:${branch.id}` && narration.status === 'loading' ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : narration.activeId === `branch:${branch.id}` && narration.status === 'playing' ? (
                              <VolumeX className="w-4 h-4" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                            {narration.activeId === `branch:${branch.id}` && narration.status === 'loading'
                              ? 'Đang chuẩn bị giọng...'
                              : narration.activeId === `branch:${branch.id}` && narration.status === 'playing'
                              ? 'Dừng đọc'
                              : 'Nghe đọc sơ đồ'}
                          </button>
                        </div>
                      </div>
                      <BranchSummaryMindMap branch={branch} />
                    </div>
                  </section>
                );
              }
            )}
          </div>
        </div>
      )}

      {/* MODE 3: INTERACTIVE KEYWORD DRAG & DROP + TAP-TO-PLACE */}
      {mode === 'complete' && (
        <div className="space-y-6">
          <EnerSpeechCard message={fillFeedback.text} tone={fillFeedback.tone} />

          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Kho từ khóa khoa học (Kéo thả hoặc chạm để chọn)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Trên điện thoại hoặc bảng tương tác: chạm vào từ khóa bên dưới, sau đó chạm vào ô trống tương ứng.
                </p>
              </div>
              <button
                type="button"
                onClick={resetFillGame}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm lại
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {allKeywords.map((word) => {
                const isUsed = usedKeywords.includes(word);
                const isSelected = selectedKeyword === word;
                return (
                  <button
                    key={word}
                    type="button"
                    disabled={isUsed}
                    draggable={!isUsed}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', word);
                      setSelectedKeyword(word);
                    }}
                    onClick={() => {
                      if (isUsed) return;
                      soundEngine.playClick();
                      setSelectedKeyword(isSelected ? null : word);
                    }}
                    className={`rounded-2xl px-4 py-2.5 text-sm font-bold border-2 transition-all whitespace-nowrap shrink-0 ${
                      isUsed
                        ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-default'
                        : isSelected
                        ? 'bg-sky-600 border-sky-700 text-white shadow-md -translate-y-0.5 cursor-pointer'
                        : 'bg-amber-50 border-amber-300 text-slate-900 hover:bg-amber-100 cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(['light', 'sound', 'heat'] as TopicKey[]).map((branchKey) => {
              const branchSlots = MIND_MAP_FILL_SLOTS.filter((s) => s.branch === branchKey);
              const title = branchKey === 'light' ? 'ÁNH SÁNG' : branchKey === 'sound' ? 'ÂM THANH' : 'NHIỆT';
              const st = branchStyles[branchKey];
              return (
                <div key={branchKey} className={`rounded-3xl bg-white border ${st.border} p-5 shadow-sm space-y-4`}>
                  <div className="flex items-center gap-2.5">
                    {st.icon}
                    <h3 className={`font-display font-extrabold text-base ${st.badge}`}>{title}</h3>
                  </div>

                  <div className="space-y-3">
                    {branchSlots.map((slot) => {
                      const placed = placements[slot.id];
                      return (
                        <div
                          key={slot.id}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const kw = e.dataTransfer.getData('text/plain');
                            if (kw && !placed) tryPlaceKeyword(slot.id, kw);
                          }}
                          onClick={() => {
                            if (!placed && selectedKeyword) {
                              tryPlaceKeyword(slot.id, selectedKeyword);
                            }
                          }}
                          className={`rounded-2xl p-4 border-2 transition-all ${
                            placed
                              ? 'bg-emerald-50 border-emerald-400'
                              : selectedKeyword
                              ? 'bg-sky-50/70 border-dashed border-sky-400 cursor-pointer hover:bg-sky-100/70'
                              : 'bg-slate-50 border-dashed border-slate-300'
                          }`}
                        >
                          <p className="text-sm font-medium text-slate-700 mb-2.5">{slot.prompt}</p>
                          {placed ? (
                            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              {placed}
                            </div>
                          ) : (
                            <span className="text-xs font-semibold text-slate-500">
                              {selectedKeyword ? `Chạm vào đây để đặt "${selectedKeyword}"` : 'Thả từ khóa vào đây'}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('challenges');
              }}
              className="btn-3d btn-3d-emerald inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display font-bold text-base cursor-pointer"
            >
              Chinh phục 3 Viên pha lê ngay
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* FULL-SCREEN ZOOM MODAL FOR CLASSROOM MIND MAP PRESENTATION */}
      {zoomedBranch && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="zoom-mindmap-title"
        >
          <div className="bg-white rounded-3xl max-w-5xl w-full p-5 sm:p-7 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                {branchStyles[zoomedBranch.id].icon}
                <h2 id="zoom-mindmap-title" className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                  Sơ đồ tư duy chốt kiến thức – {zoomedBranch.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSpeakBranchSummary(zoomedBranch)}
                  className="btn-3d btn-3d-blue inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  {narration.activeId === `branch:${zoomedBranch.id}` && narration.status === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : narration.activeId === `branch:${zoomedBranch.id}` && narration.status === 'playing' ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  {narration.activeId === `branch:${zoomedBranch.id}` && narration.status === 'loading'
                    ? 'Đang chuẩn bị...'
                    : narration.activeId === `branch:${zoomedBranch.id}` && narration.status === 'playing'
                    ? 'Dừng đọc'
                    : 'Nghe đọc'}
                </button>
                <button
                  type="button"
                  onClick={() => setZoomedBranch(null)}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                  aria-label="Đóng sơ đồ phóng to"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <BranchSummaryMindMap branch={zoomedBranch} />
          </div>
        </div>
      )}
    </div>
  );
};
