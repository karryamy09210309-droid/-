import { useState, useEffect } from "react";
// @ts-ignore
import confetti from "canvas-confetti";
import { MiniCat } from "./MiniCat";
import type { GameCat, CatType } from "../types";

const GARDEN_CSS = `
@keyframes catWanderX {
  0%,100% { transform: translateX(0px); }
  20%      { transform: translateX(10px); }
  55%      { transform: translateX(14px); }
  80%      { transform: translateX(-7px); }
}
@keyframes catBobY {
  0%,100% { transform: translateY(0px); }
  50%      { transform: translateY(-5px); }
}
@keyframes cloudDrift {
  0%,100% { transform: translateX(0px); }
  50%      { transform: translateX(18px); }
}
@keyframes seedSway {
  0%,100% { transform: rotate(-10deg) scale(1); }
  50%      { transform: rotate(10deg) scale(1.18); }
}
@keyframes sparkleAnim {
  0%,100% { opacity: 0.3; transform: scale(0.7) rotate(0deg); }
  50%      { opacity: 1;   transform: scale(1.3) rotate(180deg); }
}
@keyframes pluckPulse {
  0%,100% { box-shadow: 0 0 0 0 rgba(255,217,80,0.6); }
  50%      { box-shadow: 0 0 0 8px rgba(255,217,80,0); }
}
@keyframes sunPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}
@keyframes floatHeart {
  0%   { opacity: 0; transform: translateY(0) scale(0.5); }
  20%  { opacity: 1; transform: translateY(-10px) scale(1.2); }
  100% { opacity: 0; transform: translateY(-40px) scale(0.8); }
}
@keyframes treeShake {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-2deg); }
  75% { transform: rotate(2deg); }
}
@keyframes leafFall {
  0% { transform: translateY(0) rotate(0); opacity: 1; }
  100% { transform: translateY(100px) rotate(360deg); opacity: 0; }
}
`;

interface GardenCatPos {
  x: number; y: number; dur: number; delay: number; flip: boolean;
}

const CAT_POSITIONS: GardenCatPos[] = [
  { x: 5,  y: 59, dur: 7.0, delay: 0,    flip: false },
  { x: 18, y: 64, dur: 9.0, delay: -2.5, flip: true  },
  { x: 33, y: 61, dur: 8.0, delay: -4.0, flip: false },
  { x: 48, y: 66, dur: 10.0,delay: -1.5, flip: true  },
  { x: 62, y: 60, dur: 7.5, delay: -3.2, flip: false },
  { x: 76, y: 63, dur: 8.5, delay: -5.0, flip: true  },
  { x: 40, y: 70, dur: 9.5, delay: -1.0, flip: false },
];

interface GardenHomeProps {
  cats: GameCat[];
  playerLevel: number;
  playerXp: number;
  playerMaxXp: number;
  seedReady: boolean;
  seedType: CatType;
  onPluck: () => void;
  onPetCat: (catId: string) => void;
  sittingMin: number;
  stepCount: number;
  tasksCompleted: number;
}

