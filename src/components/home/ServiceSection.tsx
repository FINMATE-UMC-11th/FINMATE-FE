import {
  Landmark,
  FileText,
  CalendarDays,
  ClipboardList,
} from "lucide-react";

import ServiceCard from "./ServiceCard";

// TODO: 공통 라우터 설정 후 서비스별 페이지 연결
const services = [
  {
    id: 1,
    icon: Landmark,
    title: "금융상품 탐색",
    description: "계좌와 카드를 비교하고\n내게 맞는 상품을 찾아요.",
  },
  {
    id: 2,
    icon: FileText,
    title: "계약서 보관함",
    description: "필요한 계약 정보만 골라\n한곳에서 편리하게 관리해요.",
  },
  {
    id: 3,
    icon: CalendarDays,
    title: "일정·진행관리",
    description: "중요한 일정을\n놓치지 않게 관리해요.",
  },
  {
    id: 4,
    icon: ClipboardList,
    title: "체류 준비 가이드",
    description: "체류 절차와 준비사항을\n한눈에 확인해요.",
  },
];

export default function ServiceSection() {
  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <div className="h-5 w-1 rounded-full bg-[#4559D7]" />

        <h2 className="text-[22px] font-bold text-[#191E32]">
          주요 서비스
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}