import { useState } from "react";
import { MiniCat, CAT_TYPE_CONFIG } from "./MiniCat";
import type { GameCat, Expedition, CatType } from "../types";

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div className="h-1.5 rounded-full bg-[#e0e0e0] overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min((value / max) * 100, 100)}%`, background: color }}
      />
    </div>
  );
}

interface SquadPageProps {
  cats: GameCat[];
  expeditions: Expedition[];
  onPetCat: (id: string) => void;
}

export function SquadPage({ cats, expeditions, onPetCat }: SquadPageProps) {
  const [filterType, setFilterType] = useState<CatType | "all">("all");
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);

  const filteredCats = filterType === "all" ? cats : cats.filter(c => c.type === filterType);
  const gardenCats = filteredCats.filter(c => c.status === "garden");
  const missionCats = filteredCats.filter(c => c.status === "mission");

  const getExpedition = (missionId: string) => expeditions.find(e => e.id === missionId);

  const handleInteract = (id: string) => {
    onPetCat(id);
    setSelectedCatId(id);
    setTimeout(() => setSelectedCatId(null), 600);
  };

  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      {/* Type Filter */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#2d4a22" }}>動物圖鑑庫</span>
          <button
            onClick={() => setFilterType("all")}
            className="text-[0.6rem] font-bold text-[#5aaa3c] hover:underline"
          >
            清除篩選
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {(["leopard_cat", "black_bear", "sika_deer", "magpie", "salmon", "macaque", "pheasant", "serow"] as CatType[]).map(type => {
            const cfg = CAT_TYPE_CONFIG[type];
            const count = cats.filter(c => c.type === type).length;
            const isActive = filterType === type;
            if (count === 0 && !isActive) return null;
            return (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`flex flex-col items-center gap-1 p-2 min-w-[60px] rounded-2xl transition-all ${isActive ? "ring-2 ring-[#5aaa3c]" : ""}`}
                style={{ background: cfg.lightColor }}
              >
                <MiniCat type={type} size={28} />
                <span style={{ fontSize: "0.5rem", fontWeight: 800, color: cfg.color }}>{cfg.badge} {count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Garden cats */}
      {gardenCats.length > 0 && (
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <span style={{ fontSize: "1rem" }}>🌿</span>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#2d4a22" }}>棲息地中</span>
            <span className="px-1.5 py-0.5 rounded-full" style={{ fontSize: "0.58rem", fontWeight: 600, background: "#e8f5e2", color: "#5aaa3c" }}>
              {gardenCats.length}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {gardenCats.map(cat => {
              const cfg = CAT_TYPE_CONFIG[cat.type];
              const isInteracting = selectedCatId === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => handleInteract(cat.id)}
                  className={`flex items-center gap-3 p-2.5 rounded-2xl cursor-pointer active:scale-95 transition-all ${isInteracting ? "ring-2 ring-pink-300" : ""}`}
                  style={{ background: cfg.lightColor, border: `1.5px solid ${cfg.color}20` }}
                >
                  <div className="relative">
                    <MiniCat
                      type={cat.type}
                      size={48}
                      expression={isInteracting ? "happy" : (cat.happiness > 70 ? "happy" : cat.happiness > 40 ? "tired" : "sleeping")}
                      level={cat.level}
                    />
                    {isInteracting && (
                      <div className="absolute -top-4 -right-2 text-sm animate-bounce">❤️</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "#2d4a22" }}>{cat.name}</span>
                      <span
                        className="px-1.5 py-0.5 rounded-full text-white"
                        style={{ fontSize: "0.52rem", fontWeight: 700, background: cfg.color, flexShrink: 0 }}
                      >
                        {cfg.badge} {cfg.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                      <span style={{ fontSize: "0.58rem", color: cfg.color, fontWeight: 700 }}>Lv.{cat.level}</span>
                      <div className="flex-1">
                        <ProgressBar value={cat.xp} max={cat.maxXp} color={`linear-gradient(90deg,${cfg.gradFrom},${cfg.gradTo})`} />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 flex items-center gap-1">
                        <span style={{ fontSize: "0.6rem" }}>💓</span>
                        <div className="h-1 rounded-full bg-gray-200 flex-1 overflow-hidden">
                          <div className="h-full bg-pink-400 transition-all duration-300" style={{ width: `${cat.happiness}%` }} />
                        </div>
                      </div>
                      <span style={{ fontSize: "0.55rem", color: "#7a9e6a" }}>點擊互動</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mission cats */}
      {missionCats.length > 0 && (
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <span style={{ fontSize: "1rem" }}>🗺️</span>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#2d4a22" }}>探險中</span>
            <span className="px-1.5 py-0.5 rounded-full" style={{ fontSize: "0.58rem", fontWeight: 600, background: "#f0e8fc", color: "#8860c0" }}>
              {missionCats.length}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {missionCats.map(cat => {
              const cfg = CAT_TYPE_CONFIG[cat.type];
              const exp = cat.missionId ? getExpedition(cat.missionId) : undefined;
              return (
                <div
                  key={cat.id}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#f4f4f4]"
                >
                  <div style={{ opacity: 0.65, flexShrink: 0 }}>
                    <MiniCat type={cat.type} size={48} expression="tired" level={cat.level} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "#666" }}>{cat.name}</span>
                      <span
                        className="px-1.5 py-0.5 rounded-full"
                        style={{ fontSize: "0.52rem", fontWeight: 700, background: "#e0e0e0", color: "#888", flexShrink: 0 }}
                      >
                        {cfg.badge} {cfg.name}
                      </span>
                    </div>
                    {exp && (
                      <div style={{ fontSize: "0.62rem", color: "#888" }}>
                        🗺️ {exp.name}
                      </div>
                    )}
                    <div style={{ fontSize: "0.6rem", color: "#aaa", marginTop: "2px" }}>
                      探險中…返回後可獲得 EXP
                    </div>
                  </div>
                  <span style={{ fontSize: "1.3rem" }}>🚀</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Achievements hint */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#2d4a22", marginBottom: "10px" }}>🏅 生物圖鑑</div>
        <div className="grid grid-cols-4 gap-2">
          {(["leopard_cat", "black_bear", "sika_deer", "magpie", "salmon", "macaque", "pheasant", "serow"] as CatType[]).map(type => {
            const cfg = CAT_TYPE_CONFIG[type];
            const unlocked = cats.some(c => c.type === type);
            return (
              <div
                key={type}
                className="flex flex-col items-center gap-1 p-2 rounded-2xl"
                style={{ background: unlocked ? cfg.lightColor : "#f0f0f0", opacity: unlocked ? 1 : 0.5 }}
              >
                <div style={{ filter: unlocked ? "none" : "grayscale(100%)" }}>
                  <MiniCat type={type} size={30} />
                </div>
                <span style={{ fontSize: "0.58rem", fontWeight: 600, color: unlocked ? cfg.color : "#aaa" }}>
                  {unlocked ? cfg.name : "???"}
                </span>
                <span style={{ fontSize: "0.52rem", color: unlocked ? cfg.color : "#ccc" }}>
                  {unlocked ? cfg.domain : "未解鎖"}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: "0.6rem", color: "#aaa", textAlign: "center", marginTop: "8px" }}>
          利用步數在地圖中探索，解鎖更多奇特生物！
        </div>
      </div>
    </div>
  );
}
