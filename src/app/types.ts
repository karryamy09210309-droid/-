export type CatType = "leopard_cat" | "black_bear" | "sika_deer" | "magpie" | "salmon" | "macaque" | "pheasant" | "serow";
export type CatStatus = "garden" | "mission";
export type ExpeditionStatus = "available" | "inProgress" | "complete";

export interface GameCat {
  id: string;
  name: string;
  type: CatType;
  level: number;
  xp: number;
  maxXp: number;
  status: CatStatus;
  missionId?: string;
  happiness: number;
}

export interface Expedition {
  id: string;
  name: string;
  desc: string;
  requiredType: CatType;
  requiredCount: number;
  durationMin: number;
  xpReward: number;
  status: ExpeditionStatus;
  assignedCats: string[];
  startedAt?: number;
}
