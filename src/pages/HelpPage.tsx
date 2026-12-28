import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { guides, faqs, supportLinks } from "../data/help";

type HelpPageProps = {
  selectedId?: number;
};

export default function HelpPage({ selectedId }: HelpPageProps) {
  const [openId, setOpenId] = useState<number | null>(
    selectedId ?? null
  );

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="pb-24 text-[#191E32]">
      {/* 서비스 이용 가이드 */}
      <section>
        <h1 className="mb-4 text-[22px] font-bold">
          서비스 이용 가이드
        </h1>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {guides.map((guide) => {
            const Icon = guide.icon;

            return (
              <div
                key={guide.id}
                id={`help-${guide.id}`}
                className={`flex min-h-[64px] items-center
                  gap-3 rounded-xl border bg-white px-4 py-3 ${
                    selectedId === guide.id
                      ? "border-[#4559D7]"
                      : "border-[#EDEFF3]"
                  }`}
              >
                <div
                  className="flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-[#F4F6FD]"
                >
                  <Icon
                    size={18}
                    color="#4559D7"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h2 className="text-[15px] font-bold">
                    {guide.title}
                  </h2>

                  <p className="mt-1 text-[12px] text-[#606573]">
                    {guide.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="mt-8">
        <h2 className="mb-3 text-[20px] font-bold">
          자주 묻는 질문
        </h2>

        <div
          className="flex flex-col gap-1 rounded-xl
            border border-[#EEF0F4] bg-[#F7F8FA]
            px-4 py-5 sm:px-8"
        >
          {faqs.slice(0, 3).map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                id={`help-${faq.id}`}
                className="overflow-hidden rounded-md
                  border border-[#ECEEF2] bg-white"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="flex min-h-[42px] w-full
                      cursor-pointer items-center justify-between
                      gap-3 px-4 py-3 text-left
                      hover:bg-[#FAFBFD]"
                  >
                    <span className="text-[14px] font-bold">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 text-[#606573]
                        transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                </h3>

                <div
                  id={`faq-answer-${faq.id}`}
                  hidden={!isOpen}
                  className="border-t border-[#ECEEF2]
                    bg-white p-4 text-[13px]
                    leading-6 text-[#606573]"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 추가 도움말 */}
      <section
        className="mt-6 rounded-xl border
          border-[#EEF0F4] bg-[#F7F8FC] p-5"
      >
        <h2 className="text-[15px] font-bold">
          추가 도움이 필요하신가요?
        </h2>

        <p className="mt-2 text-[13px] leading-5 text-[#606573]">
          금융 관련 문의는 해당 금융회사, 출입국·체류 관련
          문의는 공식 상담기관을 통해 확인할 수 있어요.
        </p>

        <div
          className="mt-2 flex flex-wrap items-center
            gap-1 text-[13px] font-semibold text-[#4559D7]"
        >
          {supportLinks.map((link, index) => (
            <div key={link.id} className="flex items-center gap-1">
              {index > 0 && (
                <span aria-hidden="true">·</span>
              )}

              {link.url ? (
                <a href={link.url} className="hover:underline">
                  {link.title}
                </a>
              ) : (
                <span>{link.title}</span>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}