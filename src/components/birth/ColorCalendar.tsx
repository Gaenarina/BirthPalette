import { daysInMonth } from "@/data/mockBirthData";
import { getResult } from "@/utils/birthUtils";

export default function ColorCalendar({ month }: { month: number }) {
  return (
    <section className="mt-20">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div><span className="eyebrow">색상 달력</span><h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#183D5B]">{month}월의 탄생화 색상</h2></div>
        <span className="hidden text-sm text-[#71889A] sm:block">날짜 위에 마우스를 올려보세요</span>
      </div>
      <div className="color-grid">
        {Array.from({ length: daysInMonth[month - 1] }, (_, i) => {
          const item = getResult(month, i + 1);
          return <button key={i} className="color-day group" title={`${i + 1}일 · ${item.flower} · ${item.colorName}`}><span>{i + 1}</span><i style={{ background: item.color }} /></button>;
        })}
      </div>
    </section>
  );
}
