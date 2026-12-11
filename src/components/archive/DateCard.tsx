import flowerImage from "@/assets/peony-editorial.png";
import Icon from "@/components/common/Icon";
import type { SavedDate } from "@/types/birth";

export default function DateCard({ item, onOpen, onImage, onDelete }: {
  item: SavedDate;
  onOpen: (item: SavedDate) => void;
  onImage: (id: number, image: string) => void;
  onDelete: (item: SavedDate) => void;
}) {
  return (
    <article className="date-card relative">
      {/* 삭제 버튼 */}
      <button
        type="button"
        aria-label={`${item.month}월 ${item.day}일 삭제`}
        title="날짜 삭제"
        className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#456B84] shadow-sm transition hover:bg-red-50 hover:text-red-600"
        onClick={() => onDelete(item)}
      >
        <Icon name="trash" size={18} />
      </button>

      {/* 날짜 카드 상세 보기 */}
      <button
        type="button"
        className="block w-full text-left"
        onClick={() => onOpen(item)}
      >
        <div className="relative h-52 overflow-hidden bg-[#E5F0F7]">
          {item.image || item.flower === "작약" ? (
            <img
              src={item.image || flowerImage}
              className="h-full w-full object-cover"
              alt={`${item.month}월 ${item.day}일 대표`}
            />
          ) : (
            <div className="grid h-full place-items-center text-[#7F99AB]">
              <Icon name="archive" size={32} />
            </div>
          )}

          <span className="absolute left-4 top-4 rounded-full bg-[#FFFFFF]/90 px-3 py-1 text-xs font-semibold text-[#2F678F]">
            {item.flower}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-serif text-2xl font-semibold text-[#183D5B]">
            {item.month}월 {item.day}일
          </h3>
          <p className="mt-1 text-sm text-[#6D8495]">
            {item.meaning}
          </p>
        </div>
      </button>

      {/* 대표 이미지 설정 */}
      <label className="mx-5 mb-5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D3E3ED] py-2.5 text-xs font-semibold text-[#456B84] hover:bg-[#F2F8FC]">
        <Icon name="upload" size={15} />
        대표 이미지 설정

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const reader = new FileReader();

            reader.onload = () =>
              onImage(item.id, String(reader.result));

            reader.readAsDataURL(file);
          }}
        />
      </label>
    </article>
  );
}
