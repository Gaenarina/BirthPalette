import { ChangeEvent, ReactNode, useEffect, useState } from "react";
import flowerImage from "./assets/peony-editorial.png";

type Result = {
  month: number;
  day: number;
  flower: string;
  meaning: string;
  birthstone: string;
  detailStone: string;
  color: string;
  colorName: string;
};

type SavedDate = Result & { id: number; image?: string };

type Profile = {
  nickname: string;
  email: string;
  image?: string;
};

type Toast = {
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

const flowers = [
  ["스노드롭", "희망과 위로"],
  ["프림로즈", "젊은 날의 사랑"],
  ["미모사", "우정과 섬세함"],
  ["스위트피", "다정한 추억"],
  ["은방울꽃", "다시 찾은 행복"],
  ["장미", "사랑과 아름다움"],
  ["델피니움", "맑고 자유로운 마음"],
  ["글라디올러스", "강인한 의지"],
  ["달리아", "우아함과 감사"],
  ["코스모스", "조화와 순수"],
  ["동백", "겸손한 아름다움"],
  ["포인세티아", "축복과 기쁨"],
];

const stones = [
  "가넷",
  "자수정",
  "아쿠아마린",
  "다이아몬드",
  "에메랄드",
  "진주",
  "루비",
  "페리도트",
  "사파이어",
  "오팔",
  "토파즈",
  "터키석",
];

const detailStones = ["문스톤", "선스톤", "로즈쿼츠", "라피스라줄리", "시트린", "아마조나이트", "아이올라이트"];
const palette = [
  { color: "#D88A87", name: "로즈 블룸" },
  { color: "#E5AA88", name: "살구빛 햇살" },
  { color: "#CFB56E", name: "허니 골드" },
  { color: "#8EAD8B", name: "세이지 리프" },
  { color: "#729A91", name: "딥 민트" },
  { color: "#819EB8", name: "미스트 블루" },
  { color: "#9B8DB1", name: "라일락 드림" },
];
const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const keywordOptions = ["다정한", "용감한", "차분한", "호기심 많은", "자유로운", "섬세한", "긍정적인", "신비로운", "성실한", "낭만적인"];

function getResult(month: number, day: number): Result {
  const base = flowers[month - 1];
  const color = palette[(month * 3 + day) % palette.length];
  return {
    month,
    day,
    flower: day % 5 === 0 ? "작약" : base[0],
    meaning: day % 5 === 0 ? "수줍음 속의 진심" : base[1],
    birthstone: stones[month - 1],
    detailStone: detailStones[(month + day) % detailStones.length],
    color: color.color,
    colorName: color.name,
  };
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c.6-4 3.3-6 8-6s7.4 2 8 6" /></>,
    archive: <><path d="M4 7h16v14H4zM3 3h18v4H3zM9 11h6" /></>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M5 14v6h14v-6" /></>,
    sparkle: <><path d="M12 3c.5 4.8 2.2 6.5 7 7-4.8.5-6.5 2.2-7 7-.5-4.8-2.2-6.5-7-7 4.8-.5 6.5-2.2 7-7Z" /><path d="M19 16c.2 1.8.9 2.5 2.7 2.7-1.8.2-2.5.9-2.7 2.7-.2-1.8-.9-2.5-2.7-2.7 1.8-.2 2.5-.9 2.7-2.7Z" /></>,
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2" />
        <circle cx="12" cy="12" r="7" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18M9 6V3h6v3" />
        <path d="M5 6l1 15h12l1-15M10 10v7M14 10v7" />
      </>
    ),
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo() {
  return (
    <button className="flex items-center gap-3 text-left" aria-label="홈으로">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#245B85] text-[#FFFFFF]">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 21V9m0 4c-5 0-7-3-7-7 5 0 7 3 7 7Zm0 3c5 0 7-3 7-7-5 0-7 3-7 7Z" />
        </svg>
      </span>

      <span className="whitespace-nowrap font-serif text-xl font-bold tracking-tight text-[#183D5B]">
        Birth Palette
      </span>
    </button>
  );
}

function SelectBox({ value, onChange, children, label }: { value: number; onChange: (v: number) => void; children: ReactNode; label: string }) {
  return (
    <label className="select-wrap">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>{children}</select>
    </label>
  );
}

function EmptyCard({ label, type = "light" }: { label: string; type?: "light" | "dark" }) {
  return (
    <div className={`empty-card ${type === "dark" ? "empty-dark" : ""}`}>
      <span className="h-2 w-2 rounded-full bg-current opacity-40" />
      <span>{label}</span>
    </div>
  );
}

function ResultCards({ result }: { result: Result }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <article className="result-card overflow-hidden p-0 sm:col-span-2">
        <img src={flowerImage} alt="연한 코랄빛 작약" className="h-52 w-full object-cover sm:h-64" />
        <div className="p-5 sm:p-6">
          <span className="eyebrow">탄생화</span>
          <div className="mt-3 flex items-end justify-between">
            <div><h3 className="font-serif text-3xl font-semibold text-[#183D5B]">{result.flower}</h3><p className="mt-1 text-sm text-[#62788A]">{result.meaning}</p></div>
            <span className="text-xs text-[#8296A5]">{result.month}.{String(result.day).padStart(2, "0")}</span>
          </div>
        </div>
      </article>
      <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
        <article className="result-card flex min-h-44 flex-col justify-between">
          <span className="eyebrow">이달의 탄생석</span>
          <div><div className="mb-4 h-9 w-9 rotate-45 rounded-[10px] bg-[#376F9B] shadow-[inset_4px_4px_8px_#73A8CF]" /><h3 className="text-xl font-semibold">{result.birthstone}</h3><p className="mt-1 text-sm text-[#6C8293]">{result.month}월의 탄생석</p></div>
        </article>
        <article className="result-card flex min-h-44 flex-col justify-between">
          <span className="eyebrow">오늘의 탄생석</span>
          <div><div className="mb-4 h-9 w-9 rounded-full bg-[#6F96B5] shadow-[inset_5px_5px_9px_#C5E1F3]" /><h3 className="text-xl font-semibold">{result.detailStone}</h3><p className="mt-1 text-sm text-[#6C8293]">직관과 균형</p></div>
        </article>
        <article className="result-card sm:col-span-2">
          <span className="eyebrow">탄생색</span>
          <div className="mt-5 flex items-center gap-4">
            <span className="h-16 w-16 rounded-full border-4 border-white shadow-md" style={{ background: result.color }} />
            <div><h3 className="text-xl font-semibold">{result.colorName}</h3><p className="mt-1 text-sm text-[#6C8293]">{result.color.toUpperCase()} · 온화함과 생기</p></div>
          </div>
        </article>
      </div>
    </div>
  );
}

