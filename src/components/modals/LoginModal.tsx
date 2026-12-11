import Icon from "@/components/common/Icon";

export default function LoginModal({
  onClose,
  onLogin,
}: {
  onClose: () => void;
  onLogin: () => void;
}) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <form
        className="modal max-w-md"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onLogin();
        }}
        noValidate
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="닫기"
        >
          <Icon name="close" />
        </button>

        <div className="mb-6">
          <h2 className="font-serif text-3xl font-semibold text-[#183D5B]">
            로그인
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#667D8F]">
            저장 기능과 마이페이지를 이용할 수 있습니다.
          </p>
        </div>

        <label className="field">
          <span>이메일</span>
          <input
            type="email"
            placeholder="이메일을 입력해 주세요"
            autoComplete="email"
          />
        </label>

        <label className="field mt-3">
          <span>비밀번호</span>
          <input
            type="password"
            placeholder="6자 이상 입력"
            autoComplete="current-password"
          />
        </label>

        <button
          type="submit"
          className="primary-btn mt-5 w-full"
        >
          로그인
        </button>

        <p className="mt-4 text-center text-xs text-[#8097A8]">
          현재는 체험용 로그인으로 동작합니다.
        </p>
      </form>
    </div>
  );
}
