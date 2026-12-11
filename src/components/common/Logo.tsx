export default function Logo() {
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
