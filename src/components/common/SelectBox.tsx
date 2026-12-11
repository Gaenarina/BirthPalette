import type { ReactNode } from "react";

export default function SelectBox({ value, onChange, children, label }: { value: number; onChange: (v: number) => void; children: ReactNode; label: string }) {
  return (
    <label className="select-wrap">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>{children}</select>
    </label>
  );
}
