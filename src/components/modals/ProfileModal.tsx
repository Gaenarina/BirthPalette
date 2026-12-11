import { useEffect, useState, type ChangeEvent } from "react";
import Icon from "@/components/common/Icon";
import type { Profile } from "@/types/profile";

export default function ProfileModal({
  profile,
  onClose,
  onSave,
}: {
  profile: Profile;
  onClose: () => void;
  onSave: (profile: Profile) => void;
}) {
  const [nickname, setNickname] = useState(profile.nickname);
  const [image, setImage] = useState(profile.image);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("이미지 파일만 첨부할 수 있어요.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("5MB 이하의 이미지를 선택해 주세요.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(String(reader.result));
      setError("");
    };

    reader.onerror = () => {
      setError("이미지를 불러오지 못했어요.");
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form
        className="modal max-w-md"
        role="dialog"
        aria-modal="true"
        aria-label="프로필 수정"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();

          if (!nickname.trim()) {
            setError("닉네임을 입력해 주세요.");
            return;
          }

          onSave({
            ...profile,
            nickname: nickname.trim(),
            image,
          });

          onClose();
        }}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="닫기"
        >
          <Icon name="close" />
        </button>

        <h2 className="font-serif text-3xl font-semibold text-[#183D5B]">
          프로필 수정
        </h2>

        <div className="my-6 flex flex-col items-center gap-4">
          <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-[#E3F0F8] text-[#2F678F]">
            {image ? (
              <img
                src={image}
                alt="프로필 사진 미리보기"
                className="h-full w-full object-cover"
              />
            ) : (
              <Icon name="user" size={40} />
            )}
          </div>

          <div className="flex items-center gap-3">
            <label className="outline-btn cursor-pointer">
              사진 변경
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>

            <button
              type="button"
              className="text-xs text-[#7890A1] disabled:opacity-40"
              disabled={!image}
              onClick={() => setImage(undefined)}
            >
              사진 삭제
            </button>
          </div>
        </div>

        <label className="field">
          <span>닉네임</span>
          <input
            type="text"
            value={nickname}
            maxLength={20}
            onChange={(e) => setNickname(e.target.value)}
            autoFocus
          />
        </label>

        <label className="field mt-4">
          <span>이메일</span>
          <input
            type="email"
            value={profile.email}
            readOnly
            className="bg-[#F1F7FB] text-[#7890A1]"
          />
        </label>

        {error && (
          <p role="alert" className="mt-3 text-sm text-red-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="primary-btn mt-6 w-full"
        >
          저장하기
        </button>
      </form>
    </div>
  );
}
