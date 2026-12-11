export type Result = {
  month: number;
  day: number;
  flower: string;
  meaning: string;
  birthstone: string;
  detailStone: string;
  color: string;
  colorName: string;
};

export type SavedDate = Result & { id: number; image?: string };
