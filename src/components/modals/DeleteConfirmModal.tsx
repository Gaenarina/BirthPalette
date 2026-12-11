import Icon from "@/components/common/Icon";
import type { SavedDate } from "@/types/birth";

export default function DeleteConfirmModal({ item, onClose, onConfirm }: {
  item: SavedDate;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal max-w-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="닫기"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>

        <h2
          id="delete-modal-title"
          className="font-serif text-2xl font-semibold text-[#183D5B]"
        >
          날짜 삭제
        </h2>

        <p className="mt-5 text-lg font-semibold text-[#183D5B]">
          {item.month}월 {item.day}일
        </p>

        <p className="mt-2 text-sm leading-relaxed text-[#62788A]">
          보관함에서 해당 날짜를 삭제하시겠어요?
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            autoFocus
            className="rounded-xl border border-[#D3E3ED] py-3 text-sm font-semibold text-[#456B84] hover:bg-[#F1F7FB]"
            onClick={onClose}
          >
            취소
          </button>

          <button
            type="button"
            className="rounded-xl bg-[#B94A4A] py-3 text-sm font-semibold text-white transition hover:bg-[#A13D3D]"
            onClick={onConfirm}
          >
            삭제
          </button>
        </div>
      </div>
    </div>
  );
}