function ColorCalendar({ month }: { month: number }) {
  return (
    <section className="mt-20">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div><span className="eyebrow">색상 달력</span><h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#183D5B]">{month}월의 탄생화 색상</h2></div>
        <span className="hidden text-sm text-[#71889A] sm:block">날짜 위에 마우스를 올려보세요</span>
      </div>
      <div className="color-grid">
        {Array.from({ length: daysInMonth[month - 1] }, (_, i) => {
          const item = getResult(month, i + 1);
          return <button key={i} className="color-day group" title={`${i + 1}일 · ${item.flower} · ${item.colorName}`}><span>{i + 1}</span><i style={{ background: item.color }} /></button>;
        })}
      </div>
    </section>
  );
}

function MainPage({ loggedIn, onSave, onLogin }: { loggedIn: boolean; onSave: (r: Result) => void; onLogin: () => void }) {
  const [mode, setMode] = useState<"date" | "recommend">("date");
  const [month, setMonth] = useState(5);
  const [day, setDay] = useState(15);
  const [result, setResult] = useState<Result | null>(null);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");
  const [notice, setNotice] = useState("");
  const [loginNoticeOpen, setLoginNoticeOpen] = useState(false);

  const addKeyword = (word = keyword) => {
    const clean = word.trim();
    if (!clean || keywords.includes(clean) || keywords.length >= 5) return;
    setKeywords([...keywords, clean]);
    setKeyword("");
  };

  const showResult = () => {
    if (mode === "recommend" && keywords.length === 0) {
      setNotice("성격 키워드를 1개 이상 입력해 주세요.");
      return;
    }
    const seed = mode === "date" ? day : keywords.join("").length * 3;
    setResult(getResult(month, ((seed - 1) % daysInMonth[month - 1]) + 1));
    setNotice("");
  };

  const save = () => {
    if (!result) return;

    setNotice("");

    if (!loggedIn) {
      setLoginNoticeOpen(true);
      return;
    }

    onSave(result);
  };

  return (
    <main>
      <section className="relative isolate overflow-hidden px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-10">
        <div className="pointer-events-none absolute -z-10 -right-20 top-0 h-80 w-80 rounded-full bg-[#CFE8F7]/45 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h1 className="font-serif text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.045em] text-[#183D5B] sm:text-6xl">Birth Palette</h1>
          </div>

          <div className="mt-10 max-w-3xl rounded-[28px] border border-[#D4E3ED] bg-[#FFFFFF]/90 p-3 shadow-[0_18px_60px_rgba(43,91,126,0.10)] sm:mt-12 sm:p-5">
            <div className="mb-4 flex gap-1 rounded-full bg-[#EAF3F9] p-1 sm:w-fit">
              <button className={`tab ${mode === "date" ? "active" : ""}`} onClick={() => setMode("date")}>날짜로 찾기</button>
              <button className={`tab ${mode === "recommend" ? "active" : ""}`} onClick={() => setMode("recommend")}>성격으로 추천</button>
            </div>
            {mode === "date" ? (
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <SelectBox label="월 선택" value={month} onChange={(v) => { setMonth(v); setDay(Math.min(day, daysInMonth[v - 1])); }}>
                  {Array.from({ length: 12 }, (_, i) => <option value={i + 1} key={i}>{i + 1}월</option>)}
                </SelectBox>
                <SelectBox label="일 선택" value={day} onChange={setDay}>
                  {Array.from({ length: daysInMonth[month - 1] }, (_, i) => <option value={i + 1} key={i}>{i + 1}일</option>)}
                </SelectBox>
                <button className="primary-btn" onClick={showResult}>보기</button>
              </div>
            ) : (
              <div>
                <div className="flex min-h-14 flex-wrap items-center gap-2 rounded-2xl border border-[#D1E1EC] bg-white px-3 py-2 focus-within:border-[#3B759F]">
                  {keywords.map((word) => <button key={word} className="keyword" onClick={() => setKeywords(keywords.filter((k) => k !== word))}>{word}<span>×</span></button>)}
                  <input className="min-w-32 flex-1 bg-transparent px-2 py-2 text-sm outline-none" placeholder={keywords.length ? "키워드 추가" : "성격 키워드를 입력하세요"} value={keyword} onChange={(e) => setKeyword(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addKeyword(); }} disabled={keywords.length >= 5} />
                  <button className="rounded-full px-3 py-2 text-xs font-semibold text-[#356A91] disabled:opacity-30" disabled={!keyword.trim() || keywords.length >= 5} onClick={() => addKeyword()}>추가</button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs text-[#8296A5]">{keywords.length}/5</span>
                  {keywordOptions.filter((k) => !keywords.includes(k)).slice(0, 4).map((word) => <button key={word} onClick={() => addKeyword(word)} className="suggestion">+ {word}</button>)}
                  <button className="primary-btn ml-auto min-h-11 px-6" onClick={showResult}><Icon name="sparkle" size={16} /> 추천 받기</button>
                </div>
              </div>
            )}
          </div>
          {notice && (
            <div className="mt-4 inline-flex rounded-full bg-[#245B85] px-4 py-2 text-sm text-white shadow-lg">
              {notice}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-[#D7E5EE] bg-[#F1F7FB] px-5 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              {result && (
                <span className="eyebrow">
                  {result.month}월 {result.day}일
                </span>
              )}
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#183D5B]">
                조회 결과
              </h2>
            </div>
            {result && <button onClick={save} className="outline-btn"><Icon name="bookmark" size={17} /> 저장하기</button>}
          </div>
          {result ? <ResultCards result={result} /> : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="sm:col-span-2"><EmptyCard label="탄생화" type="dark" /></div>
              <EmptyCard label="이달의 탄생석" />
              <EmptyCard label="오늘의 탄생석" />
              <div className="sm:col-span-2 xl:col-start-3"><EmptyCard label="탄생색" /></div>
            </div>
          )}
          <ColorCalendar month={month} />
        </div>
      </section>

      {loginNoticeOpen && (
        <LoginNoticeModal
          onClose={() => setLoginNoticeOpen(false)}
          onLogin={() => {
            setLoginNoticeOpen(false);
            onLogin();
          }}
        />
      )}
    </main>
  );
}


function MyPage({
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


function AccountSettingsPage({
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

function ArchivePage({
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
          <article
            key={item.id}
            className="date-card relative"
          >
            {/* 삭제 버튼 */}
            <button
              type="button"
              aria-label={`${item.month}월 ${item.day}일 삭제`}
              title="날짜 삭제"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#456B84] shadow-sm transition hover:bg-red-50 hover:text-red-600"
              onClick={() => setDeleteTarget(item)}
            >
              <Icon name="trash" size={18} />
            </button>

            {/* 날짜 카드 상세 보기 */}
            <button
              type="button"
              className="block w-full text-left"
              onClick={() => onOpen(item)}
            >
              <div className="relative h-52 overflow-hidden bg-[#E5F0F7]">
                {item.image || item.flower === "작약" ? (
                  <img
                    src={item.image || flowerImage}
                    className="h-full w-full object-cover"
                    alt={`${item.month}월 ${item.day}일 대표`}
                  />
                ) : (
                  <div className="grid h-full place-items-center text-[#7F99AB]">
                    <Icon name="archive" size={32} />
                  </div>
                )}

                <span className="absolute left-4 top-4 rounded-full bg-[#FFFFFF]/90 px-3 py-1 text-xs font-semibold text-[#2F678F]">
                  {item.flower}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-2xl font-semibold text-[#183D5B]">
                  {item.month}월 {item.day}일
                </h3>
                <p className="mt-1 text-sm text-[#6D8495]">
                  {item.meaning}
                </p>
              </div>
            </button>

            {/* 대표 이미지 설정 */}
            <label className="mx-5 mb-5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D3E3ED] py-2.5 text-xs font-semibold text-[#456B84] hover:bg-[#F2F8FC]">
              <Icon name="upload" size={15} />
              대표 이미지 설정

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  const reader = new FileReader();

                  reader.onload = () =>
                    onImage(item.id, String(reader.result));

                  reader.readAsDataURL(file);
                }}
              />
            </label>
          </article>
        ))}

        {saved.length === 0 && (
          <div className="col-span-full rounded-3xl border border-dashed border-[#BCD2E0] py-20 text-center text-[#7891A3]">
            아직 저장한 날짜가 없어요.
          </div>
        )}
      </div>

      {/* 날짜 삭제 확인 모달 */}
      {deleteTarget && (
        <div
          className="modal-backdrop"
          onClick={() => setDeleteTarget(null)}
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
              onClick={() => setDeleteTarget(null)}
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
              {deleteTarget.month}월 {deleteTarget.day}일
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#62788A]">
              보관함에서 해당 날짜를 삭제하시겠어요?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                autoFocus
                className="rounded-xl border border-[#D3E3ED] py-3 text-sm font-semibold text-[#456B84] hover:bg-[#F1F7FB]"
                onClick={() => setDeleteTarget(null)}
              >
                취소
              </button>

              <button
                type="button"
                className="rounded-xl bg-[#B94A4A] py-3 text-sm font-semibold text-white transition hover:bg-[#A13D3D]"
                onClick={() => {
                  onDelete(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


function ProfileModal({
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

function LoginNoticeModal({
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

function LoginModal({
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

function DetailModal({ item, onClose }: { item: SavedDate; onClose: () => void }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal max-w-2xl p-0" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close z-10 bg-white/90" onClick={onClose}><Icon name="close" /></button>
        <div className="grid sm:grid-cols-[.8fr_1.2fr]">
          <img src={item.image || flowerImage} className="h-60 w-full object-cover sm:h-full sm:min-h-[500px]" alt="" />
          <div className="p-7 sm:p-9">
            <span className="eyebrow">저장한 날짜</span>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#183D5B]">{item.month}월 {item.day}일</h2>
            <div className="mt-7 space-y-5">
              {[["탄생화", item.flower, item.meaning], ["이달의 탄생석", item.birthstone, `${item.month}월의 보석`], ["오늘의 탄생석", item.detailStone, "직관과 균형"]].map(([label, title, desc]) => <div className="border-b border-[#DFEAF1] pb-4" key={label}><span className="eyebrow">{label}</span><div className="mt-1 flex items-end justify-between"><strong className="text-lg text-[#245B85]">{title}</strong><small className="text-[#7991A2]">{desc}</small></div></div>)}
              <div><span className="eyebrow">탄생색</span><div className="mt-3 flex items-center gap-3"><i className="h-10 w-10 rounded-full" style={{ background: item.color }} /><strong>{item.colorName}</strong></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function App() {
  const [page, setPage] = useState<
  "home" | "mypage" | "archive" | "settings"
  >("home");

  const [loggedIn, setLoggedIn] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [detail, setDetail] = useState<SavedDate | null>(null);
  const [profile, setProfile] = useState<Profile>({
    nickname: "사용자",
    email: "demo@example.com",
  });

const [profileOpen, setProfileOpen] = useState(false);
const [toast, setToast] = useState<Toast | null>(null);

  const [saved, setSaved] = useState<SavedDate[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("bloomday-saved") || "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "bloomday-saved",
        JSON.stringify(saved)
      );
    } catch {
      // Images may exceed local storage in this demo.
    }
  }, [saved]);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  const saveResult = (result: Result) => {
    const isDuplicate = saved.some(
      (v) =>
        v.month === result.month &&
        v.day === result.day
    );

    const archiveAction = {
      label: "보관함으로 가기",
      onClick: () => {
        setToast(null);
        setPage("archive");
      },
    };

    if (isDuplicate) {
      setToast({
        message: "이미 보관함에 저장된 날짜예요.",
        action: archiveAction,
      });

      return;
    }

    setSaved((prev) => [
      { ...result, id: Date.now() },
      ...prev,
    ]);

    setToast({
      message: "보관함에 날짜를 저장했어요.",
      action: archiveAction,
    });
  };

  const deleteResult = (id: number) => {
    setSaved((prev) =>
      prev.filter((v) => v.id !== id)
    );

    setToast({
      message: "보관함에서 날짜를 삭제했어요.",
    });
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

  const isMyPage =
    page === "mypage" ||
    page === "archive" ||
    page === "settings";;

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
        onImage={(id, image) =>
          setSaved((prev) =>
            prev.map((v) =>
              v.id === id ? { ...v, image } : v
            )
          )
        }
      />
    );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#203E55]">
      <header className="sticky top-0 z-30 border-b border-[#DCE8F0] bg-[#FFFFFF]/90 px-5 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between">
          <div onClick={() => setPage("home")}>
            <Logo />
          </div>

          {/* PC 및 태블릿 상단바 */}
          <nav className="hidden items-center gap-2 sm:flex">
            <button
              className="login-btn"
              onClick={handleAuthClick}
            >
              {loggedIn ? "로그아웃" : "로그인"}
            </button>

            {loggedIn && (
              <button
                className={`nav-btn ${
                  isMyPage ? "selected" : ""
                }`}
                onClick={() => setPage("mypage")}
              >
                <Icon name="user" size={18} />
                마이페이지
              </button>
            )}
          </nav>

          {/* 모바일 로그인 및 로그아웃 */}
          <button
            className="login-btn sm:hidden"
            onClick={handleAuthClick}
          >
            {loggedIn ? "로그아웃" : "로그인"}
          </button>
        </div>
      </header>

      {/* 페이지 렌더링 */}
      <div className={loggedIn ? "pb-20 sm:pb-0" : ""}>
        {content}
      </div>

      {/* 모바일 하단바 */}
      {loggedIn && (
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[#D5E4EE] bg-[#FFFFFF]/95 px-4 py-2 backdrop-blur-lg sm:hidden">
          <button
            className={`mobile-nav ${
              page === "home" ? "active" : ""
            }`}
            onClick={() => setPage("home")}
          >
            <Icon name="home" size={19} />
            홈
          </button>

          <button
            className={`mobile-nav ${
              isMyPage ? "active" : ""
            }`}
            onClick={() => setPage("mypage")}
          >
            <Icon name="user" size={19} />
            마이페이지
          </button>
        </nav>
      )}

      {/* Toast 알림 */}
      {toast && (
        <div
          className={`toast-container ${
            loggedIn ? "toast-logged-in" : ""
          }`}
        >
          <div className="toast">
            <span role="status">{toast.message}</span>

            {toast.action && (
              <button
                type="button"
                className="toast-action"
                onClick={toast.action.onClick}
              >
                {toast.action.label}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 로그인 모달 */}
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