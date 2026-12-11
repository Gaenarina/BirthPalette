import flowerImage from "@/assets/peony-editorial.png";
import Icon from "@/components/common/Icon";
import type { SavedDate } from "@/types/birth";

export default function DetailModal({ item, onClose }: { item: SavedDate; onClose: () => void }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal max-w-2xl p-0" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close z-10 bg-white/90" onClick={onClose}><Icon name="close" /></button>
        <div className="grid sm:grid-cols-[.8fr_1.2fr]">
          <img src={item.image || flowerImage} className="h-60 w-full object-cover sm:h-full sm:min-h-[500px]" alt="" />
          <div className="p-7 sm:p-9">
            <span className="eyebrow">저장한 날짜</span>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#183D5B]">{item.month}월 {item.day}일</h2>
            <div className="mt-7 space-y-5">
              {[["탄생화", item.flower, item.meaning], ["이달의 탄생석", item.birthstone, `${item.month}월의 보석`], ["오늘의 탄생석", item.detailStone, "직관과 균형"]].map(([label, title, desc]) => <div className="border-b border-[#DFEAF1] pb-4" key={label}><span className="eyebrow">{label}</span><div className="mt-1 flex items-end justify-between"><strong className="text-lg text-[#245B85]">{title}</strong><small className="text-[#7991A2]">{desc}</small></div></div>)}
              <div><span className="eyebrow">탄생색</span><div className="mt-3 flex items-center gap-3"><i className="h-10 w-10 rounded-full" style={{ background: item.color }} /><strong>{item.colorName}</strong></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
