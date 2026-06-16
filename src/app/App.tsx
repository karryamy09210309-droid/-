import { useState } from "react";
import {
  Home, Map, Cat, Users, User,
  Bell, Menu, ChevronRight, Trophy,
  Settings, ShoppingBag, BookOpen, Award, X
} from "lucide-react";
import { GardenHome } from "./components/GardenHome";
import { SquadPage } from "./components/SquadPage";
import { DiscoveryMap } from "./components/DiscoveryMap";
import { AuthPage } from "./components/AuthPage";
import { MiniCat, CAT_TYPE_CONFIG } from "./components/MiniCat";
import type { GameCat, Expedition, CatType } from "./types";

type Tab = "home" | "expedition" | "squad" | "social" | "profile";

const TABS: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home",       label: "棲息地", icon: Home },
  { id: "expedition", label: "地圖", icon: Map  },
  { id: "squad",      label: "收集", icon: Cat  },
  { id: "social",     label: "社群", icon: Users },
  { id: "profile",    label: "我的", icon: User  },
];

const INITIAL_CATS: GameCat[] = [
  { id: "c1", name: "石寶", type: "leopard_cat",  level: 4, xp: 280, maxXp: 400, status: "garden",  happiness: 90 },
  { id: "c2", name: "熊大", type: "black_bear",  level: 2, xp: 80,  maxXp: 200, status: "garden",  happiness: 75 },
  { id: "c3", name: "梅花", type: "sika_deer",  level: 3, xp: 150, maxXp: 300, status: "garden",  happiness: 85 },
  { id: "c4", name: "小藍", type: "magpie", level: 3, xp: 200, maxXp: 300, status: "garden",  happiness: 80 },
];

const INITIAL_EXPEDITIONS: Expedition[] = [
  {
    id: "m1", name: "淺山探險", desc: "巡視石虎的棲息地",
    requiredType: "leopard_cat",  requiredCount: 1, durationMin: 30,  xpReward: 50,
    status: "available", assignedCats: [],
  },
  {
    id: "m2", name: "高山巡禮", desc: "尋找黑熊的足跡",
    requiredType: "black_bear", requiredCount: 1, durationMin: 120, xpReward: 40,
    status: "available", assignedCats: [],
  },
];

const NEW_CAT_NAMES: Record<CatType, string[]> = {
  leopard_cat: ["石寶", "小石", "斑斑", "阿虎", "小石虎"],
  black_bear:  ["熊大", "黑黑", "ＶＶ", "山神", "大黑"],
  sika_deer:   ["梅花", "鹿鹿", "小點", "花花", "呦呦"],
  magpie:      ["小藍", "鵲兒", "長尾", "藍藍", "飛飛"],
  salmon:      ["櫻花", "鉤吻", "小鮭", "悠遊", "銀銀"],
  macaque:     ["猴哥", "小獼", "吱吱", "山大王", "皮皮"],
  pheasant:    ["帝王", "霧影", "紫翼", "小雉", "華麗"],
  serow:       ["長鬃", "羊羊", "岩岩", "跳跳", "山羊"],
};

