import { useEffect, useRef, useState } from "react";
import type { Result, SavedDate } from "@/types/birth";

const storageKey = "bloomday-saved";

export default function useSavedDates() {
  const [saved, setSaved] = useState<SavedDate[]>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });

  // Event handlers share the latest list even before React commits a batched render.
  const latestSaved = useRef(saved);

  const updateSaved = (dates: SavedDate[]) => {
    latestSaved.current = dates;
    setSaved(dates);
  };

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // Images may exceed local storage in this demo.
    }
  }, [saved]);

  const saveDate = (result: Result) => {
    const dates = latestSaved.current;
    if (dates.some(({ month, day }) => month === result.month && day === result.day)) {
      return false;
    }

    updateSaved([{ ...result, id: Date.now() }, ...dates]);
    return true;
  };

  const deleteDate = (id: number) => {
    updateSaved(latestSaved.current.filter((item) => item.id !== id));
  };

  const updateDateImage = (id: number, image: string) => {
    updateSaved(latestSaved.current.map((item) => item.id === id ? { ...item, image } : item));
  };

  return { saved, saveDate, deleteDate, updateDateImage };
}
