import Icon from "@/components/common/Icon";
import type { Profile } from "@/types/profile";

export default function MyPage({
  savedCount,
  profile,
  onOpenArchive,
  onOpenSettings,
  onEditProfile,
}: {
  savedCount: number;
  profile: Profile;
  onOpenArchive: () => void;
  onOpenSettings: () => void;
  onEditProfile: () => void;
}) {
  return (
    <main className="mx-auto min-h-[calc(100vh-80px)] max-w-6xl px-5 py-6 sm:px-8 sm:py-10">
      <h1 className="font-serif text-4xl font-semibold tracking-[-0.04em] text-[#183D5B] sm:text-5xl">
        마이페이지
      </h1>

      <div className="mt-8 space-y-4">
        {/* 내 프로필 */}
        <section className="rounded-3xl border border-[#D3E3ED] bg-white p-5 sm:p-6">
          <h2 className="mb-5 text-base font-semibold text-[#183D5B]">
            내 프로필
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#E3F0F8] text-[#2F678F] sm:h-20 sm:w-20">
              {profile.image ? (
                <img
                  src={profile.image}
                  alt="프로필 사진"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Icon name="user" size={32} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-xl font-semibold text-[#183D5B]">
                {profile.nickname}
              </h3>
              <p className="mt-1 break-all text-sm text-[#7890A1]">
                {profile.email}
              </p>
            </div>

            <button
              type="button"
              className="outline-btn"
              onClick={onEditProfile}
            >
              프로필 수정
            </button>
          </div>
        </section>

        {/* 보관함 */}
        <button
          type="button"
          className="archive-banner w-full text-left"
          onClick={onOpenArchive}
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#E3F0F8] text-[#2F678F]">
            <Icon name="archive" />
          </span>

          <span className="flex-1">
            <strong className="block text-lg text-[#204E70]">
              보관함
            </strong>
            <small className="mt-1 block text-[#7890A1]">
              저장한 날짜 {savedCount}개
            </small>
          </span>

          <Icon name="chevron" />
        </button>

        {/* 계정 설정 */}
        <button
          type="button"
          className="archive-banner w-full text-left"
          onClick={onOpenSettings}
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#E3F0F8] text-[#2F678F]">
            <Icon name="settings" />
          </span>

          <span className="flex-1">
            <strong className="block text-lg text-[#204E70]">
              계정 설정
            </strong>
            <small className="mt-1 block text-[#7890A1]">
              계정 정보 관리
            </small>
          </span>

          <Icon name="chevron" />
        </button>
      </div>
    </main>
  );
}
