import type { Result } from "@/types/birth";
import { detailStones, flowers, palette, stones } from "@/data/mockBirthData";

export function getResult(month: number, day: number): Result {
  const base = flowers[month - 1];
  const color = palette[(month * 3 + day) % palette.length];
  return {
    month,
    day,
    flower: day % 5 === 0 ? "작약" : base[0],
    meaning: day % 5 === 0 ? "수줍음 속의 진심" : base[1],
    birthstone: stones[month - 1],
    detailStone: detailStones[(month + day) % detailStones.length],
    color: color.color,
    colorName: color.name,
  };
}
