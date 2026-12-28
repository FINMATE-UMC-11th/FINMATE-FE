import {
  ChevronDown,
  CircleQuestionMark,
  Globe,
  LogIn,
  LogOut,
  Search,
  UserRound,
} from "lucide-react";

import logo from "../../assets/logo.webp";

type HeaderProps = {
  isLoggedIn?: boolean;
  language?: string;
  isHelp?: boolean;
  onHome: () => void;
  onAuth?: () => void;
  onMyPage?: () => void;
  onHelp: () => void;
  onLanguage?: () => void;
  onSearch: () => void;
};

const menu =
  "flex min-h-8 items-center gap-1 whitespace-nowrap rounded-sm hover:text-[#4559D7] focus-visible:outline-indigo-600 enabled:cursor-pointer";

const menuIcon = "hidden min-[360px]:block";

export default function Header({
  isLoggedIn = false,
  language = "한국어",
  isHelp = false,
  onHome,
  onAuth,
  onMyPage,
  onHelp,
  onLanguage,
  onSearch,
}: HeaderProps) {
  const AuthIcon = isLoggedIn ? LogOut : LogIn;

  return (
    <header
      className="relative z-[80] border-b
        border-[#F1F2F6] bg-white text-[#191E32]"
    >
      <div
        className="mx-auto flex min-h-[60px]
          max-w-[1440px] flex-wrap items-center
          justify-between gap-2 px-4 py-2 sm:px-6"
      >
        {/* 로고 */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onHome}
            aria-label="FINMATE 홈"
            className="block h-[35px] w-[122px]
              cursor-pointer overflow-hidden"
          >
            <img
              src={logo}
              alt="FINMATE"
              className="w-[142px] max-w-none
                -translate-x-[11px] -translate-y-[6px]"
            />
          </button>

          <span
            className="ml-9 hidden border-l
              border-[#DEDFE5] pl-4 text-[13px]
              text-[#545B69] min-[900px]:block"
          >
            나의 금융생활을 위한 가이드
          </span>
        </div>

        {/* 헤더 메뉴 */}
        <nav
          aria-label="주 메뉴"
          className="flex w-full flex-wrap items-center
            justify-between gap-x-2 text-xs font-bold
            sm:w-auto sm:gap-x-3 sm:text-sm"
        >
          <button
            type="button"
            className={menu}
            disabled={!onAuth}
            onClick={onAuth}
          >
            <AuthIcon size={13} className={menuIcon} />
            {isLoggedIn ? "로그아웃" : "로그인"}
          </button>

          <button
            type="button"
            className={menu}
            disabled={!onMyPage}
            onClick={onMyPage}
          >
            <UserRound size={13} className={menuIcon} />
            마이페이지
          </button>

          <button
            type="button"
            onClick={onHelp}
            aria-current={isHelp ? "page" : undefined}
            className={`${menu} ${isHelp ? "text-[#4559D7]" : ""}`}
          >
            <CircleQuestionMark size={13} className={menuIcon} />
            도움말
          </button>

          <button
            type="button"
            className={menu}
            disabled={!onLanguage}
            onClick={onLanguage}
          >
            <Globe size={13} className={menuIcon} />
            {language}
            <ChevronDown size={11} />
          </button>

          <button
            type="button"
            aria-label="검색"
            onClick={onSearch}
            className="grid h-8 w-9 cursor-pointer
              place-items-center rounded-lg
              border border-[#E6E9F2]
              bg-[#F7F8FC] hover:bg-indigo-50"
          >
            <Search size={16} />
          </button>
        </nav>
      </div>
    </header>
  );
}