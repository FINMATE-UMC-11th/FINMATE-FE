import type { Language } from "../../types/onboarding";

const goalIds = ["account", "savings", "terms", "contracts", "visa", "unsure"];

const messages = {
  ko: {
    section: "기본 프로필",
    title: "한국에서 어떤 생활을 준비하고 싶으신가요?",
    description: "관심 있는 항목을 모두 선택해 주세요.",
    goals: [
      ["계좌·카드 만들기", "나에게 맞는 금융상품 탐색"],
      ["예금·적금 알아보기", "저축 상품 비교 및 가입 조건 확인"],
      ["어려운 금융용어 이해", "모국어로 쉽게 질문하기"],
      ["계약서 이해·관리", "계약서 정보 및 주요 일정 관리"],
      ["비자 관리", "비자 변경·연장 절차 및 준비서류 확인"],
      ["아직 잘 모르겠어요", "FINMATE 전체 서비스 둘러보기"],
    ],
    previous: "이전",
    next: "다음 →",
  },
  en: {
    section: "Basic profile",
    title: "What would you like to prepare for life in Korea?",
    description: "Select everything that interests you.",
    goals: [
      ["Open an account or get a card", "Explore products that suit me"],
      ["Explore savings products", "Compare savings options and eligibility"],
      ["Understand financial terms", "Ask questions in my language"],
      [
        "Understand and manage contracts",
        "Manage contract details and key dates",
      ],
      ["Manage my visa", "Check visa changes, extensions and documents"],
      ["I'm not sure yet", "Explore all FINMATE services"],
    ],
    previous: "Previous",
    next: "Next →",
  },
  zh: {
    section: "基本资料",
    title: "您想为在韩国的生活做哪些准备？",
    description: "请选择所有感兴趣的项目。",
    goals: [
      ["开立账户·办理银行卡", "寻找适合我的金融产品"],
      ["了解存款·储蓄", "比较储蓄产品及开户条件"],
      ["理解复杂的金融术语", "用母语轻松提问"],
      ["理解和管理合同", "管理合同信息和重要日期"],
      ["管理签证", "了解签证变更、延期手续及材料"],
      ["还不太确定", "浏览 FINMATE 的全部服务"],
    ],
    previous: "上一步",
    next: "下一步 →",
  },
};

type ProfileStepThreeProps = {
  language?: Language;
  goals: string[];
  onGoalsChange: (goals: string[]) => void;
  onPrevious: () => void;
  onNext?: () => void;
};

export default function ProfileStepThree({
  language = "ko",
  goals,
  onGoalsChange,
  onPrevious,
  onNext,
}: ProfileStepThreeProps) {
  const text = messages[language];

  function toggleGoal(id: string) {
    if (id === "unsure") {
      onGoalsChange(goals.includes(id) ? [] : [id]);
      return;
    }
    const selectedGoals = goals.filter((goal) => goal !== "unsure");
    onGoalsChange(
      selectedGoals.includes(id)
        ? selectedGoals.filter((goal) => goal !== id)
        : [...selectedGoals, id],
    );
  }

  return (
    <main className="profile-page" lang={language}>
      <section
        className="profile-card profile-step-three"
        aria-labelledby="goals-title"
      >
        <header className="profile-header">
          <span>{text.section}</span>
        </header>
        <div className="profile-progress-label">
          <span>STEP 3 / 4</span>
          <span>75%</span>
        </div>
        <div
          className="profile-progress"
          role="progressbar"
          aria-valuenow={75}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span />
        </div>
        <h1 id="goals-title">{text.title}</h1>
        <p className="profile-description">{text.description}</p>

        <div className="goal-grid">
          {goalIds.map((id, index) => {
            const selected = goals.includes(id);
            const [title, description] = text.goals[index];
            return (
              <button
                className={selected ? "goal-card selected" : "goal-card"}
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleGoal(id)}
              >
                <span className="goal-mark" aria-hidden="true">
                  {selected ? "✓" : "○"}
                </span>
                <strong>{title}</strong>
                <span>{description}</span>
              </button>
            );
          })}
        </div>

        <div className="profile-actions">
          <button type="button" onClick={onPrevious}>
            {text.previous}
          </button>
          <button type="button" onClick={onNext}>
            {text.next}
          </button>
        </div>
      </section>
    </main>
  );
}
