import Icon from "@/components/common/Icon";
import type { Page } from "@/types/navigation";

export default function MobileNav({ page, onNavigate }: {
  page: Page;
  onNavigate: (page: Page) => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[#D5E4EE] bg-[#FFFFFF]/95 px-4 py-2 backdrop-blur-lg sm:hidden">
      <button
        className={`mobile-nav ${
          page === "home" ? "active" : ""
        }`}
        onClick={() => onNavigate("home")}
      >
        <Icon name="home" size={19} />
        홈
      </button>

      <button
        className={`mobile-nav ${
          page !== "home" ? "active" : ""
        }`}
        onClick={() => onNavigate("mypage")}
      >
        <Icon name="user" size={19} />
        마이페이지
      </button>
    </nav>
  );
}
