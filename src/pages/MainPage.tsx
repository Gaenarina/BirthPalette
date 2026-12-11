import { useState } from "react";
import Icon from "@/components/common/Icon";
import SelectBox from "@/components/common/SelectBox";
import EmptyCard from "@/components/birth/EmptyCard";
import ResultCards from "@/components/birth/ResultCards";
import ColorCalendar from "@/components/birth/ColorCalendar";
import LoginNoticeModal from "@/components/modals/LoginNoticeModal";
import { daysInMonth, keywordOptions } from "@/data/mockBirthData";
import type { Result } from "@/types/birth";
import { getResult } from "@/utils/birthUtils";

export default function MainPage({ loggedIn, onSave, onLogin }: { loggedIn: boolean; onSave: (r: Result) => void; onLogin: () => void }) {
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
