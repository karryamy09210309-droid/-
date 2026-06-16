import type { CatType } from "../types";

export const CAT_TYPE_CONFIG: Record<CatType, {
  body: string; ear: string; iris: string; badge: string;
  name: string; domain: string;
  color: string; lightColor: string; darkColor: string;
  gradFrom: string; gradTo: string;
}> = {
  leopard_cat: {
    body: "#d2b48c", ear: "#8b4513", iris: "#4a3020", badge: "🐱",
    name: "石虎", domain: "山林",
    color: "#a0522d", lightColor: "#f5f5dc", darkColor: "#5d4037",
    gradFrom: "#d2b48c", gradTo: "#8b4513",
  },
  black_bear: {
    body: "#222222", ear: "#111111", iris: "#ffffff", badge: "🐻",
    name: "台灣黑熊", domain: "高山",
    color: "#000000", lightColor: "#e0e0e0", darkColor: "#000000",
    gradFrom: "#333333", gradTo: "#000000",
  },
  sika_deer: {
    body: "#f4a460", ear: "#d2691e", iris: "#5d4037", badge: "🦌",
    name: "梅花鹿", domain: "平原",
    color: "#8b4513", lightColor: "#fff8e1", darkColor: "#3e2723",
    gradFrom: "#ffa726", gradTo: "#e65100",
  },
  magpie: {
    body: "#4169e1", ear: "#ff4500", iris: "#111111", badge: "🐦",
    name: "台灣藍鵲", domain: "丘陵",
    color: "#0000cd", lightColor: "#e3f2fd", darkColor: "#0d47a1",
    gradFrom: "#2196f3", gradTo: "#0d47a1",
  },
  salmon: {
    body: "#ffb6c1", ear: "#db7093", iris: "#1e6890", badge: "🐟",
    name: "櫻花鉤吻鮭", domain: "溪流",
    color: "#c71585", lightColor: "#fce4ec", darkColor: "#880e4f",
    gradFrom: "#f06292", gradTo: "#880e4f",
  },
  macaque: {
    body: "#a1887f", ear: "#795548", iris: "#3e2723", badge: "🐒",
    name: "台灣獼猴", domain: "森林",
    color: "#5d4037", lightColor: "#efebe9", darkColor: "#3e2723",
    gradFrom: "#8d6e63", gradTo: "#3e2723",
  },
  pheasant: {
    body: "#4b0082", ear: "#ff0000", iris: "#000000", badge: "🐦",
    name: "帝雉", domain: "霧林",
    color: "#311b92", lightColor: "#ede7f6", darkColor: "#1a237e",
    gradFrom: "#673ab7", gradTo: "#1a237e",
  },
  serow: {
    body: "#616161", ear: "#424242", iris: "#212121", badge: "🐐",
    name: "長鬃山羊", domain: "岩壁",
    color: "#212121", lightColor: "#f5f5f5", darkColor: "#000000",
    gradFrom: "#757575", gradTo: "#212121",
  },
};

interface MiniCatProps {
  type: CatType;
  size?: number;
  expression?: "happy" | "tired" | "sleeping";
  level?: number;
}

export function MiniCat({ type, size = 40, expression = "happy", level }: MiniCatProps) {
  const c = CAT_TYPE_CONFIG[type];
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 40 46" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* body */}
        <ellipse cx="20" cy="38" rx="12" ry="8" fill={c.body} />
        {type === "black_bear" && (
           <path d="M14 34 Q20 40 26 34" stroke="white" strokeWidth="2" fill="none" />
        )}
        {type === "sika_deer" && (
           <>
             <circle cx="15" cy="36" r="1.5" fill="white" />
             <circle cx="25" cy="36" r="1.5" fill="white" />
             <circle cx="20" cy="40" r="1.5" fill="white" />
           </>
        )}

        {/* head */}
        <circle cx="20" cy="19" r="15" fill={c.body} />

        {/* Special features */}
        {type === "leopard_cat" && (
           <>
             <circle cx="10" cy="15" r="1" fill={c.darkColor} />
             <circle cx="30" cy="15" r="1" fill={c.darkColor} />
             <circle cx="20" cy="10" r="1" fill={c.darkColor} />
           </>
        )}

        {/* ears / horns */}
        {type === "sika_deer" || type === "serow" ? (
          <>
            <path d="M10 8 L5 0 L12 5" stroke={c.body} strokeWidth="2" fill="none" />
            <path d="M30 8 L35 0 L28 5" stroke={c.body} strokeWidth="2" fill="none" />
          </>
        ) : type === "magpie" || type === "pheasant" || type === "salmon" ? (
          <>
             <path d="M5 15 L0 10 L8 8 Z" fill={c.body} />
             <path d="M35 15 L40 10 L32 8 Z" fill={c.body} />
          </>
        ) : (
          <>
            <polygon points="7,11 2,0 14,7" fill={c.body} />
            <polygon points="33,11 38,0 26,7" fill={c.body} />
          </>
        )}

        {/* eyes */}
        <circle cx="14" cy="19" r="5" fill="white" />
        <circle cx="26" cy="19" r="5" fill="white" />
        <circle cx="15" cy="20" r="3" fill={c.iris} />
        <circle cx="27" cy="20" r="3" fill={c.iris} />
        <circle cx="16" cy="19" r="1.2" fill="white" />
        <circle cx="28" cy="19" r="1.2" fill="white" />

        {/* nose */}
        <ellipse cx="20" cy="25" rx="2.5" ry="1.8" fill={c.ear} opacity="0.9" />

        {/* mouth */}
        <path d="M20 26.5 Q16.5 30 15 29" stroke="#888" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M20 26.5 Q23.5 30 25 29" stroke="#888" strokeWidth="1.2" strokeLinecap="round" fill="none" />

        {/* tail */}
        {type === "magpie" || type === "pheasant" ? (
          <path d="M20 38 L20 45 L15 42 L25 42 Z" fill={c.body} />
        ) : type === "salmon" ? (
          <path d="M32 38 L40 38 L38 34 L38 42 Z" fill={c.body} />
        ) : (
          <path d="M31 35 Q42 28 38 20" stroke={c.body} strokeWidth="5.5" strokeLinecap="round" fill="none" />
        )}
      </svg>
      {level !== undefined && (
        <div style={{
          position: "absolute", bottom: -3, right: -4,
          width: 16, height: 16, borderRadius: "50%",
          background: c.color, color: "white",
          fontSize: "0.48rem", fontWeight: 800,
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px solid white", lineHeight: 1,
        }}>
          {level}
        </div>
      )}
    </div>
  );
}
