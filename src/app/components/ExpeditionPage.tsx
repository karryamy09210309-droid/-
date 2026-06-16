import { useState, useEffect } from "react";
import { MiniCat, CAT_TYPE_CONFIG } from "./MiniCat";
import type { GameCat, Expedition, CatType } from "../types";

const EXPEDITION_CSS = `
@keyframes returnGlow {
  0%,100% { box-shadow: 0 0 0 0 rgba(90,170,60,0.4); }
  50%      { box-shadow: 0 0 0 6px rgba(90,170,60,0); }
}
`;

const EXPEDITION_EMOJI: Record<string, string> = {
  m1: "🤸", m2: "💧", m3: "🧘", m4: "🌙", m5: "🥾",
};

function MissionTimer({ startedAt, durationMin }: { startedAt: number; durationMin: number }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(t);
  }, []);
  const elapsed = (now - startedAt) / 1000 / 60;
  const pct = Math.min((elapsed / durationMin) * 100, 100);
  const remaining = Math.max(durationMin - elapsed, 0);
  const h = Math.floor(remaining / 60);
  const m = Math.ceil(remaining % 60);
  const label = h > 0 ? `${h}h ${m}m` : `${m}m`;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span style={{ fontSize: "0.6rem", color: "#7a9e6a" }}>探險進度</span>
        <span style={{ fontSize: "0.6rem", color: "#7a9e6a" }}>
          {pct >= 100 ? "✅ 可領取！" : `剩 ${label}`}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#e0e0e0] overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${pct}%`,
            background: pct >= 100
              ? "linear-gradient(90deg,#f8d070,#5aaa3c)"
              : "linear-gradient(90deg,#8fd66a,#5aaa3c)",
          }}
        />
      </div>
    </div>
  );
}

interface ExpeditionPageProps {
  cats: GameCat[];
  expeditions: Expedition[];
  onAssign: (missionId: string, catIds: string[]) => void;
  onRecall: (missionId: string) => void;
  onCollect: (missionId: string) => void;
}