export function GardenHome({
  cats, playerLevel, playerXp, playerMaxXp,
  seedReady, seedType, onPluck, onPetCat,
  sittingMin, stepCount, tasksCompleted,
}: GardenHomeProps) {
  const gardenCats = cats.filter(c => c.status === "garden");
  const [countdown, setCountdown] = useState(930);
  const [pettedCatId, setPettedCatId] = useState<string | null>(null);
  const [isTreeShaking, setIsTreeShaking] = useState(false);
  const [isSunPulsing, setIsSunPulsing] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setCountdown(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const handleCatClick = (catId: string) => {
    onPetCat(catId);
    setPettedCatId(catId);
    setTimeout(() => setPettedCatId(null), 1000);
  };

  const handleTreeClick = () => {
    setIsTreeShaking(true);
    setTimeout(() => setIsTreeShaking(false), 500);
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 20,
        spread: 40,
        origin: { x: 0.5, y: 0.4 },
        colors: ["#52a038", "#72c058", "#8fd66a"]
      });
    }
  };

  const handleSunClick = () => {
    setIsSunPulsing(true);
    setTimeout(() => setIsSunPulsing(false), 600);
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { x: 0.9, y: 0.1 },
        colors: ["#fff8b0", "#f8d030", "#ffd950"]
      });
    }
  };

  const handleActivity = () => {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#8fd66a", "#5aaa3c", "#fff8cc", "#ffd950"]
      });
    }
    // 增加隨機步數作為活動回饋
    const randomSteps = Math.floor(Math.random() * 200) + 50;
    alert(`太棒了！你起身活動了一下，增加了 ${randomSteps} 步！`);
  };

  const handleFocus = () => {
    alert("「專注模式」已啟動：30 分鐘內請減少久坐，專注於手邊工作吧！");
  };

  const h = Math.floor(countdown / 3600);
  const m = Math.floor((countdown % 3600) / 60);
  const s = countdown % 60;
  const countdownStr = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  const isSittingAlert = sittingMin > 45;

  return (
    <div className="flex flex-col gap-3 pb-2">
      <style>{GARDEN_CSS}</style>

      {/* XP / Level bar */}
      <div className="px-4">
        <div className="bg-white rounded-2xl px-3 py-2 flex items-center gap-2 shadow-sm">
          <div className="px-2 py-0.5 rounded-full text-white" style={{ fontSize: "0.65rem", fontWeight: 700, background: "linear-gradient(135deg,#8fd66a,#5aaa3c)", flexShrink: 0 }}>
            Lv.{playerLevel}
          </div>
          <div className="flex-1 h-1.5 rounded-full bg-[#d4edca] overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min((playerXp / playerMaxXp) * 100, 100)}%`, background: "linear-gradient(90deg,#8fd66a,#5aaa3c)" }} />
          </div>
          <span style={{ fontSize: "0.62rem", color: "#7a9e6a", flexShrink: 0 }}>{playerXp}/{playerMaxXp} EXP</span>
          {seedReady && (
            <button
              onClick={onPluck}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full active:scale-95 transition-transform"
              style={{ background: "#fff8cc", border: "1.5px solid #ffd950", animation: "pluckPulse 1.5s ease-in-out infinite", flexShrink: 0 }}
            >
              <span style={{ fontSize: "0.85rem", display: "inline-block", animation: "seedSway 1.5s ease-in-out infinite" }}>🌱</span>
              <span style={{ fontSize: "0.6rem", fontWeight: 700, color: "#a07010" }}>拔起！</span>
            </button>
          )}
        </div>
      </div>

      {/* Garden Scene */}
      <div className="mx-4 rounded-3xl overflow-hidden shadow-md relative flex-shrink-0" style={{ height: 210 }}>
        {/* Background SVG: sky + ground + tree + decorations */}
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          viewBox="0 0 358 210"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b0d8f0" />
              <stop offset="55%" stopColor="#c8eec0" />
              <stop offset="55%" stopColor="#8ac860" />
              <stop offset="100%" stopColor="#6aaa48" />
            </linearGradient>
            <radialGradient id="gSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff8b0" />
              <stop offset="100%" stopColor="#f8d030" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Sky + ground */}
          <rect width="358" height="210" fill="url(#gSky)" />

          {/* Sun */}
          <g
            onClick={handleSunClick}
            style={{
              cursor: "pointer",
              transformOrigin: "318px 32px",
              animation: isSunPulsing ? "sunPulse 0.6s ease-in-out" : "none"
            }}
          >
            <circle cx="318" cy="32" r="20" fill="url(#gSun)" filter="url(#glow)" opacity="0.95" />
            {[0,45,90,135,180,225,270,315].map((a) => (
              <line
                key={a}
                x1={318 + 24 * Math.cos((a * Math.PI) / 180)}
                y1={32 + 24 * Math.sin((a * Math.PI) / 180)}
                x2={318 + 32 * Math.cos((a * Math.PI) / 180)}
                y2={32 + 32 * Math.sin((a * Math.PI) / 180)}
                stroke="#f8d030" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"
              />
            ))}
          </g>

          {/* Clouds */}
          <g style={{ animation: "cloudDrift 14s ease-in-out infinite" }}>
            <ellipse cx="75" cy="25" rx="28" ry="13" fill="white" opacity="0.88" />
            <ellipse cx="60" cy="29" rx="17" ry="11" fill="white" opacity="0.88" />
            <ellipse cx="96" cy="29" rx="19" ry="10" fill="white" opacity="0.88" />
          </g>
          <g style={{ animation: "cloudDrift 18s ease-in-out 4s infinite" }}>
            <ellipse cx="210" cy="18" rx="20" ry="9" fill="white" opacity="0.7" />
            <ellipse cx="197" cy="22" rx="13" ry="8" fill="white" opacity="0.7" />
            <ellipse cx="225" cy="22" rx="14" ry="8" fill="white" opacity="0.7" />
          </g>

          {/* Big tree */}
          <g
            onClick={handleTreeClick}
            style={{
              cursor: "pointer",
              transformOrigin: "157px 170px",
              animation: isTreeShaking ? "treeShake 0.1s infinite" : "none"
            }}
          >
            {/* trunk */}
            <rect x="147" y="105" width="20" height="65" rx="6" fill="#8b5e3c" />
            <rect x="153" y="105" width="5" height="65" rx="2" fill="#a87050" opacity="0.5" />
            {/* root bulge */}
            <ellipse cx="157" cy="168" rx="22" ry="6" fill="#7a5030" opacity="0.4" />
            {/* tree hollow */}
            <ellipse cx="157" cy="140" rx="7" ry="8" fill="#5a3820" opacity="0.5" />
            <ellipse cx="157" cy="141" rx="5" ry="6" fill="#3a2010" opacity="0.4" />
            {/* foliage */}
            <circle cx="157" cy="90" r="45" fill="#52a038" />
            <circle cx="127" cy="108" r="32" fill="#62b048" />
            <circle cx="187" cy="108" r="32" fill="#62b048" />
            <circle cx="157" cy="68" r="30" fill="#72c058" />
            <circle cx="145" cy="82" r="22" fill="#7aca60" />
            <circle cx="169" cy="80" r="20" fill="#7aca60" />
            {/* tree sparkles */}
            <circle cx="140" cy="72" r="3" fill="white" opacity="0.55" style={{ animation: "sparkleAnim 3s ease-in-out 0s infinite" }} />
            <circle cx="170" cy="78" r="2.5" fill="white" opacity="0.5" style={{ animation: "sparkleAnim 3s ease-in-out 1s infinite" }} />
            <circle cx="155" cy="58" r="2.5" fill="white" opacity="0.5" style={{ animation: "sparkleAnim 3s ease-in-out 2s infinite" }} />
            <circle cx="180" cy="98" r="2" fill="white" opacity="0.45" style={{ animation: "sparkleAnim 3s ease-in-out 0.5s infinite" }} />
          </g>

          {/* Mushrooms */}
          <rect x="42" y="143" width="9" height="17" rx="2.5" fill="#d8c0a8" />
          <ellipse cx="47" cy="143" rx="15" ry="9" fill="#d84848" />
          <circle cx="42" cy="139" r="2.2" fill="white" opacity="0.85" />
          <circle cx="51" cy="137" r="1.8" fill="white" opacity="0.85" />
          <circle cx="47" cy="135" r="2.2" fill="white" opacity="0.85" />

          {/* Small mushroom */}
          <rect x="295" y="150" width="6" height="12" rx="2" fill="#c8b098" />
          <ellipse cx="298" cy="150" rx="10" ry="6" fill="#c84040" />
          <circle cx="295" cy="148" r="1.5" fill="white" opacity="0.8" />
          <circle cx="301" cy="146" r="1.5" fill="white" opacity="0.8" />

          {/* Flowers */}
          {([
            [260, 153, "#f4a0a8"],
            [275, 157, "#f8d870"],
            [290, 151, "#a0c8f4"],
            [312, 155, "#d4a8e8"],
            [330, 150, "#a8d878"],
          ] as [number, number, string][]).map(([fx, fy, clr], i) => (
            <g key={i}>
              <line x1={fx} y1={fy} x2={fx} y2={fy + 14} stroke="#5a9838" strokeWidth="2.2" />
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  cx={fx + 5 * Math.cos((a * Math.PI) / 180)}
                  cy={fy + 5 * Math.sin((a * Math.PI) / 180)}
                  rx="3.5" ry="3.5"
                  fill={clr}
                />
              ))}
              <circle cx={fx} cy={fy} r="2.5" fill="white" />
            </g>
          ))}

          {/* Pebble path */}
          {[80, 100, 120, 240, 260].map((px, i) => (
            <ellipse key={i} cx={px} cy={172} rx={4 + (i % 2)} ry={2.5} fill="#c8b898" opacity="0.5" />
          ))}

          {/* Ground line details */}
          <path d="M0 165 Q90 158 180 163 Q270 168 358 162 L358 210 L0 210 Z" fill="#5a9838" opacity="0.5" />
        </svg>

        {/* Animated cats on ground */}
        {gardenCats.slice(0, 7).map((cat, idx) => {
          const pos = CAT_POSITIONS[idx % CAT_POSITIONS.length];
          const isPetted = pettedCatId === cat.id;
          return (
            <div
              key={cat.id}
              onClick={() => handleCatClick(cat.id)}
              className="cursor-pointer"
              style={{
                position: "absolute",
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                zIndex: 2,
                transition: "transform 0.2s",
              }}
            >
              {isPetted && (
                <div
                  className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none"
                  style={{ animation: "floatHeart 1s ease-out forwards", fontSize: "1.2rem" }}
                >
                  ❤️
                </div>
              )}
              <div style={{ animation: `catWanderX ${pos.dur}s ease-in-out ${pos.delay}s infinite` }}>
                <div style={{ transform: pos.flip ? "scaleX(-1)" : "scaleX(1)" }}>
                  <div
                    style={{
                      animation: `catBobY ${pos.dur * 0.42}s ease-in-out ${pos.delay * 0.6}s infinite`,
                      transform: isPetted ? "scale(1.2)" : "scale(1)",
                      transition: "transform 0.2s",
                    }}
                  >
                    <MiniCat
                      type={cat.type}
                      size={33}
                      expression={isPetted ? "happy" : (cat.happiness > 60 ? "happy" : "tired")}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Seed sprout */}
        {seedReady && (
          <button
            onClick={onPluck}
            style={{
              position: "absolute",
              right: "8%",
              bottom: "14%",
              background: "none",
              border: "none",
              cursor: "pointer",
              zIndex: 3,
            }}
          >
            <div className="flex flex-col items-center gap-0.5">
              <span style={{ fontSize: "1.8rem", display: "block", animation: "seedSway 2s ease-in-out infinite" }}>🌱</span>
              <div className="rounded-full px-1.5 py-0.5" style={{ background: "rgba(255,248,180,0.95)", fontSize: "0.5rem", fontWeight: 700, color: "#907010" }}>
                點我拔起
              </div>
            </div>
          </button>
        )}

        {/* Alert overlay when sitting too long */}
        {isSittingAlert && (
          <div className="absolute bottom-2 left-2 right-2 flex items-center gap-2 px-3 py-1.5 rounded-2xl" style={{ background: "rgba(255,248,200,0.95)", border: "1.5px solid #ffd950", zIndex: 4 }}>
            <span style={{ fontSize: "1rem" }}>😿</span>
            <span style={{ fontSize: "0.63rem", fontWeight: 700, color: "#a07010", flex: 1 }}>
              你已久坐 {sittingMin} 分鐘！小貓們很擔心你～
            </span>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="px-4">
        <div className="grid grid-cols-3 gap-2">
          {([
            { label: "久坐時間", value: `${Math.floor(sittingMin / 60)}h ${sittingMin % 60}m`, icon: "🪑", alert: isSittingAlert },
            { label: "今日步數", value: `${stepCount.toLocaleString()}步`, icon: "👟", alert: false },
            { label: "任務完成", value: `${tasksCompleted} 項`, icon: "✅", alert: false },
          ] as { label: string; value: string; icon: string; alert: boolean }[]).map(({ label, value, icon, alert }) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-2.5 shadow-sm flex flex-col items-center gap-0.5"
              style={{ border: alert ? "1.5px solid #ffd950" : "1.5px solid transparent" }}
            >
              <span style={{ fontSize: "1.2rem" }}>{icon}</span>
              <span style={{ fontSize: "0.7rem", fontWeight: 700, color: alert ? "#b08010" : "#2d4a22" }}>{value}</span>
              <span style={{ fontSize: "0.57rem", color: "#7a9e6a" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Countdown + activity */}
      <div className="px-4">
        <div className="bg-white rounded-2xl p-3 shadow-sm flex items-center justify-between">
          <div>
            <div style={{ fontSize: "0.65rem", color: "#7a9e6a" }}>距下次提醒</div>
            <div style={{ fontSize: "1.7rem", fontWeight: 800, color: "#5aaa3c", fontVariantNumeric: "tabular-nums", letterSpacing: "0.04em", lineHeight: 1.1 }}>
              {countdownStr}
            </div>
            <div style={{ fontSize: "0.6rem", color: "#aac0a0", marginTop: "2px" }}>超過就要起身動一動！</div>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={handleActivity}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl text-white active:scale-95 transition-transform"
              style={{ background: "linear-gradient(135deg,#6dc84a,#4a9e2e)" }}
            >
              <span style={{ fontSize: "1rem" }}>🏃</span>
              <span style={{ fontSize: "0.72rem", fontWeight: 700 }}>立即活動</span>
            </button>
            <button
              onClick={handleFocus}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl active:scale-95 transition-transform"
              style={{ background: "#e8f5e2", border: "1.5px solid #b8e0a8" }}
            >
              <span style={{ fontSize: "1rem" }}>⏱️</span>
              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#2d4a22" }}>開始專注</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cat count summary */}
      <div className="px-4">
        <div className="bg-white rounded-2xl px-3 py-2.5 shadow-sm flex items-center gap-2">
          <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#2d4a22" }}>貓咪隊伍</span>
          <div className="flex gap-1.5 flex-1">
            {(["leopard_cat", "black_bear", "sika_deer", "magpie"] as CatType[]).map(type => {
              const count = cats.filter(c => c.type === type).length;
              if (count === 0) return null;
              return (
                <div key={type} className="flex items-center gap-0.5">
                  <MiniCat type={type} size={20} />
                  <span style={{ fontSize: "0.6rem", fontWeight: 700, color: "#2d4a22" }}>×{count}</span>
                </div>
              );
            })}
          </div>
          <span style={{ fontSize: "0.62rem", color: "#7a9e6a" }}>{gardenCats.length} 在花園 · {cats.length - gardenCats.length} 探險中</span>
        </div>
      </div>
    </div>
  );
}
