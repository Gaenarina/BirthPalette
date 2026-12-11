import flowerImage from "@/assets/peony-editorial.png";
import type { Result } from "@/types/birth";

export default function ResultCards({ result }: { result: Result }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <article className="result-card overflow-hidden p-0 sm:col-span-2">
        <img src={flowerImage} alt="연한 코랄빛 작약" className="h-52 w-full object-cover sm:h-64" />
        <div className="p-5 sm:p-6">
          <span className="eyebrow">탄생화</span>
          <div className="mt-3 flex items-end justify-between">
            <div><h3 className="font-serif text-3xl font-semibold text-[#183D5B]">{result.flower}</h3><p className="mt-1 text-sm text-[#62788A]">{result.meaning}</p></div>
            <span className="text-xs text-[#8296A5]">{result.month}.{String(result.day).padStart(2, "0")}</span>
          </div>
        </div>
      </article>
      <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
        <article className="result-card flex min-h-44 flex-col justify-between">
          <span className="eyebrow">이달의 탄생석</span>
          <div><div className="mb-4 h-9 w-9 rotate-45 rounded-[10px] bg-[#376F9B] shadow-[inset_4px_4px_8px_#73A8CF]" /><h3 className="text-xl font-semibold">{result.birthstone}</h3><p className="mt-1 text-sm text-[#6C8293]">{result.month}월의 탄생석</p></div>
        </article>
        <article className="result-card flex min-h-44 flex-col justify-between">
          <span className="eyebrow">오늘의 탄생석</span>
          <div><div className="mb-4 h-9 w-9 rounded-full bg-[#6F96B5] shadow-[inset_5px_5px_9px_#C5E1F3]" /><h3 className="text-xl font-semibold">{result.detailStone}</h3><p className="mt-1 text-sm text-[#6C8293]">직관과 균형</p></div>
        </article>
        <article className="result-card sm:col-span-2">
          <span className="eyebrow">탄생색</span>
          <div className="mt-5 flex items-center gap-4">
            <span className="h-16 w-16 rounded-full border-4 border-white shadow-md" style={{ background: result.color }} />
            <div><h3 className="text-xl font-semibold">{result.colorName}</h3><p className="mt-1 text-sm text-[#6C8293]">{result.color.toUpperCase()} · 온화함과 생기</p></div>
          </div>
        </article>
      </div>
    </div>
  );
}
