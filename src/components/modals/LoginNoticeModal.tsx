import Icon from "@/components/common/Icon";

export default function LoginNoticeModal({
  onClose,
  onLogin,
}: {
  onClose: () => void;
  onLogin: () => void;
}) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal max-w-sm text-center"
        role="dialog"
        aria-modal="true"
        aria-label="로그인 안내"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="닫기"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>

        <div className="mb-5 mt-3 flex justify-center text-[#245B85]">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="10" width="14" height="11" rx="3" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            <path d="M12 14v3" />
          </svg>
        </div>

        <p className="text-base font-semibold leading-relaxed text-[#183D5B]">
          이 기능은 로그인하면 사용할 수 있어요!
        </p>

        <button
          type="button"
          className="primary-btn mt-6 w-full"
          onClick={onLogin}
          autoFocus
        >
          로그인
        </button>
      </div>
    </div>
  );
}