export function ExpeditionPage({ cats, expeditions, onAssign, onRecall, onCollect }: ExpeditionPageProps) {
  const [assigningMission, setAssigningMission] = useState<string | null>(null);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);

  const available = expeditions.filter(e => e.status === "available");
  const inProgress = expeditions.filter(e => e.status === "inProgress");
  const completed = expeditions.filter(e => e.status === "complete");

  const activeMission = assigningMission ? expeditions.find(e => e.id === assigningMission) : null;
  const eligibleCats = activeMission
    ? cats.filter(c => c.status === "garden" && c.type === activeMission.requiredType)
    : [];

  const isReady = (exp: Expedition) =>
    exp.startedAt !== undefined && (Date.now() - exp.startedAt) / 1000 / 60 >= exp.durationMin;

  const handleToggleCat = (catId: string) => {
    setSelectedCats(prev =>
      prev.includes(catId) ? prev.filter(c => c !== catId) : [...prev, catId]
    );
  };

  const handleConfirm = () => {
    if (assigningMission) {
      onAssign(assigningMission, selectedCats);
      setAssigningMission(null);
      setSelectedCats([]);
    }
  };

  const handleCancel = () => {
    setAssigningMission(null);
    setSelectedCats([]);
  };

  return (
    <div className="flex flex-col gap-3 px-4 py-3 relative">
      <style>{EXPEDITION_CSS}</style>

      {/* In progress */}
      {inProgress.length > 0 && (
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <span style={{ fontSize: "1rem" }}>🗺️</span>
            <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#2d4a22" }}>探險進行中</span>
          </div>
          <div className="flex flex-col gap-3">
            {inProgress.map(exp => {
              const cfg = CAT_TYPE_CONFIG[exp.requiredType];
              const assignedCatObjs = cats.filter(c => exp.assignedCats.includes(c.id));
              const ready = isReady(exp);
              return (
                <div
                  key={exp.id}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    border: `1.5px solid ${ready ? "#5aaa3c" : cfg.color + "40"}`,
                    animation: ready ? "returnGlow 1.5s ease-in-out infinite" : "none",
                  }}
                >
                  <div
                    className="px-3 py-2 flex items-center gap-2"
                    style={{ background: `linear-gradient(135deg,${cfg.color}28,${cfg.color}10)` }}
                  >
                    <span style={{ fontSize: "1.3rem" }}>{EXPEDITION_EMOJI[exp.id] || "🚀"}</span>
                    <div className="flex-1">
                      <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#2d4a22" }}>{exp.name}</span>
                      {ready && (
                        <div style={{ fontSize: "0.6rem", color: "#5aaa3c", fontWeight: 600 }}>🎉 探險完成！快來領取獎勵</div>
                      )}
                    </div>
                    <div className="flex gap-1">
                      {assignedCatObjs.map(c => (
                        <MiniCat key={c.id} type={c.type} size={26} expression={ready ? "happy" : "tired"} />
                      ))}
                    </div>
                  </div>
                  <div className="px-3 py-2 bg-white">
                    {exp.startedAt && (
                      <MissionTimer startedAt={exp.startedAt} durationMin={exp.durationMin} />
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span style={{ fontSize: "0.62rem", color: "#7a9e6a" }}>
                        +{exp.xpReward} EXP 獎勵
                      </span>
                      <div className="flex gap-1.5">
                        {!ready && (
                          <button
                            onClick={() => onRecall(exp.id)}
                            className="px-2.5 py-1 rounded-xl active:scale-95 transition-transform"
                            style={{ fontSize: "0.65rem", fontWeight: 600, background: "#f0f0f0", color: "#888" }}
                          >
                            召回
                          </button>
                        )}
                        {ready && (
                          <button
                            onClick={() => onCollect(exp.id)}
                            className="px-3 py-1.5 rounded-xl text-white active:scale-95 transition-transform"
                            style={{ fontSize: "0.7rem", fontWeight: 700, background: "linear-gradient(135deg,#6dc84a,#4a9e2e)" }}
                          >
                            🎉 領取獎勵
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-1.5 mb-3">
          <span style={{ fontSize: "1rem" }}>⚡</span>
          <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#2d4a22" }}>可出發的探險</span>
        </div>
        <div className="flex flex-col gap-3">
          {available.map(exp => {
            const cfg = CAT_TYPE_CONFIG[exp.requiredType];
            const availCount = cats.filter(c => c.status === "garden" && c.type === exp.requiredType).length;
            const canSend = availCount >= exp.requiredCount;
            return (
              <div
                key={exp.id}
                className="rounded-2xl overflow-hidden"
                style={{ border: `1.5px solid ${cfg.color}30` }}
              >
                <div
                  className="px-3 pt-2.5 pb-0 flex items-start gap-3"
                  style={{ background: `linear-gradient(135deg,${cfg.color}15,transparent)` }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: cfg.lightColor }}
                  >
                    <span style={{ fontSize: "1.4rem" }}>{EXPEDITION_EMOJI[exp.id] || "🚀"}</span>
                  </div>
                  <div className="flex-1">
                    <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2d4a22" }}>{exp.name}</div>
                    <div style={{ fontSize: "0.62rem", color: "#7a9e6a", marginTop: "1px" }}>{exp.desc}</div>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span
                        className="px-2 py-0.5 rounded-full text-white"
                        style={{ fontSize: "0.55rem", fontWeight: 700, background: cfg.color }}
                      >
                        {cfg.badge} {cfg.name} ×{exp.requiredCount}
                      </span>
                      <span style={{ fontSize: "0.58rem", color: "#7a9e6a" }}>
                        ⏱ {exp.durationMin >= 60 ? `${exp.durationMin / 60}h` : `${exp.durationMin}m`}
                      </span>
                      <span style={{ fontSize: "0.58rem", fontWeight: 600, color: "#5aaa3c" }}>
                        +{exp.xpReward} EXP
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-3 pb-2.5 pt-2 flex items-center justify-between">
                  <span style={{ fontSize: "0.6rem", color: canSend ? "#5aaa3c" : "#e07030", fontWeight: 600 }}>
                    {canSend
                      ? `✅ 可用 ${cfg.name}：${availCount} 隻`
                      : `⚠️ ${cfg.name} 不足（有 ${availCount}，需 ${exp.requiredCount}）`}
                  </span>
                  <button
                    onClick={() => canSend && setAssigningMission(exp.id)}
                    disabled={!canSend}
                    className="px-3 py-1.5 rounded-xl active:scale-95 transition-transform"
                    style={{
                      fontSize: "0.7rem", fontWeight: 700,
                      background: canSend ? cfg.color : "#e0e0e0",
                      color: canSend ? "white" : "#aaa",
                    }}
                  >
                    {canSend ? "派遣貓咪" : "缺貓咪"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Completed */}
      {completed.length > 0 && (
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#2d4a22", marginBottom: "8px" }}>✅ 已完成</div>
          <div className="flex flex-col gap-1.5">
            {completed.map(exp => (
              <div key={exp.id} className="flex items-center gap-2 p-2 rounded-xl bg-[#f8f8f8]">
                <span style={{ fontSize: "1rem", opacity: 0.45 }}>{EXPEDITION_EMOJI[exp.id] || "🚀"}</span>
                <span style={{ fontSize: "0.72rem", color: "#aaa", textDecoration: "line-through", flex: 1 }}>
                  {exp.name}
                </span>
                <span style={{ fontSize: "0.62rem", color: "#5aaa3c", fontWeight: 600 }}>
                  +{exp.xpReward} EXP 已領
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cat assignment sheet */}
      {assigningMission && activeMission && (
        <>
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.25)", zIndex: 10 }}
            onClick={handleCancel}
          />
          <div
            className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-5"
            style={{ zIndex: 11, boxShadow: "0 -8px 32px rgba(0,0,0,0.15)" }}
          >
            <div className="w-10 h-1 rounded-full bg-[#d4edca] mx-auto mb-4" />
            <div style={{ fontSize: "0.9rem", fontWeight: 800, color: "#2d4a22", marginBottom: "2px" }}>
              選擇要派遣的貓咪
            </div>
            <div style={{ fontSize: "0.68rem", color: "#7a9e6a", marginBottom: "14px" }}>
              {activeMission.name} · 需要 {activeMission.requiredCount} 隻{" "}
              {CAT_TYPE_CONFIG[activeMission.requiredType].name}
            </div>

            {eligibleCats.length === 0 ? (
              <div className="flex flex-col items-center py-6 gap-2">
                <span style={{ fontSize: "2rem" }}>😿</span>
                <span style={{ fontSize: "0.78rem", color: "#aaa" }}>
                  沒有可用的 {CAT_TYPE_CONFIG[activeMission.requiredType].name}！
                </span>
                <span style={{ fontSize: "0.65rem", color: "#bbb" }}>
                  等待正在探險的貓咪回來
                </span>
              </div>
            ) : (
              <div className="flex gap-3 flex-wrap mb-5">
                {eligibleCats.map(cat => {
                  const selected = selectedCats.includes(cat.id);
                  const cfg = CAT_TYPE_CONFIG[cat.type];
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleToggleCat(cat.id)}
                      className="flex flex-col items-center gap-1 p-2.5 rounded-2xl transition-all active:scale-90"
                      style={{
                        background: selected ? cfg.lightColor : "#f8f8f8",
                        border: selected ? `2px solid ${cfg.color}` : "2px solid transparent",
                        minWidth: 68,
                      }}
                    >
                      <MiniCat type={cat.type} size={44} level={cat.level} expression="happy" />
                      <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "#2d4a22" }}>{cat.name}</span>
                      <span style={{ fontSize: "0.58rem", color: "#7a9e6a" }}>Lv.{cat.level}</span>
                      {selected && (
                        <span style={{ fontSize: "0.55rem", fontWeight: 700, color: cfg.color }}>✓ 選中</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                className="flex-1 py-3 rounded-2xl"
                style={{ background: "#f0f0f0", color: "#888", fontSize: "0.8rem", fontWeight: 600 }}
              >
                取消
              </button>
              <button
                onClick={handleConfirm}
                disabled={selectedCats.length < activeMission.requiredCount}
                className="flex-1 py-3 rounded-2xl text-white active:scale-95 transition-transform"
                style={{
                  background:
                    selectedCats.length >= activeMission.requiredCount
                      ? CAT_TYPE_CONFIG[activeMission.requiredType].color
                      : "#ccc",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                }}
              >
                出發！({selectedCats.length}/{activeMission.requiredCount})
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
