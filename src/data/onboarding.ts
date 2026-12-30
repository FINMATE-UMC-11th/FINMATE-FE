import bankIcon from "../assets/onboarding/bank.svg";
import chatIcon from "../assets/onboarding/chat.svg";
import documentIcon from "../assets/onboarding/document.svg";
import clipboardIcon from "../assets/onboarding/clipboard.svg";

export const features = [
  { icon: bankIcon, label: "금융상품 탐색" },
  { icon: chatIcon, label: "다국어 AI 챗봇" },
  { icon: documentIcon, label: "계약서 · 보관함" },
  { icon: clipboardIcon, label: "체류 준비 가이드" },
];

export const copy = {
  ko: {
    title: "한국에서의 금융생활, FINMATE와 함께 시작해요.",
    description: "금융상품 탐색부터 계약서 관리, 체류 준비까지 한곳에서",
    features: features.map((feature) => feature.label),
    start: "시작하기",
    guestHint: "회원가입 없이도 이용할 수 있어요.",
    guest: "비회원으로 둘러보기",
    signup: {
      title: "FINMATE에 오신 것을 환영해요!",
      description: "나의 금융 준비 기록을 안전하게 관리해 보세요.",
      methodLabel: "계속할 방법 선택",
      email: "이메일로 계속하기",
      google: "Google로 계속하기",
      required: "필수 동의",
      terms: "[필수] 서비스 이용약관 동의",
      privacy: "[필수] 개인정보 처리 안내 확인 및 동의",
      continue: "계속하기",
    },
  },
  en: {
    title: "Start your financial life in Korea with FINMATE.",
    description:
      "Explore products, manage contracts, and plan your stay—all in one place.",
    features: [
      "Explore products",
      "Multilingual AI chat",
      "Contracts & Vault",
      "Residency guide",
    ],
    start: "Get started",
    guestHint: "Explore without signing up.",
    guest: "Continue as a Guest",
    signup: {
      title: "Welcome to FINMATE!",
      description: "Keep track of your financial preparations securely.",
      methodLabel: "Choose how to continue",
      email: "Continue with email",
      google: "Continue with Google",
      required: "Required agreements",
      terms: "[Required] Agree to the Terms of Service",
      privacy: "[Required] Confirm and agree to the Privacy Notice",
      continue: "Continue",
    },
  },
  zh: {
    title: "与 FINMATE 一起开启韩国金融生活。",
    description: "金融产品探索、合同管理和居留准备，一站式完成",
    features: [
      "探索金融产品",
      "多语言 AI 聊天",
      "合同与保管箱",
      "居留准备指南",
    ],
    start: "开始使用",
    guestHint: "无需注册即可使用。",
    guest: "以访客身份浏览",
    signup: {
      title: "欢迎来到 FINMATE！",
      description: "安全管理您的金融准备记录。",
      methodLabel: "选择继续方式",
      email: "使用电子邮箱继续",
      google: "使用 Google 继续",
      required: "必需同意事项",
      terms: "[必需] 同意服务条款",
      privacy: "[必需] 确认并同意隐私声明",
      continue: "继续",
    },
  },
};

export const profilePageMessages = {
  ko: {
    section: "선택 프로필",
    title: "현재 한국에서 어떤 생활을 하고 계신가요?",
    description: "상황에 맞는 안내를 위해 알려주세요.",
    situations: [
      "현재 한국에 거주하고 있어요",
      "한국 입국을 준비하고 있어요",
      "아직 잘 모르겠어요",
    ],
    visa: "현재 체류자격 (선택)",
    visaPlaceholder: "체류자격 선택",
    search: "체류자격 코드 또는 이름 검색",
    expiry: "체류기간 만료일 (선택)",
    expiryPlaceholder: "날짜를 알고 있다면 선택",
    expiryHint: "날짜를 입력하지 않으면 만료 알림을 받지 않아요.",
    skip: "건너뛰기",
    next: "다음 →",
  },
  en: {
    section: "Your profile",
    title: "What is your current situation in Korea?",
    description: "Tell us so we can show guidance that fits your situation.",
    situations: [
      "I currently live in Korea",
      "I'm preparing to enter Korea",
      "I'm not sure yet",
    ],
    visa: "Current visa status (optional)",
    visaPlaceholder: "Select visa status",
    search: "Search visa code or name",
    expiry: "Visa expiry date (optional)",
    expiryPlaceholder: "Select a date if you know it",
    expiryHint: "Without a date, you won't receive expiry reminders.",
    skip: "Skip",
    next: "Next →",
  },
  zh: {
    section: "个人情况",
    title: "您目前在韩国的生活情况是？",
    description: "请告诉我们，以便提供适合您情况的指引。",
    situations: ["我目前居住在韩国", "我正在准备入境韩国", "我还不确定"],
    visa: "当前居留资格（可选）",
    visaPlaceholder: "选择居留资格",
    search: "搜索居留资格代码或名称",
    expiry: "居留期限到期日（可选）",
    expiryPlaceholder: "知道日期的话请选择",
    expiryHint: "未填写日期将无法收到到期提醒。",
    skip: "跳过",
    next: "下一步 →",
  },
};

export const visas = [
  { code: "D-2", ko: "유학", en: "Study", zh: "留学" },
  { code: "D-10", ko: "구직", en: "Job seeker", zh: "求职" },
  { code: "E-7", ko: "취업", en: "Employment", zh: "工作" },
  {
    code: "E-9",
    ko: "비전문취업",
    en: "Non-professional employment",
    zh: "非专业就业",
  },
  { code: "F-2", ko: "거주", en: "Residence", zh: "居住" },
  { code: "F-5", ko: "영주", en: "Permanent residence", zh: "永住" },
  { code: "F-6", ko: "결혼이민", en: "Marriage migrant", zh: "婚姻移民" },
  {
    code: "other",
    ko: "기타 / 모르겠어요",
    en: "Other / I'm not sure",
    zh: "其他 / 不确定",
  },
];
