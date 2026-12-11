import { useEffect, useState } from "react";
import Icon from "@/components/common/Icon";
import DateCard from "@/components/archive/DateCard";
import DeleteConfirmModal from "@/components/modals/DeleteConfirmModal";
import type { SavedDate } from "@/types/birth";

export default function ArchivePage({
  saved,
  onOpen,
  onImage,
  onBack,
  onDelete,
}: {
  saved: SavedDate[];
  onOpen: (r: SavedDate) => void;
  onImage: (id: number, image: string) => void;
  onBack: () => void;
  onDelete: (id: number) => void;
}) {
  const [deleteTarget, setDeleteTarget] =
    useState<SavedDate | null>(null);

  useEffect(() => {
    if (!deleteTarget) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDeleteTarget(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [deleteTarget]);

  return (
    <main className="mx-auto min-h-[calc(100vh-80px)] max-w-6xl px-5 py-6 sm:px-8 sm:py-10">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#456B84]"
      >
        <span className="rotate-180">
          <Icon name="chevron" size={18} />
        </span>
        마이페이지
      </button>

      <h1 className="font-serif text-4xl font-semibold tracking-[-0.04em] text-[#183D5B] sm:text-5xl">
        보관함
      </h1>

      <p className="mt-2 text-sm text-[#7890A1]">
        저장한 날짜 {saved.length}개
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((item) => (
          <DateCard
            key={item.id}
            item={item}
            onOpen={onOpen}
            onImage={onImage}
            onDelete={setDeleteTarget}
          />
        ))}

        {saved.length === 0 && (
          <div className="col-span-full rounded-3xl border border-dashed border-[#BCD2E0] py-20 text-center text-[#7891A3]">
            아직 저장한 날짜가 없어요.
          </div>
        )}
      </div>

      {deleteTarget && (
        <DeleteConfirmModal
          item={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            onDelete(deleteTarget.id);
            setDeleteTarget(null);
          }}
        />
      )}
    </main>
  );
}
