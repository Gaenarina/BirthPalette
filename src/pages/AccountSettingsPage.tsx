import Icon from "@/components/common/Icon";
import type { Profile } from "@/types/profile";

export default function AccountSettingsPage({
  profile,
  onBack,
}: {
  profile: Profile;
  onBack: () => void;
}) {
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
        계정 설정
      </h1>

      <div className="mt-8 space-y-4">
        <section className="rounded-3xl border border-[#D3E3ED] bg-white p-5">
          <h2 className="font-semibold text-[#204E70]">
            이메일
          </h2>
          <p className="mt-2 break-all text-sm text-[#7890A1]">
            {profile.email}
          </p>
        </section>

        <button
          type="button"
          disabled
          className="archive-banner w-full text-left disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <span className="flex-1 font-semibold">
            비밀번호 변경
          </span>
          <Icon name="chevron" />
        </button>

        <button
          type="button"
          disabled
          className="archive-banner w-full text-left text-red-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <span className="flex-1 font-semibold">
            회원 탈퇴
          </span>
          <Icon name="chevron" />
        </button>

        <p className="text-xs text-[#7890A1]">
          계정 관리 기능은 인증 연동 후 사용할 수 있습니다.
        </p>
      </div>
    </main>
  );
}
