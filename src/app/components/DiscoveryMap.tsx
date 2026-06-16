import React, { useState } from "react";
import { Search, MapPin, Navigation, Compass, Footprints } from "lucide-react";
import { MiniCat, CAT_TYPE_CONFIG } from "./MiniCat";
import type { CatType } from "../types";

interface AnimalLocation {
  id: string;
  name: string;
  type: CatType;
  distance: number; // in steps needed
  angle: number; // for visual position
  rarity: "Common" | "Rare" | "Legendary";
}

const INITIAL_LOCATIONS: AnimalLocation[] = [
  { id: "loc1", name: "清晨綠地", type: "leopard_cat", distance: 1200, angle: 45, rarity: "Common" },
  { id: "loc2", name: "靜謐湖畔", type: "sika_deer", distance: 3500, angle: 120, rarity: "Rare" },
  { id: "loc3", name: "高山稜線", type: "black_bear", distance: 8000, angle: 280, rarity: "Legendary" },
  { id: "loc4", name: "霧林深處", type: "pheasant", distance: 5000, angle: 340, rarity: "Legendary" },
  { id: "loc5", name: "丘陵果園", type: "magpie", distance: 2000, angle: 180, rarity: "Common" },
  { id: "loc6", name: "清澈溪流", type: "salmon", distance: 12000, angle: 60, rarity: "Legendary" },
  { id: "loc7", name: "猴群森林", type: "macaque", distance: 3000, angle: 220, rarity: "Rare" },
  { id: "loc8", name: "峭壁岩場", type: "serow", distance: 15000, angle: 250, rarity: "Legendary" },
];

interface DiscoveryMapProps {
  currentSteps: number;
  onDiscover: (type: CatType) => void;
}

export function DiscoveryMap({ currentSteps, onDiscover }: DiscoveryMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<AnimalLocation | null>(null);

  return (
    <div className="flex flex-col h-full bg-[#f0f7ed] p-4 gap-4">
      {/* Search Header */}
      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#e8f5e2] flex items-center justify-center text-[#5aaa3c]">
          <Search size={20} />
        </div>
        <div className="flex-1">
          <div className="text-[0.65rem] font-bold text-[#7a9e6a]">尋找特有種生物中...</div>
          <div className="text-sm font-black text-[#2d4a22]">附近有多處強烈生命反應</div>
        </div>
      </div>

      {/* Map Visualization */}
      <div className="relative flex-1 bg-white rounded-[40px] shadow-inner overflow-hidden border-4 border-white">
        {/* Map Grid/Background */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "radial-gradient(#5aaa3c 1px, transparent 1px)",
          backgroundSize: "20px 20px"
        }} />

        {/* Radar Circles */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border border-[#5aaa3c]/20 rounded-full animate-ping" />
          <div className="absolute w-48 h-48 border border-[#5aaa3c]/10 rounded-full" />
          <div className="absolute w-24 h-24 border border-[#5aaa3c]/10 rounded-full" />
        </div>

        {/* Player Position */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="w-12 h-12 bg-[#5aaa3c] rounded-full flex items-center justify-center shadow-lg border-4 border-white animate-pulse">
              <Navigation size={20} className="text-white fill-white" />
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 px-2 py-0.5 rounded-full text-[0.55rem] font-black text-[#2d4a22] shadow-sm">
              你在此處
            </div>
          </div>
        </div>

        {/* Animal Markers */}
        {INITIAL_LOCATIONS.map(loc => {
          const x = 50 + Math.cos(loc.angle * Math.PI / 180) * 35;
          const y = 50 + Math.sin(loc.angle * Math.PI / 180) * 35;
          const isReachable = currentSteps >= loc.distance;
          const cfg = CAT_TYPE_CONFIG[loc.type];

          if (!cfg) return null;

          return (
            <button
              key={loc.id}
              onClick={() => setSelectedLocation(loc)}
              className="absolute -translate-x-1/2 -translate-y-1/2 group transition-all"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div className={`relative flex flex-col items-center gap-1 ${isReachable ? "scale-110" : "opacity-60 grayscale"}`}>
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md border-2 border-white transform group-hover:scale-110 transition-transform"
                  style={{ background: cfg.lightColor }}
                >
                  <MapPin size={20} style={{ color: cfg.color }} />
                </div>
                {isReachable && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Info Card / Selection */}
      <div className="bg-white rounded-[32px] p-5 shadow-lg border border-[#e8f5e2]">
        {selectedLocation ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: CAT_TYPE_CONFIG[selectedLocation.type].lightColor }}
                >
                  <MiniCat type={selectedLocation.type} size={32} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-[#2d4a22]">{selectedLocation.name}</h3>
                  <p className="text-[0.6rem] text-[#7a9e6a] font-bold">稀有度：{selectedLocation.rarity}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 text-[#5aaa3c]">
                  <Footprints size={14} />
                  <span className="text-xs font-black">{selectedLocation.distance} 步</span>
                </div>
                <div className="text-[0.55rem] text-gray-400">目前步數：{currentSteps}</div>
              </div>
            </div>

            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#8fd66a] to-[#5aaa3c] transition-all duration-1000"
                style={{ width: `${Math.min((currentSteps / selectedLocation.distance) * 100, 100)}%` }}
              />
            </div>

            <button
              disabled={currentSteps < selectedLocation.distance}
              onClick={() => {
                onDiscover(selectedLocation.type);
                setSelectedLocation(null);
              }}
              className="w-full py-3.5 rounded-2xl font-black text-white shadow-lg transition-all active:scale-95 disabled:bg-gray-200 disabled:shadow-none"
              style={{ background: currentSteps >= selectedLocation.distance ? "#5aaa3c" : "#ccc" }}
            >
              {currentSteps >= selectedLocation.distance ? "立即捕獲！" : `還差 ${selectedLocation.distance - currentSteps} 步`}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4 py-2">
            <div className="w-10 h-10 rounded-full bg-[#f0f7ed] flex items-center justify-center text-[#5aaa3c]">
              <Compass className="animate-spin-slow" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-[#2d4a22]">點擊地圖上的座標</p>
              <p className="text-[0.6rem] text-[#7a9e6a]">利用步數來解鎖並捕獲台灣特有種動物</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
