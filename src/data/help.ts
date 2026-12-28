import {
  Landmark,
  MessageCircle,
  FileText,
  ClipboardList,
  CalendarDays,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type Guide = {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
};

type SupportLink = {
  id: number;
  title: string;
  url: string | null;
};

// TODO: 공통 라우터 설정 후 서비스별 페이지 연결
export const guides: Guide[] = [
  {
    id: 1,
    icon: Landmark,
    title: "금융상품 탐색",
    description: "상품 비교와 준비 체크리스트",
  },
  {
    id: 2,
    icon: MessageCircle,
    title: "AI 금융 챗봇",
    description: "질문하는 방법과 답변 출처",
  },
  {
    id: 3,
    icon: FileText,
    title: "계약서 · 보관함",
    description: "계약서 분석과 보관 방법",
  },
  {
    id: 4,
    icon: ClipboardList,
    title: "체류 준비 가이드",
    description: "체류 절차와 금융 준비사항",
  },
  {
    id: 5,
    icon: CalendarDays,
    title: "일정 · 진행관리",
    description: "알림과 준비 상태 확인",
  },
  {
    id: 6,
    icon: ShieldCheck,
    title: "개인정보 및 보안",
    description: "동의, 정보 가림, 데이터 삭제",
  },
];

// TODO: FAQ 조회 API 연동
export const faqs: Faq[] = [
  {
    id: 7,
    question: "FINMATE에서 은행 계좌를 만들 수 있나요?",
    answer: "답변을 준비하고 있습니다.",
  },
  {
    id: 8,
    question: "계약서 원본이 AI 서버에 전송되나요?",
    answer: "답변을 준비하고 있습니다.",
  },
  {
    id: 9,
    question: "AI 챗봇의 답변을 어떻게 확인하나요?",
    answer: "답변을 준비하고 있습니다.",
  },
];

// TODO: PM과 상담 연결 방식 협의 후 링크 적용
export const supportLinks: SupportLink[] = [
  {
    id: 1,
    title: "외국인종합안내센터 1345",
    url: null,
  },
  {
    id: 2,
    title: "금융회사 공식 상담",
    url: null,
  },
];