function SocialPage() {
  const [liked, setLiked] = useState<number[]>([]);
  const leaderboard = [
    { id: 1, rank: 1, name: "健康達人",   avatar: "🏆", score: 980, change: "↑2", isMe: false },
    { id: 2, rank: 2, name: "運動王者",   avatar: "🥈", score: 860, change: "↑1", isMe: false },
    { id: 3, rank: 3, name: "活力小子",   avatar: "🥉", score: 820, change: "—",  isMe: false },
    { id: 4, rank: 4, name: "早起鳥兒",   avatar: "🐦", score: 750, change: "↓1", isMe: false },
    { id: 5, rank: 5, name: "動感少女",   avatar: "💃", score: 720, change: "↑3", isMe: false },
    { id: 6, rank: 6, name: "我 (你)",    avatar: "🍃", score: 690, change: "↑2", isMe: true  },
  ];

  const handleLike = (id: number) => {
    if (liked.includes(id)) return;
    setLiked([...liked, id]);
  };

  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#2d4a22" }}>🏆 本週步數排行榜</div>
          <Trophy size={16} className="text-[#f8d030]" />
        </div>
        <div className="flex flex-col gap-2">
          {leaderboard.map(u => (
            <div
              key={u.id}
              className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${u.isMe ? "border border-[#5aaa3c]/30" : ""}`}
              style={{ background: u.isMe ? "#e8f5e2" : "#f8f8f8" }}
            >
              <span style={{ fontSize: "1rem", width: 24, textAlign: "center", fontWeight: 800 }}>{u.rank}</span>
              <span style={{ fontSize: "1.1rem" }}>{u.avatar}</span>
              <div className="flex-1">
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#2d4a22" }}>{u.name}</div>
                <div style={{ fontSize: "0.6rem", color: "#7a9e6a" }}>{u.score} pts · {u.change}</div>
              </div>
              {!u.isMe && (
                <button
                  onClick={() => handleLike(u.id)}
                  className={`p-2 rounded-xl transition-all active:scale-90 ${liked.includes(u.id) ? "bg-pink-100 text-pink-500" : "bg-white text-gray-300"}`}
                >
                  <Trophy size={14} className={liked.includes(u.id) ? "fill-pink-500" : ""} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#2d4a22" }}>🌍 星球即時動態</div>
          <button className="text-[0.6rem] font-bold text-[#5aaa3c]">查看更多</button>
        </div>
        {[
          { name: "健康達人", action: "發現了稀有的櫻花鉤吻鮭！", time: "2分鐘前", type: "salmon" as CatType },
          { name: "運動王者", action: "剛剛走完 10,000 步！", time: "15分鐘前", type: "macaque" as CatType },
          { name: "活力小子", action: "連續打卡第 21 天！", time: "1小時前", type: "sika_deer" as CatType },
        ].map((item, i) => (
          <div key={i} className="flex flex-col gap-2 py-3 border-b border-[#f0f0f0] last:border-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#f0f7ed] flex items-center justify-center">
                <MiniCat type={item.type} size={24} />
              </div>
              <div className="flex-1">
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#2d4a22" }}>{item.name}</div>
                <div style={{ fontSize: "0.65rem", color: "#7a9e6a" }}>{item.action}</div>
              </div>
              <span style={{ fontSize: "0.58rem", color: "#aaa" }}>{item.time}</span>
            </div>
            <div className="flex gap-2 pl-10">
              <button className="px-3 py-1 rounded-full bg-[#f8f8f8] text-[0.6rem] font-bold text-gray-400 hover:bg-pink-50 hover:text-pink-400 transition-colors">讚</button>
              <button className="px-3 py-1 rounded-full bg-[#f8f8f8] text-[0.6rem] font-bold text-gray-400 hover:bg-blue-50 hover:text-blue-400 transition-colors">留言</button>
              <button className="px-3 py-1 rounded-full bg-[#f8f8f8] text-[0.6rem] font-bold text-gray-400 hover:bg-green-50 hover:text-green-400 transition-colors">送禮</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProfilePageProps {
  cats: GameCat[];
  playerLevel: number;
  playerXp: number;
  playerMaxXp: number;
  playerName: string;
  onLogout: () => void;
}

function ProfilePage({ cats, playerLevel, playerXp, playerMaxXp, playerName, onLogout }: ProfilePageProps) {
  const stats = [
    { label: "連續打卡", value: "12天", icon: "🔥" },
    { label: "累計步數", value: "42,800", icon: "👟" },
    { label: "獲得成就", value: "14枚", icon: "🏆" },
  ];
  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="bg-white rounded-3xl p-5 shadow-sm flex flex-col items-center gap-3">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-[#e8f5e2] flex items-center justify-center">
            <MiniCat type="leopard_cat" size={52} expression="happy" />
          </div>
          <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full text-white" style={{ fontSize: "0.6rem", fontWeight: 700, background: "#5aaa3c" }}>
            Lv.{playerLevel}
          </div>
        </div>
        <div style={{ fontSize: "1rem", fontWeight: 800, color: "#2d4a22" }}>{playerName} 的星球</div>
        <div style={{ fontSize: "0.72rem", color: "#7a9e6a" }}>動物觀察家 · {cats.length} 隻生物</div>
        <div className="w-full">
          <div className="flex justify-between mb-1">
            <span style={{ fontSize: "0.62rem", color: "#7a9e6a" }}>探險家 EXP</span>
            <span style={{ fontSize: "0.62rem", color: "#2d4a22", fontWeight: 600 }}>{playerXp}/{playerMaxXp}</span>
          </div>
          <div className="h-2 rounded-full bg-[#d4edca] overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${(playerXp / playerMaxXp) * 100}%`, background: "linear-gradient(90deg,#8fd66a,#5aaa3c)" }} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 w-full mt-1">
          {stats.map(s => (
            <div key={s.label} className="flex flex-col items-center p-3 rounded-2xl bg-[#e8f5e2] gap-1">
              <span style={{ fontSize: "1.2rem" }}>{s.icon}</span>
              <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#2d4a22" }}>{s.value}</span>
              <span style={{ fontSize: "0.6rem", color: "#7a9e6a" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cat type achievements */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#2d4a22", marginBottom: "10px" }}>物種收集進度</div>
        <div className="grid grid-cols-4 gap-2">
          {(["leopard_cat", "black_bear", "sika_deer", "magpie"] as CatType[]).map(type => {
            const cfg = CAT_TYPE_CONFIG[type];
            const count = cats.filter(c => c.type === type).length;
            return (
              <div key={type} className="flex flex-col items-center gap-1 p-2 rounded-2xl" style={{ background: cfg.lightColor }}>
                <MiniCat type={type} size={30} />
                <span style={{ fontSize: "0.72rem", fontWeight: 800, color: cfg.color }}>×{count}</span>
                <span style={{ fontSize: "0.55rem", color: cfg.darkColor }}>{cfg.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-sm flex flex-col gap-2">
        {[
          { label: "帳號設定", msg: "帳號功能目前僅供預覽" },
          { label: "通知設定", msg: "通知推播已開啟" },
          { label: "健康目標", msg: "您的目標是每天 8000 步" },
          { label: "關於久坐星球", msg: "由 葉面設計 團隊開發 v0.0.1" }
        ].map(item => (
          <button
            key={item.label}
            onClick={() => alert(item.msg)}
            className="flex items-center justify-between p-3 rounded-2xl bg-[#f8f8f8] active:scale-95 transition-transform"
          >
            <span style={{ fontSize: "0.82rem", color: "#2d4a22", fontWeight: 600 }}>{item.label}</span>
            <ChevronRight size={16} className="text-[#7a9e6a]" />
          </button>
        ))}
        <button
          onClick={onLogout}
          className="flex items-center justify-center p-3 rounded-2xl bg-[#fff0f0] active:scale-95 transition-transform mt-2"
        >
          <span style={{ fontSize: "0.82rem", color: "#d4183d", fontWeight: 700 }}>登出帳號</span>
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [cats, setCats] = useState<GameCat[]>(INITIAL_CATS);
  const [expeditions, setExpeditions] = useState<Expedition[]>(INITIAL_EXPEDITIONS);
  const [playerXp, setPlayerXp] = useState(320);
  const [playerLevel, setPlayerLevel] = useState(5);
  const [seedReady, setSeedReady] = useState(true);
  const [seedType, setSeedType] = useState<CatType>("leopard_cat");
  const [pluckedCat, setPluckedCat] = useState<GameCat | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  const addNotification = (text: string) => {
    setNotifications(prev => [text, ...prev].slice(0, 10));
  };

  const handlePetCat = (catId: string) => {
    setCats(prev => prev.map(c => {
      if (c.id === catId) {
        return {
          ...c,
          happiness: Math.min(c.happiness + 5, 100),
          xp: Math.min(c.xp + 2, c.maxXp)
        };
      }
      return c;
    }));
  };

  const playerMaxXp = playerLevel * 100;

  const handleAssign = (missionId: string, catIds: string[]) => {
    setCats(prev =>
      prev.map(c => catIds.includes(c.id) ? { ...c, status: "mission", missionId } : c)
    );
    setExpeditions(prev =>
      prev.map(e =>
        e.id === missionId
          ? { ...e, status: "inProgress", assignedCats: catIds, startedAt: Date.now() }
          : e
      )
    );
  };

  const handleRecall = (missionId: string) => {
    setCats(prev =>
      prev.map(c => c.missionId === missionId ? { ...c, status: "garden", missionId: undefined } : c)
    );
    setExpeditions(prev =>
      prev.map(e =>
        e.id === missionId
          ? { ...e, status: "available", assignedCats: [], startedAt: undefined }
          : e
      )
    );
  };

  const handleCollect = (missionId: string) => {
    const exp = expeditions.find(e => e.id === missionId);
    if (!exp) return;
    setPlayerXp(prev => {
      let nx = prev + exp.xpReward;
      if (nx >= playerMaxXp) {
        setPlayerLevel(l => l + 1);
        nx = nx - playerMaxXp;
      }
      return nx;
    });
    setCats(prev =>
      prev.map(c =>
        exp.assignedCats.includes(c.id)
          ? {
            ...c,
            status: "garden",
            missionId: undefined,
            xp: Math.min(c.xp + Math.floor(exp.xpReward / exp.requiredCount), c.maxXp),
            happiness: Math.min(c.happiness + 15, 100),
          }
          : c
      )
    );
    setExpeditions(prev =>
      prev.map(e => e.id === missionId ? { ...e, status: "complete", assignedCats: [] } : e)
    );
  };

  const handlePluck = () => {
    const nameList = NEW_CAT_NAMES[seedType];
    const newName = nameList[Math.floor(Math.random() * nameList.length)];
    const newCat: GameCat = {
      id: `c${Date.now()}`,
      name: newName,
      type: seedType,
      level: 1,
      xp: 0,
      maxXp: 100,
      status: "garden",
      happiness: 100,
    };
    setCats(prev => [...prev, newCat]);
    setPluckedCat(newCat);
    setSeedReady(false);
    setTimeout(() => setPluckedCat(null), 2500);
    // New seed grows in 30s
    setTimeout(() => {
      const types: CatType[] = ["leopard_cat", "black_bear", "sika_deer", "magpie"];
      setSeedType(types[Math.floor(Math.random() * types.length)]);
      setSeedReady(true);
    }, 30000);
  };

  const handleDiscoverAnimal = (type: CatType) => {
    const nameList = NEW_CAT_NAMES[type];
    const newName = nameList[Math.floor(Math.random() * nameList.length)];
    const newAnimal: GameCat = {
      id: `a${Date.now()}`,
      name: newName,
      type: type,
      level: 1,
      xp: 0,
      maxXp: 100,
      status: "garden",
      happiness: 100,
    };
    setCats(prev => [...prev, newAnimal]);
    setPluckedCat(newAnimal);
    addNotification(`新發現！捕獲了 ${newName}`);
    setTimeout(() => setPluckedCat(null), 2500);
  };

  const missionCount = expeditions.filter(e => e.status === "inProgress").length;
  const readyCount = expeditions.filter(e => {
    if (e.status !== "inProgress" || !e.startedAt) return false;
    return (Date.now() - e.startedAt) / 1000 / 60 >= e.durationMin;
  }).length;

  if (!isLoggedIn) {
    return <AuthPage onLogin={(name) => {
      setPlayerName(name);
      setIsLoggedIn(true);
    }} />;
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#b8d8a8]">
      <div
        className="relative flex flex-col overflow-hidden shadow-2xl"
        style={{
          width: "min(390px, 100%)",
          height: "min(844px, 100vh)",
          background: "#eaf6e2",
          borderRadius: "clamp(0px, 2vw, 40px)",
        }}
      >
        {/* Sidebar Overlay */}
        {showSidebar && (
          <div
            className="absolute inset-0 bg-black/40 z-[100] animate-in fade-in duration-300"
            onClick={() => setShowSidebar(false)}
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-2xl p-6 flex flex-col gap-6 animate-in slide-in-from-left duration-300"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#e8f5e2] flex items-center justify-center">
                    <MiniCat type="leopard_cat" size={20} />
                  </div>
                  <span className="font-bold text-[#2d4a22]">久坐星球</span>
                </div>
                <button onClick={() => setShowSidebar(false)} className="p-1 text-gray-400">
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {[
                  { icon: BookOpen, label: "動物指南", msg: "這裡記錄了所有可發現的物種！目前已發現 8 種台灣特有生物。" },
                  { icon: Award, label: "成就獎勵", msg: "您目前的走路里程已達成 '台灣探險家' 成就！" },
                  { icon: ShoppingBag, label: "能量商店", msg: "可以用步數兌換誘餌，吸引稀有動物出現。" },
                  { icon: Trophy, label: "遠征排行", msg: "看看誰是這週走最遠的探險家？" },
                  { icon: Settings, label: "偏好設定", msg: "可調整通知頻率與地圖樣式。" },
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      addNotification(item.label);
                      alert(item.msg);
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#f0f7ed] active:scale-95 transition-all text-[#2d4a22]"
                  >
                    <item.icon size={18} className="text-[#5aaa3c]" />
                    <span className="text-sm font-bold">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-auto bg-[#f8f8f8] p-4 rounded-[24px]">
                <div className="text-[0.65rem] text-[#7a9e6a] font-bold mb-1">版本資訊</div>
                <div className="text-[0.7rem] text-[#2d4a22] font-medium leading-relaxed">
                  Beta v0.0.1<br/>
                  保護台灣生態，從走路開始！
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-3 pb-1 flex-shrink-0">
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2d4a22" }}>9:41</span>
          <div className="flex gap-1 items-center">
            <span style={{ fontSize: "0.65rem", color: "#2d4a22" }}>▌▌▌▌</span>
            <span style={{ fontSize: "0.65rem", color: "#2d4a22" }}>WiFi</span>
            <span style={{ fontSize: "0.65rem", color: "#2d4a22" }}>🔋</span>
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 flex-shrink-0 relative">
          <button
            className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-sm active:bg-gray-50"
            onClick={() => setShowSidebar(true)}
          >
            <Menu size={18} className="text-[#2d4a22]" />
          </button>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: "1.1rem" }}>🪐</span>
            <span style={{ fontSize: "0.95rem", fontWeight: 800, color: "#2d4a22" }}>久坐星球</span>
          </div>
          <button
            className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-sm relative active:bg-gray-50"
            onClick={() => setShowNotifPanel(!showNotifPanel)}
          >
            <Bell size={18} className="text-[#2d4a22]" />
            {(readyCount > 0 || notifications.length > 0) && (
              <span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#d4183d] flex items-center justify-center"
                style={{ fontSize: "0.55rem", color: "white", fontWeight: 700 }}
              >
                {readyCount + (notifications.length > 0 ? 1 : 0)}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifPanel && (
            <div className="absolute top-12 right-4 w-64 bg-white rounded-2xl shadow-xl z-50 p-3 border border-[#e8f5e2] animate-in fade-in slide-in-from-top-2">
              <div className="text-[0.7rem] font-bold text-[#7a9e6a] mb-2 px-1">最新通知</div>
              <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                {notifications.length === 0 && readyCount === 0 ? (
                  <div className="text-[0.65rem] text-gray-400 py-4 text-center">暫無新通知</div>
                ) : (
                  <>
                    {readyCount > 0 && (
                      <div className="bg-[#e8f5e2] p-2 rounded-xl flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#5aaa3c]" />
                        <span className="text-[0.65rem] font-bold text-[#2d4a22]">有 {readyCount} 個探險獎勵可領取！</span>
                      </div>
                    )}
                    {notifications.map((n, i) => (
                      <div key={i} className="bg-gray-50 p-2 rounded-xl flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                        <span className="text-[0.65rem] text-gray-600">{n}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Pluck notification */}
        {pluckedCat && (
          <div
            className="absolute top-20 left-1/2 flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-lg"
            style={{
              transform: "translateX(-50%)",
              background: CAT_TYPE_CONFIG[pluckedCat.type].lightColor,
              border: `1.5px solid ${CAT_TYPE_CONFIG[pluckedCat.type].color}`,
              zIndex: 20,
              animation: "fadeInOut 2.5s ease-in-out",
            }}
          >
            <MiniCat type={pluckedCat.type} size={36} expression="happy" />
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 800, color: "#2d4a22" }}>
                {pluckedCat.name} 加入隊伍！
              </div>
              <div style={{ fontSize: "0.6rem", color: "#7a9e6a" }}>
                新的 {CAT_TYPE_CONFIG[pluckedCat.type].name} Lv.1
              </div>
            </div>
          </div>
        )}

        <style>{`
          @keyframes fadeInOut {
            0%   { opacity: 0; transform: translateX(-50%) translateY(-8px); }
            15%  { opacity: 1; transform: translateX(-50%) translateY(0); }
            75%  { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-8px); }
          }
        `}</style>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {activeTab === "home" && (
            <GardenHome
              cats={cats}
              playerLevel={playerLevel}
              playerXp={playerXp}
              playerMaxXp={playerMaxXp}
              seedReady={seedReady}
              seedType={seedType}
              onPluck={handlePluck}
              onPetCat={handlePetCat}
              sittingMin={135}
              stepCount={4280}
              tasksCompleted={3}
            />
          )}
          {activeTab === "expedition" && (
            <DiscoveryMap
              currentSteps={4280}
              onDiscover={handleDiscoverAnimal}
            />
          )}
          {activeTab === "squad" && (
            <SquadPage cats={cats} expeditions={expeditions} onPetCat={handlePetCat} />
          )}
          {activeTab === "social" && <SocialPage />}
          {activeTab === "profile" && (
            <ProfilePage
              cats={cats}
              playerLevel={playerLevel}
              playerXp={playerXp}
              playerMaxXp={playerMaxXp}
              playerName={playerName}
              onLogout={() => setIsLoggedIn(false)}
            />
          )}
        </div>

        {/* Bottom nav */}
        <div className="flex-shrink-0 bg-white mx-3 mb-3 rounded-3xl shadow-lg px-2 py-2">
          <div className="flex">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              const badge =
                id === "expedition" && (missionCount > 0 || readyCount > 0)
                  ? readyCount > 0 ? readyCount : missionCount
                  : 0;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className="flex-1 flex flex-col items-center gap-1 py-1.5 active:scale-90 transition-transform relative"
                >
                  <div
                    className="w-8 h-8 rounded-2xl flex items-center justify-center transition-colors"
                    style={{ background: active ? "#e8f5e2" : "transparent" }}
                  >
                    <Icon size={18} style={{ color: active ? "#5aaa3c" : "#aac0a0" }} />
                    {badge > 0 && (
                      <span
                        className="absolute top-0 right-1/4 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                        style={{
                          background: readyCount > 0 ? "#5aaa3c" : "#f59e0b",
                          fontSize: "0.45rem", color: "white", fontWeight: 800,
                        }}
                      >
                        {badge}
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: active ? 700 : 400,
                      color: active ? "#5aaa3c" : "#aac0a0",
                    }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
