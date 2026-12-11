import { useState } from "react";
import Toast from "./components/common/Toast";
import Header from "./components/layout/Header";
import MobileNav from "./components/layout/MobileNav";
import DetailModal from "./components/modals/DetailModal";
import LoginModal from "./components/modals/LoginModal";
import ProfileModal from "./components/modals/ProfileModal";
import useSavedDates from "./hooks/useSavedDates";
import useToast from "./hooks/useToast";
import AccountSettingsPage from "./pages/AccountSettingsPage";
import ArchivePage from "./pages/ArchivePage";
import MainPage from "./pages/MainPage";
import MyPage from "./pages/MyPage";
import type { Result, SavedDate } from "./types/birth";
import type { Page } from "./types/navigation";
import type { Profile } from "./types/profile";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const [loggedIn, setLoggedIn] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [detail, setDetail] = useState<SavedDate | null>(null);
  const [profile, setProfile] = useState<Profile>({
    nickname: "사용자",
    email: "demo@example.com",
  });
  const [profileOpen, setProfileOpen] = useState(false);
  const { toast, setToast } = useToast();
  const { saved, saveDate, deleteDate, updateDateImage } = useSavedDates();

  const saveResult = (result: Result) => {
    const added = saveDate(result);
    setToast({
      message: added
        ? "보관함에 날짜를 저장했어요."
        : "이미 보관함에 저장된 날짜예요.",
      action: {
        label: "보관함으로 가기",
        onClick: () => {
          setToast(null);
          setPage("archive");
        },
      },
    });
  };

  const deleteResult = (id: number) => {
    deleteDate(id);
    setToast({ message: "보관함에서 날짜를 삭제했어요." });
  };

  const handleAuthClick = () => {
    if (loggedIn) {
      setLoggedIn(false);
      setDetail(null);
      setProfileOpen(false);
      setToast(null);
      setPage("home");
    } else {
      setLoginOpen(true);
    }
  };

  const content =
    page === "home" ? (
      <MainPage
        loggedIn={loggedIn}
        onSave={saveResult}
        onLogin={() => setLoginOpen(true)}
      />
    ) : page === "mypage" ? (
      <MyPage
        savedCount={saved.length}
        profile={profile}
        onOpenArchive={() => setPage("archive")}
        onOpenSettings={() => setPage("settings")}
        onEditProfile={() => setProfileOpen(true)}
      />
    ) : page === "settings" ? (
      <AccountSettingsPage
        profile={profile}
        onBack={() => setPage("mypage")}
      />
    ) : (
      <ArchivePage
        saved={saved}
        onOpen={setDetail}
        onBack={() => setPage("mypage")}
        onDelete={deleteResult}
        onImage={updateDateImage}
      />
    );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#203E55]">
      <Header
        loggedIn={loggedIn}
        isMyPage={page !== "home"}
        onNavigate={setPage}
        onAuthClick={handleAuthClick}
      />

      <div className={loggedIn ? "pb-20 sm:pb-0" : ""}>
        {content}
      </div>

      {loggedIn && <MobileNav page={page} onNavigate={setPage} />}
      {toast && <Toast toast={toast} loggedIn={loggedIn} />}

      {loginOpen && (
        <LoginModal
          onClose={() => setLoginOpen(false)}
          onLogin={() => {
            setLoggedIn(true);
            setLoginOpen(false);
          }}
        />
      )}

      {/* 프로필 수정 모달 */}
      {loggedIn && profileOpen && (
        <ProfileModal
          profile={profile}
          onClose={() => setProfileOpen(false)}
          onSave={(updatedProfile) => {
            setProfile(updatedProfile);

            setToast({
              message: "프로필을 수정했어요.",
            });
          }}
        />
      )}

      {/* 날짜 상세 정보 모달 */}
      {detail && (
        <DetailModal
          item={detail}
          onClose={() => setDetail(null)}
        />
      )}
    </div>
  );
}
