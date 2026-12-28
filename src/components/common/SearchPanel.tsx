import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { Search, X } from "lucide-react";
import { searchAll, type SearchItem } from "../../api/search";

type SearchPanelProps = {
  onClose: () => void;
  onSelect: (path: string) => void;
};

export default function SearchPanel({
  onClose,
  onSelect,
}: SearchPanelProps) {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.isComposing) {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  useEffect(() => {
    return () => {
      request.current?.abort();
    };
  }, []);

  function change(value: string) {
    request.current?.abort();

    setKeyword(value);
    setResults([]);
    setLoading(false);
    setMessage("");
  }

  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const query = keyword.trim();

    if (!query) {
      setMessage("검색어를 입력해 주세요.");
      return;
    }

    // 중복 검색 요청 방지를 위해 이전 요청 취소
    request.current?.abort();

    const controller = new AbortController();
    request.current = controller;

    setLoading(true);
    setMessage("");
    setResults([]);

    try {
      const list = await searchAll(query, controller.signal);

      if (controller.signal.aborted) {
        return;
      }

      setResults(list);

      if (list.length === 0) {
        setMessage("검색 결과가 없습니다.");
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setMessage(
          error instanceof Error
            ? error.message
            : "검색에 실패했어요."
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-[#191E32]/55"
      />

      {/* 검색 패널 */}
      <section
        aria-label="키워드 검색"
        className="absolute top-full left-0 z-[70]
          max-h-[70dvh] w-full overflow-y-auto
          bg-white px-5 pt-4 pb-[55px] text-[#191E32]"
      >
        <button
          type="button"
          aria-label="검색 닫기"
          onClick={onClose}
          className="absolute top-3 right-6 grid size-8
            cursor-pointer place-items-center
            rounded-lg bg-[#EEF2FC]"
        >
          <X size={18} />
        </button>

        <h2
          className="mx-auto mb-5 w-fit border-b-2
            border-[#4559D7] pb-1 font-bold text-[#4559D7]"
        >
          키워드 검색
        </h2>

        <div className="mx-auto max-w-[500px]">
          <form
            role="search"
            onSubmit={submit}
            className="flex h-10 overflow-hidden rounded-md
              border border-[#4559D7] focus-within:ring-2
              focus-within:ring-indigo-200"
          >
            <input
              type="search"
              autoFocus
              aria-label="검색어"
              placeholder="검색어를 입력해 주세요."
              value={keyword}
              onChange={(e) => change(e.target.value)}
              className="min-w-0 flex-1 px-3 text-[13px] outline-none"
            />

            <button
              type="submit"
              aria-label="검색 실행"
              disabled={loading}
              className="grid w-[46px] cursor-pointer
                place-items-center bg-[#4559D7]
                text-white disabled:opacity-60"
            >
              <Search size={17} />
            </button>
          </form>

          <p
            role="status"
            className="mt-4 text-center text-sm text-slate-600 empty:hidden"
          >
            {loading ? "검색 중입니다." : message}
          </p>

          {/* 검색 결과 */}
          {results.map((item) => (
            <button
              type="button"
              key={`${item.category}:${item.id}`}
              onClick={() => onSelect(item.path)}
              className="block w-full cursor-pointer
                border-b border-slate-100 p-3
                text-left hover:bg-[#F7F8FD]"
            >
              <span className="text-xs font-semibold text-[#4559D7]">
                {item.category}
              </span>

              <strong className="mt-1 block text-sm">
                {item.title}
              </strong>

              {item.description && (
                <span className="mt-1 block text-xs text-slate-600">
                  {item.description}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}