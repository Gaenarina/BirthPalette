import Icon from "@/components/common/Icon";
import Logo from "@/components/common/Logo";
import type { Page } from "@/types/navigation";

export default function Header({ loggedIn, isMyPage, onNavigate, onAuthClick }: {
  loggedIn: boolean;
  isMyPage: boolean;
  onNavigate: (page: Page) => void;
  onAuthClick: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE8F0] bg-[#FFFFFF]/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between">
        <div onClick={() => onNavigate("home")}>
          <Logo />
        </div>

        {/* PC 및 태블릿 상단바 */}
        <nav className="hidden items-center gap-2 sm:flex">
          <button
            className="login-btn"
            onClick={onAuthClick}
          >
            {loggedIn ? "로그아웃" : "로그인"}
          </button>

          {loggedIn && (
            <button
              className={`nav-btn ${
                isMyPage ? "selected" : ""
              }`}
              onClick={() => onNavigate("mypage")}
            >
              <Icon name="user" size={18} />
              마이페이지
            </button>
          )}
        </nav>

        {/* 모바일 로그인 및 로그아웃 */}
        <button
          className="login-btn sm:hidden"
          onClick={onAuthClick}
        >
          {loggedIn ? "로그아웃" : "로그인"}
        </button>
      </div>
    </header>
  );
}
