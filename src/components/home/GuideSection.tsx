import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDE_TIME = 5000;

// TODO: PM 전달 후 금융생활 가이드 콘텐츠 수정
const guides = [
  {
    id: 1,
    title: "한국에서 은행 계좌를 만들기 전,\n무엇을 확인해야 할까요?",
    description:
      "신분증, 체류 상태, 필요한 서류 등\n계좌 개설 전에 알아두면 좋은 내용을 확인하세요.",
    emoji: "🏦",
    bg: "bg-[#EBF1FD]",
    color: "text-[#4559D7]",
  },
  {
    id: 2,
    title: "체류기간 만료일이 다가오면\n무엇부터 준비해야 할까요?",
    description:
      "체류기간 만료일을 확인하고,\n필요한 서류와 방문 일정을 준비해 보세요.",
    emoji: "🛂",
    bg: "bg-[#F1EDFC]",
    color: "text-[#8262D6]",
  },
  {
    id: 3,
    title: "나에게 맞는 카드를 고를 때\n어떤 혜택을 비교할까요?",
    description:
      "교통비, 식비 등 자주 사용하는 항목과\n카드별 할인 혜택을 비교해 보세요.",
    emoji: "💳",
    bg: "bg-[#E5F6F1]",
    color: "text-[#21866F]",
  },
  {
    id: 4,
    title: "계약서를 작성할 때\n무엇을 확인해야 할까요?",
    description:
      "계약 기간과 갱신 조건을 확인하고,\n중요한 계약 정보를 안전하게 보관하세요.",
    emoji: "📑",
    bg: "bg-[#FFF2E5]",
    color: "text-[#C97726]",
  },
];

export default function GuideSection() {
  const [index, setIndex] = useState(0);

  // 가이드 변경 시 자동 전환 타이머 재설정
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % guides.length);
    }, SLIDE_TIME);

    return () => clearTimeout(timer);
  }, [index]);

  const prevGuide = () => {
    setIndex((prev) =>
      prev === 0 ? guides.length - 1 : prev - 1
    );
  };

  const nextGuide = () => {
    setIndex((prev) => (prev + 1) % guides.length);
  };

  return (
    <section className="flex min-w-0 flex-col">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-5 w-1 rounded-full bg-[#4559D7]" />

        <h2 className="text-[22px] font-bold text-[#191E32]">
          한국 금융생활 가이드
        </h2>
      </div>

      {/* 가이드 카드 */}
      <div
        className={`relative flex min-h-[262px] flex-1 flex-col
          overflow-hidden rounded-2xl transition-colors duration-300
          ${guides[index].bg}`}
      >
        <div
          className="flex flex-1 transition-transform duration-300"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {guides.map((guide, i) => (
            <div
              key={guide.id}
              aria-hidden={index !== i}
              className="w-full shrink-0 p-6"
            >
              <span
                className={`rounded-full bg-white/60 px-3 py-1
                  text-[11px] font-bold ${guide.color}`}
              >
                FINANCIAL GUIDE 0{guide.id}
              </span>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3
                    className="whitespace-pre-line break-keep
                      text-[19px] font-bold leading-7 text-[#191E32]"
                  >
                    {guide.title}
                  </h3>

                  <p
                    className="mt-3 whitespace-pre-line break-keep
                      text-[13px] leading-5 text-[#606573]"
                  >
                    {guide.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="shrink-0 rotate-12 text-[52px] sm:text-[76px]"
                >
                  {guide.emoji}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 슬라이드 컨트롤 */}
        <div className="flex items-center justify-between px-6 pb-5">
          <div className="flex gap-3">
            {guides.map((guide, i) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}번째 가이드`}
                aria-current={index === i ? "true" : undefined}
                className={`h-2 w-2 cursor-pointer rounded-full ${
                  index === i
                    ? "bg-[#4559D7]"
                    : "bg-[#C2C8D3]"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={prevGuide}
              aria-label="이전 가이드"
              className="flex h-8 w-8 cursor-pointer
                items-center justify-center rounded-full bg-white"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={nextGuide}
              aria-label="다음 가이드"
              className="flex h-8 w-8 cursor-pointer
                items-center justify-center rounded-full bg-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}