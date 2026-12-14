import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  LampDesk,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  ASSETS,
  CLASSIFY_OBJECTS,
  getRandomEncourage,
  getRandomPraise,
  SortableObjectItem,
} from '../data/curriculum';
import { AppProgressState, ScreenId } from '../store/useAppState';
import { soundEngine } from '../utils/audio';
import {
  ConfettiBurst,
  EnerSpeechCard,
  EnergyCrystalSvg,
  ObjectIllustrationSvg,
  SafeImage,
} from './VisualAssets';

interface LightKingdomProps {
  state: AppProgressState;
  onCompleteTask: (task: 'lightClassify' | 'lightPuppet' | 'lightHouseShadow') => void;
  onNavigate: (screen: ScreenId) => void;
}

export const LightKingdom: React.FC<LightKingdomProps> = ({
  state,
  onCompleteTask,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<1 | 2 | 3>(1);
  const [showConfetti, setShowConfetti] = useState(false);

  // --- GAME 1: CLASSIFY LIGHT OBJECTS ---
  const [placedLight, setPlacedLight] = useState<Record<string, 'transparent' | 'opaque'>>(() =>
    state.tasks.lightClassify
      ? Object.fromEntries(CLASSIFY_OBJECTS.map((o) => [o.id, o.lightGroup]))
      : {}
  );
  const [selectedObjId, setSelectedObjId] = useState<SortableObjectItem['id'] | null>(null);
  const [classifyMsg, setClassifyMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Kéo thả (hoặc chạm chọn vật rồi chạm vào nhóm) để phân loại 4 đồ vật nhé!',
  });

  // --- GAME 2: SHADOW PUPPET STAGE ---
  // puppetPos: distance from lamp (15 = very close -> huge shadow, 82 = close to screen -> smaller neat shadow)
  const [puppetPos, setPuppetPos] = useState<number>(24);
  const [puppetCharacter, setPuppetCharacter] = useState<'rabbit' | 'turtle'>('rabbit');
  const [puppetAnswer, setPuppetAnswer] = useState<string | null>(
    state.tasks.lightPuppet ? 'far' : null
  );
  const [puppetMsg, setPuppetMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Hãy kéo thanh trượt để di chuyển con rối gần hoặc xa đèn chiếu và quan sát bóng trên màn hình!',
  });

  // --- GAME 3: HOUSE SHADOW & COMPASS ---
  // sunAngle: 0 = Morning (East), 50 = Noon (Overhead), 100 = Afternoon (West)
  const [sunTime, setSunTime] = useState<number>(12);
  const [houseAnswer, setHouseAnswer] = useState<string | null>(
    state.tasks.lightHouseShadow ? 'west' : null
  );
  const [houseMsg, setHouseMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Hãy thử di chuyển Mặt Trời từ buổi sáng sang buổi chiều để quan sát hướng đổ của bóng ngôi nhà!',
  });

  const crystalUnlocked =
    state.tasks.lightClassify && state.tasks.lightPuppet && state.tasks.lightHouseShadow;

  const triggerCrystalCheck = (justCompleted: 'lightClassify' | 'lightPuppet' | 'lightHouseShadow') => {
    onCompleteTask(justCompleted);
    const nextLightClassify = justCompleted === 'lightClassify' || state.tasks.lightClassify;
    const nextLightPuppet = justCompleted === 'lightPuppet' || state.tasks.lightPuppet;
    const nextLightHouse = justCompleted === 'lightHouseShadow' || state.tasks.lightHouseShadow;
    if (nextLightClassify && nextLightPuppet && nextLightHouse) {
      soundEngine.playCrystalFanfare();
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 4800);
    } else {
      soundEngine.playSuccess();
    }
  };

  // Game 1 handlers
  const handleDropLight = (objId: SortableObjectItem['id'], targetGroup: 'transparent' | 'opaque') => {
    const obj = CLASSIFY_OBJECTS.find((o) => o.id === objId);
    if (!obj) return;
    if (obj.lightGroup === targetGroup) {
      const next = { ...placedLight, [objId]: targetGroup };
      setPlacedLight(next);
      setSelectedObjId(null);
      if (Object.keys(next).length === CLASSIFY_OBJECTS.length) {
        triggerCrystalCheck('lightClassify');
        setClassifyMsg({
          tone: 'success',
          text: `${getRandomPraise()} Em đã phân loại chính xác cả 4 vật! ${obj.lightExplain}`,
        });
      } else {
        soundEngine.playSuccess();
        setClassifyMsg({
          tone: 'success',
          text: `${getRandomPraise()} ${obj.lightExplain}`,
        });
      }
    } else {
      soundEngine.playGentleHint();
      setClassifyMsg({
        tone: 'hint',
        text: `${getRandomEncourage()} Gợi ý: Khi chiếu đèn pin vào "${obj.name}", em có nhìn xuyên qua được không?`,
      });
    }
  };

  // Game 2 optical physics calculation
  // Lamp x = 68, Screen x = 520. Puppet x ranges from 135 (pos 15) to 440 (pos 85).
  const lampX = 68;
  const screenX = 515;
  const puppetX = lampX + 60 + ((puppetPos - 15) / 70) * 320;
  // Proportional shadow height: closer to lamp => larger shadow
  const distToLamp = puppetX - lampX;
  const distScreenToLamp = screenX - lampX;
  const rawScale = distScreenToLamp / distToLamp;
  const shadowHeight = Math.min(240, Math.max(58, 52 * rawScale));
  const isShadowFittingScreen = shadowHeight <= 125;

  const handlePuppetQuestion = (choice: string) => {
    if (choice === 'far') {
      setPuppetAnswer('far');
      if (puppetPos < 60) {
        setPuppetPos(76);
      }
      triggerCrystalCheck('lightPuppet');
      setPuppetMsg({
        tone: 'success',
        text: `${getRandomPraise()} Chính xác! Khi giữ cố định đèn và màn chiếu, di chuyển con rối ra xa nguồn sáng (về gần màn chiếu) sẽ làm bóng nhỏ gọn hơn.`,
      });
    } else {
      soundEngine.playGentleHint();
      setPuppetMsg({
        tone: 'hint',
        text: `${getRandomEncourage()} Em hãy thử kéo thanh trượt con rối về phía màn chiếu (xa đèn) để xem bóng thay đổi thế nào nhé!`,
      });
    }
  };

  // Game 3 sun & shadow physics
  // sunTime 0..100 -> East (right side of compass diagram) to West (left side)
  // Let's orient compass naturally: Top = Bắc, Bottom = Nam (house front faces Nam), Right = Đông, Left = Tây
  // Actually wait: standard map compass! Bắc = Top, Nam = Bottom, Đông = Right, Tây = Left.
  // So in the morning (sunTime ~ 10), Sun is on the RIGHT (Đông), sunlight shines from Right -> Left, so the shadow stretches to the LEFT (Tây)!
  const sunRad = ((15 + (sunTime / 100) * 150) * Math.PI) / 180; // 15 deg (East/Right) to 165 deg (West/Left)
  const sunCenterX = 280;
  const sunCenterY = 230;
  const sunOrbitR = 205;
  const sunX = sunCenterX + Math.cos(sunRad) * sunOrbitR;
  const sunY = sunCenterY - Math.sin(sunRad) * 155;

  // Shadow direction opposite sunX relative to house center (280, 195)
  const sunOffsetRatio = (sunX - 280) / 205; // +1 at East (morning), 0 at Noon, -1 at West (afternoon)
  const shadowTipX = 280 - sunOffsetRatio * 145;
  const timeOfDayLabel =
    sunTime < 35 ? 'Buổi sáng (Mặt Trời ở phía Đông)' : sunTime <= 65 ? 'Buổi trưa (Mặt Trời trên đỉnh đầu)' : 'Buổi chiều (Mặt Trời ở phía Tây)';
  const shadowDirLabel =
    sunTime < 35 ? 'Đổ về phía Tây' : sunTime <= 65 ? 'Bóng ngắn ngay quanh ngôi nhà' : 'Đổ về phía Đông';

  const handleHouseQuestion = (choice: string) => {
    if (choice === 'west') {
      setHouseAnswer('west');
      setSunTime(12);
      triggerCrystalCheck('lightHouseShadow');
      setHouseMsg({
        tone: 'success',
        text: `${getRandomPraise()} Buổi sáng Mặt Trời ở phía Đông nên ánh sáng chiếu từ phía Đông sang, làm bóng ngôi nhà đổ về phía Tây!`,
      });
    } else {
      soundEngine.playGentleHint();
      setHouseMsg({
        tone: 'hint',
        text: `${getRandomEncourage()} Em hãy đặt Mặt Trời vào buổi sáng (phía Đông) trên mô hình rồi quan sát chiếc bóng đang hướng về chữ nào trên la bàn nhé!`,
      });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <ConfettiBurst active={showConfetti} />

      {/* World Banner Header */}
      <div className="rounded-3xl bg-white border border-amber-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-8 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-800">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('challenges');
                  }}
                  className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  3 Thử thách
                </button>
                <span aria-hidden="true">/</span>
                <span>Thử thách 1 · Chủ đề Ánh sáng</span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                Vương quốc Ánh sáng
              </h1>
              <p className="text-sm text-slate-600">
                Hoàn thành cả 3 trò chơi để khôi phục Viên pha lê Ánh sáng cho Thành phố Năng Lượng.
              </p>
            </div>

            {/* Sub-game tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 1 as const, label: '1. Ai phân loại giỏi?', done: state.tasks.lightClassify },
                { id: 2 as const, label: '2. Sân khấu bóng kỳ diệu', done: state.tasks.lightPuppet },
                { id: 3 as const, label: '3. Bí mật chiếc bóng', done: state.tasks.lightHouseShadow },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(t.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === t.id
                      ? 'bg-amber-500 border-amber-600 text-slate-950 shadow-sm'
                      : 'bg-amber-50/70 border-amber-200 text-slate-700 hover:bg-amber-100'
                  }`}
                >
                  {t.done && <CheckCircle2 className="w-4 h-4 text-emerald-700" />}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 relative min-h-[160px] bg-amber-950 flex items-center justify-center p-5">
            <SafeImage
              src={ASSETS.lightKingdom}
              alt="Vương quốc Ánh sáng"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              fallbackTitle="Vương quốc Ánh sáng"
            />
            <div className="relative z-10 flex flex-col items-center text-center text-white">
              <EnergyCrystalSvg
                topic="light"
                restored={crystalUnlocked}
                size={66}
                className={crystalUnlocked ? 'animate-float' : 'opacity-80'}
              />
              <span className="font-display font-bold text-sm mt-1">
                {crystalUnlocked ? 'Đã nhận Pha lê Ánh sáng!' : 'Pha lê Ánh sáng đang chờ'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* TAB 1: AI PHÂN LOẠI GIỎI */}
      {activeTab === 1 && (
        <div className="space-y-5">
          <EnerSpeechCard message={classifyMsg.text} tone={classifyMsg.tone} />

          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900">
                  Trò chơi 1: Ai phân loại giỏi?
                </h2>
                <p className="text-sm text-slate-600">
                  Kéo thả từng đồ vật vào đúng nhóm (hoặc chạm vào đồ vật rồi chạm vào ô nhóm).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPlacedLight({});
                  setSelectedObjId(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Xếp lại
              </button>
            </div>

            {/* Unplaced Objects Shelf */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {CLASSIFY_OBJECTS.map((item) => {
                const isPlaced = Boolean(placedLight[item.id]);
                const isSelected = selectedObjId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isPlaced}
                    draggable={!isPlaced}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedObjId(item.id);
                    }}
                    onClick={() => {
                      if (isPlaced) return;
                      soundEngine.playClick();
                      setSelectedObjId(isSelected ? null : item.id);
                    }}
                    className={`rounded-2xl border-2 p-4 flex flex-col items-center text-center transition-all ${
                      isPlaced
                        ? 'bg-slate-50 border-slate-200 opacity-45 cursor-default'
                        : isSelected
                        ? 'bg-amber-50 border-amber-500 shadow-md -translate-y-1 cursor-pointer'
                        : 'bg-white border-slate-200 hover:border-amber-400 hover:shadow-sm cursor-grab'
                    }`}
                  >
                    <ObjectIllustrationSvg id={item.id} size={70} />
                    <span className="font-display font-bold text-sm text-slate-900 mt-2">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-500 mt-0.5">{item.shortDesc}</span>
                  </button>
                );
              })}
            </div>

            {/* 2 Drop Bins */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  group: 'transparent' as const,
                  title: 'Vật cho ánh sáng truyền qua',
                  hint: 'Ánh sáng đi xuyên qua được, ta nhìn rõ vật phía sau',
                  accent: 'border-amber-400 bg-amber-50/60',
                },
                {
                  group: 'opaque' as const,
                  title: 'Vật cản ánh sáng',
                  hint: 'Ánh sáng không truyền qua được, tạo thành bóng phía sau',
                  accent: 'border-slate-400 bg-slate-50/80',
                },
              ].map((bin) => {
                const itemsInBin = CLASSIFY_OBJECTS.filter((o) => placedLight[o.id] === bin.group);
                return (
                  <div
                    key={bin.group}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const id = e.dataTransfer.getData('text/plain') as SortableObjectItem['id'];
                      if (id && !placedLight[id]) handleDropLight(id, bin.group);
                    }}
                    onClick={() => {
                      if (selectedObjId && !placedLight[selectedObjId]) {
                        handleDropLight(selectedObjId, bin.group);
                      }
                    }}
                    className={`rounded-2xl border-2 border-dashed p-5 min-h-[180px] transition-all ${bin.accent} ${
                      selectedObjId ? 'ring-2 ring-amber-400 cursor-pointer hover:brightness-98' : ''
                    }`}
                  >
                    <h3 className="font-display font-bold text-lg text-slate-900">{bin.title}</h3>
                    <p className="text-xs text-slate-600 mt-0.5 mb-4">{bin.hint}</p>

                    {itemsInBin.length === 0 ? (
                      <div className="rounded-xl bg-white/70 border border-slate-200/80 py-6 text-center text-xs font-semibold text-slate-500">
                        {selectedObjId ? 'Chạm vào đây để thả vật đã chọn' : 'Kéo đồ vật thả vào nhóm này'}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2.5">
                        {itemsInBin.map((obj) => (
                          <div
                            key={obj.id}
                            className="inline-flex items-center gap-2 rounded-xl bg-white border border-emerald-300 px-3 py-2 shadow-xs"
                          >
                            <ObjectIllustrationSvg id={obj.id} size={34} />
                            <span className="text-sm font-bold text-emerald-900">{obj.name}</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {state.tasks.lightClassify && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(2);
                  }}
                  className="btn-3d btn-3d-amber inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display font-bold text-sm cursor-pointer"
                >
                  Sang Trò chơi 2: Sân khấu bóng kỳ diệu
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SÂN KHẤU BÓNG KỲ DIỆU */}
      {activeTab === 2 && (
        <div className="space-y-5">
          <EnerSpeechCard message={puppetMsg.text} tone={puppetMsg.tone} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Optical Canvas/SVG Stage */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <LampDesk className="w-5 h-5 text-amber-600" />
                  <h2 className="font-display font-bold text-lg text-slate-900">
                    Sân khấu kể chuyện “Rùa và Thỏ” của bạn An
                  </h2>
                </div>
                <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPuppetCharacter('rabbit');
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      puppetCharacter === 'rabbit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Con rối Thỏ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPuppetCharacter('turtle');
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      puppetCharacter === 'turtle' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Con rối Rùa
                  </button>
                </div>
              </div>

              {/* Optical Simulation SVG */}
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                <svg viewBox="0 0 600 280" className="w-full h-auto block" role="img" aria-label="Mô phỏng đèn chiếu, con rối và bóng trên màn chiếu">
                  {/* Dark theater background */}
                  <rect width="600" height="280" fill="#0F172A" />
                  {/* Stage floor */}
                  <rect x="0" y="232" width="600" height="48" fill="#1E293B" />
                  {/* Rail track */}
                  <line x1="120" y1="242" x2="460" y2="242" stroke="#475569" strokeWidth="6" strokeLinecap="round" />

                  {/* Light beam cone from lamp to screen */}
                  <polygon
                    points={`${lampX + 18},148 ${screenX},${148 - shadowHeight * 0.72} ${screenX},${148 + shadowHeight * 0.72}`}
                    fill="#FDE68A"
                    opacity="0.22"
                  />
                  {/* Upper & lower ray dashed lines */}
                  <line
                    x1={lampX + 18}
                    y1={148}
                    x2={screenX}
                    y2={Math.max(24, 148 - shadowHeight * 0.55)}
                    stroke="#FBBF24"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.7"
                  />
                  <line
                    x1={lampX + 18}
                    y1={148}
                    x2={screenX}
                    y2={Math.min(232, 148 + shadowHeight * 0.55)}
                    stroke="#FBBF24"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.7"
                  />

                  {/* Fixed Lamp (Left) */}
                  <g transform="translate(26, 118)">
                    <rect x="14" y="64" width="12" height="50" rx="3" fill="#64748B" />
                    <rect x="2" y="108" width="36" height="10" rx="4" fill="#94A3B8" />
                    <rect x="4" y="16" width="34" height="28" rx="6" fill="#F59E0B" />
                    <polygon points="36,16 56,6 56,54 36,44" fill="#D97706" />
                    <ellipse cx="56" cy="30" rx="4" ry="20" fill="#FEF08A" />
                  </g>
                  <text x="54" y="266" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FDE68A">
                    Đèn chiếu (Cố định)
                  </text>

                  {/* Fixed Projection Screen (Right) */}
                  <rect x="515" y="24" width="64" height="208" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
                  {/* Target ideal frame box on screen */}
                  <rect x="520" y="76" width="54" height="114" rx="4" fill="none" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" />

                  {/* Dynamic Shadow silhouette on the screen */}
                  <g
                    transform={`translate(547, 146) scale(${(shadowHeight / 95).toFixed(2)})`}
                    opacity="0.82"
                  >
                    {puppetCharacter === 'rabbit' ? (
                      <g fill="#0F172A">
                        <ellipse cx="-6" cy="-34" rx="4.5" ry="15" transform="rotate(-12 -6 -34)" />
                        <ellipse cx="5" cy="-34" rx="4.5" ry="15" transform="rotate(10 5 -34)" />
                        <circle cx="0" cy="-14" r="11" />
                        <ellipse cx="0" cy="10" rx="14" ry="18" />
                        <circle cx="-13" cy="18" r="5" />
                      </g>
                    ) : (
                      <g fill="#0F172A">
                        <ellipse cx="0" cy="4" rx="20" ry="13" />
                        <circle cx="20" cy="0" r="8" />
                        <rect x="-14" y="14" width="7" height="10" rx="3" />
                        <rect x="7" y="14" width="7" height="10" rx="3" />
                      </g>
                    )}
                  </g>
                  <text x="547" y="266" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E2E8F0">
                    Màn chiếu (Cố định)
                  </text>

                  {/* Movable Puppet on Stick */}
                  <g transform={`translate(${puppetX}, 148)`}>
                    <line x1="0" y1="22" x2="0" y2="94" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="0" cy="94" r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                    {puppetCharacter === 'rabbit' ? (
                      <g>
                        <ellipse cx="-6" cy="-32" rx="4.5" ry="14" fill="#FDE68A" stroke="#B45309" strokeWidth="2" transform="rotate(-12 -6 -32)" />
                        <ellipse cx="6" cy="-32" rx="4.5" ry="14" fill="#FDE68A" stroke="#B45309" strokeWidth="2" transform="rotate(10 6 -32)" />
                        <circle cx="0" cy="-12" r="11" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
                        <circle cx="4" cy="-14" r="2" fill="#1E293B" />
                        <ellipse cx="0" cy="10" rx="13" ry="16" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
                      </g>
                    ) : (
                      <g>
                        <ellipse cx="0" cy="4" rx="19" ry="12" fill="#10B981" stroke="#065F46" strokeWidth="2" />
                        <circle cx="19" cy="0" r="7.5" fill="#6EE7B7" stroke="#065F46" strokeWidth="2" />
                        <circle cx="22" cy="-2" r="1.8" fill="#0F172A" />
                        <rect x="-13" y="13" width="6" height="9" rx="2.5" fill="#059669" />
                        <rect x="7" y="13" width="6" height="9" rx="2.5" fill="#059669" />
                      </g>
                    )}
                  </g>
                </svg>
              </div>

              {/* Position Slider with explicit measurement */}
              <div className="space-y-2 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label htmlFor="puppet-slider" className="font-bold text-slate-800">
                    Vị trí con rối so với đèn chiếu
                  </label>
                  <span className="font-mono-num font-bold text-amber-800">
                    Cách đèn: {puppetPos} cm · Kích thước bóng:{' '}
                    {isShadowFittingScreen ? 'Vừa đẹp' : 'Quá lớn'}
                  </span>
                </div>
                <input
                  id="puppet-slider"
                  type="range"
                  min={15}
                  max={85}
                  value={puppetPos}
                  onChange={(e) => setPuppetPos(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2.5 cursor-pointer"
                />
                <div className="flex justify-between text-xs font-semibold text-slate-500">
                  <span>Gần đèn (Bóng rất lớn)</span>
                  <span>Ra xa đèn / Gần màn chiếu (Bóng nhỏ hơn)</span>
                </div>
              </div>
            </div>

            {/* Right: Concept Question Panel */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <p className="text-xs font-bold text-amber-700">Câu hỏi thực hành</p>
                <h3 className="font-display font-bold text-lg text-slate-900 mt-1 leading-snug">
                  “Bóng của con rối trên màn hình quá lớn. Em hãy giúp bạn An làm cho bóng nhỏ hơn mà không thay màn hình.”
                </h3>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'near',
                    text: 'Di chuyển con rối lại gần đèn chiếu hơn.',
                  },
                  {
                    id: 'far',
                    text: 'Di chuyển con rối ra xa nguồn sáng, về phía màn chiếu (giữ cố định đèn và màn chiếu).',
                  },
                  {
                    id: 'paint',
                    text: 'Tô màu sáng hơn lên con rối.',
                  },
                ].map((opt) => {
                  const isCorrectSelected = puppetAnswer === 'far' && opt.id === 'far';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePuppetQuestion(opt.id)}
                      className={`w-full rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-all cursor-pointer ${
                        isCorrectSelected
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50 hover:border-amber-400'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {isCorrectSelected && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        <span>{opt.text}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {state.tasks.lightPuppet && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(3);
                  }}
                  className="btn-3d btn-3d-amber w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer"
                >
                  Sang Trò chơi 3: Bí mật chiếc bóng
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BÍ MẬT CHIẾC BÓNG */}
      {activeTab === 3 && (
        <div className="space-y-5">
          <EnerSpeechCard message={houseMsg.text} tone={houseMsg.tone} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive 3D-Perspective House & Compass */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-600" />
                  <h2 className="font-display font-bold text-lg text-slate-900">
                    Mô hình Ngôi nhà quay về hướng Nam & La bàn
                  </h2>
                </div>
                <span className="text-xs font-bold text-amber-800">{shadowDirLabel}</span>
              </div>

              <div className="rounded-2xl overflow-hidden border border-sky-200 bg-sky-100">
                <svg viewBox="0 0 560 310" className="w-full h-auto block" role="img" aria-label="Mô hình ngôi nhà quay hướng Nam, Mặt Trời và bóng đổ">
                  <defs>
                    <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7DD3FC" />
                      <stop offset="100%" stopColor="#E0F2FE" />
                    </linearGradient>
                  </defs>
                  {/* Sky */}
                  <rect width="560" height="175" fill="url(#skyDay)" />
                  {/* Sun orbit dashed arc */}
                  <path d="M75 180 Q280 -10 485 180" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />

                  {/* Ground / Compass Yard */}
                  <rect x="0" y="168" width="560" height="142" fill="#D9F99D" />
                  <ellipse cx="280" cy="238" rx="220" ry="56" fill="#BEF264" stroke="#84CC16" strokeWidth="2" />

                  {/* 4 Compass Directions */}
                  <text x="280" y="190" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1E293B">
                    BẮC
                  </text>
                  <text x="280" y="302" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B91C1C">
                    NAM (Mặt trước nhà)
                  </text>
                  <text x="518" y="242" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
                    ĐÔNG
                  </text>
                  <text x="44" y="242" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
                    TÂY
                  </text>

                  {/* Dynamic Cast Shadow Polygon */}
                  <polygon
                    points={`245,244 315,244 ${shadowTipX + 26},254 ${shadowTipX - 26},226`}
                    fill="#334155"
                    opacity="0.48"
                  />

                  {/* Isometric 3D-styled House Facing South */}
                  <g transform="translate(232, 168)">
                    {/* Side wall */}
                    <polygon points="82,24 102,16 102,68 82,78" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
                    {/* Front wall facing South */}
                    <rect x="12" y="24" width="70" height="54" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                    {/* Door facing South */}
                    <rect x="38" y="46" width="18" height="32" rx="2" fill="#92400E" />
                    <circle cx="52" cy="63" r="1.8" fill="#FBBF24" />
                    {/* Windows */}
                    <rect x="19" y="37" width="13" height="13" rx="2" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
                    <rect x="62" y="37" width="13" height="13" rx="2" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
                    {/* Roof */}
                    <polygon points="4,26 47,-6 90,26" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
                    <polygon points="47,-6 90,26 108,18 65,-12" fill="#C2410C" stroke="#9A3412" strokeWidth="1.5" />
                  </g>

                  {/* Sunlight Rays from Sun to House */}
                  <line x1={sunX} y1={sunY} x2="280" y2="210" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="7 5" opacity="0.8" />

                  {/* Movable Sun */}
                  <g transform={`translate(${sunX}, ${sunY})`}>
                    <circle cx="0" cy="0" r="24" fill="#FDE047" opacity="0.4" />
                    <circle cx="0" cy="0" r="16" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
                  </g>
                </svg>
              </div>

              {/* Sun Time Slider + Presets */}
              <div className="space-y-3 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label htmlFor="sun-slider" className="font-bold text-slate-800 inline-flex items-center gap-1.5">
                    <Sun className="w-4 h-4 text-amber-500" />
                    Vị trí Mặt Trời
                  </label>
                  <span className="text-xs font-bold text-amber-800">{timeOfDayLabel}</span>
                </div>
                <input
                  id="sun-slider"
                  type="range"
                  min={5}
                  max={95}
                  value={sunTime}
                  onChange={(e) => setSunTime(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2.5 cursor-pointer"
                />
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Buổi sáng (Đông)', val: 12 },
                    { label: 'Buổi trưa (Đỉnh đầu)', val: 50 },
                    { label: 'Buổi chiều (Tây)', val: 88 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSunTime(preset.val);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-amber-400 cursor-pointer whitespace-nowrap"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Question */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <p className="text-xs font-bold text-amber-700">Câu hỏi giải mã</p>
                <h3 className="font-display font-bold text-lg text-slate-900 mt-1">
                  “Buổi sáng trời nắng, bóng của ngôi nhà đổ về hướng nào? Vì sao?”
                </h3>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'east',
                    text: 'Đổ về phía Đông vì Mặt Trời mọc ở phía Đông.',
                  },
                  {
                    id: 'west',
                    text: 'Đổ về phía Tây vì buổi sáng Mặt Trời ở phía Đông chiếu tới.',
                  },
                  {
                    id: 'north',
                    text: 'Đổ về phía Bắc vì ngôi nhà quay về hướng Nam.',
                  },
                  {
                    id: 'south',
                    text: 'Đổ về phía Nam vì ánh sáng truyền cong.',
                  },
                ].map((opt) => {
                  const isCorrectSelected = houseAnswer === 'west' && opt.id === 'west';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleHouseQuestion(opt.id)}
                      className={`w-full rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-all cursor-pointer ${
                        isCorrectSelected
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50 hover:border-amber-400'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {isCorrectSelected && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        <span>{opt.text}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {crystalUnlocked && (
                <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-amber-900 font-display font-bold">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                    Chúc mừng! Em đã khôi phục Viên pha lê Ánh sáng!
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onNavigate('sound');
                    }}
                    className="btn-3d btn-3d-blue w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-display font-bold text-sm cursor-pointer"
                  >
                    Tiếp tục: Thành phố Âm thanh
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
