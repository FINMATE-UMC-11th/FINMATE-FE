export type SearchItem = {
  id: string | number;
  category: string;
  title: string;
  description?: string;
  path: string;
};

// TODO: 통합 검색 API 명세 확정 후 요청 및 응답 구조 수정
const endpoint = import.meta.env.VITE_SEARCH_URL?.trim();

function isItem(value: unknown): value is SearchItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.category === "string" &&
    typeof item.title === "string" &&
    (item.description === undefined ||
      typeof item.description === "string") &&
    typeof item.path === "string" &&
    (item.path.startsWith("/") || item.path.startsWith("#"))
  );
}

export async function searchAll(
  keyword: string,
  signal: AbortSignal,
): Promise<SearchItem[]> {
  if (!endpoint) {
    throw new Error("통합 검색을 준비하고 있어요.");
  }

  try {
    const url = new URL(endpoint, window.location.origin);
    url.searchParams.set("keyword", keyword);

    const res = await fetch(url, {
      signal,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.status === 401) {
      throw new Error("로그인 후 다시 검색해 주세요.");
    }

    if (!res.ok) {
      throw new Error("검색 결과를 불러오지 못했어요.");
    }

    const data = await res.json();

    if (!Array.isArray(data.results) || !data.results.every(isItem)) {
      throw new Error("검색 결과 형식이 올바르지 않습니다.");
    }

    return data.results;
  } catch (error) {
    if (error instanceof TypeError || error instanceof SyntaxError) {
      throw new Error("검색 결과를 불러오지 못했어요. 다시 시도해 주세요.");
    }

    throw error;
  }
}