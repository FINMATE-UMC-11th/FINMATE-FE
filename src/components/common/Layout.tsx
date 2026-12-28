import { useEffect, useState, type ReactNode } from "react";

import Header from "./Header";
import ChatbotButton from "./ChatbotButton";
import SearchPanel from "./SearchPanel";
import HelpPage from "../../pages/HelpPage";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hash, setHash] = useState(window.location.hash);
  const [version, setVersion] = useState(0);
  
  // TODO: 공통 라우터 설정 후 페이지 이동 방식 변경
  // 공통 라우터가 TanStack Router로 확정 되면 적용 후 로직 수정
  const [page, id] = hash.split("/");
  const isHelp = page === "#help";
  const selectedId = id ? Number(id) : undefined;

  useEffect(() => {
    function handleHash() {
      setHash(window.location.hash);
      setIsSearchOpen(false);
    }

    window.addEventListener("hashchange", handleHash);

    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  useEffect(() => {
    if (isHelp && selectedId) {
      document.getElementById(`help-${selectedId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, isHelp, selectedId, version]);

  function navigate(path: string) {
    let url: URL;

    try {
      url = new URL(path, window.location.href);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) {
      return;
    }

    setIsSearchOpen(false);

    // 동일한 FAQ를 다시 선택하면 답변이 펼쳐지도록 처리
    if (url.href === window.location.href) {
      setVersion((prev) => prev + 1);
      return;
    }

    window.location.assign(url.href);
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative">
        <Header
          isHelp={isHelp}
          onHome={() => navigate("#home")}
          onHelp={() => navigate("#help")}
          onSearch={() => setIsSearchOpen((prev) => !prev)}
        />

        {isSearchOpen && (
          <SearchPanel
            onClose={() => setIsSearchOpen(false)}
            onSelect={navigate}
          />
        )}
      </div>

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        {isHelp ? (
          <HelpPage
            key={`${hash}:${version}`}
            selectedId={selectedId}
          />
        ) : (
          children
        )}
      </main>

      <ChatbotButton />
    </div>
  );
}