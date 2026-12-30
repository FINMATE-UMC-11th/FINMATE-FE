import type { Language } from "../../types/onboarding";
import logo from "../../assets/onboarding/logo.png";

const goalIds = ["account", "money", "terms", "contracts", "documents", "unsure"];

const messages = {
  ko: {
    section: "선택 프로필", title: "한국에서 어떤 금융생활을 시작하고 싶으신가요?",
    description: "관심 있는 항목을 모두 선택해 주세요. 이후에도 변경할 수 있어요.",
    goals: [
      ["계좌·카드 만들기", "내게 맞는 금융상품 탐색"],
      ["생활비·급여·저축 관리", "금융상품과 준비서류 확인"],
      ["어려운 금융용어 이해", "모국어로 쉽게 질문하기"],
      ["계약서 이해·관리", "계약서 분석과 일정 관리"],
      ["목표별 서류 준비", ""],
      ["아직 잘 모르겠어요", "FINMATE 전체 서비스 둘러보기"],
    ],
    previous: "이전", next: "다음 →",
  },
  en: {
    section: "Your profile", title: "What would you like to do with your finances in Korea?",
    description: "Select everything that interests you. You can change this later.",
    goals: [
      ["Open an account or get a card", "Explore products that suit me"],
      ["Manage expenses, salary and savings", "Check products and required documents"],
      ["Understand financial terms", "Ask questions in my language"],
      ["Understand and manage contracts", "Review contracts and important dates"],
      ["Prepare documents for my goals", ""],
      ["I'm not sure yet", "Explore all FINMATE services"],
    ],
    previous: "Previous", next: "Next →",
  },
  zh: {
    section: "个人情况", title: "您想在韩国开始怎样的金融生活？",
    description: "请选择所有感兴趣的项目。之后也可以更改。",
    goals: [
      ["开立账户·办理银行卡", "寻找适合我的金融产品"],
      ["管理生活费、工资和储蓄", "查看金融产品和所需文件"],
      ["理解复杂的金融术语", "用母语轻松提问"],
      ["理解和管理合同", "分析合同并管理日程"],
      ["按目标准备文件", ""],
      ["还不太确定", "浏览 FINMATE 的全部服务"],
    ],
    previous: "上一步", next: "下一步 →",
  },
};

type ProfileStepThreeProps = { language?: Language; goals: string[]; onGoalsChange: (goals: string[]) => void; onPrevious: () => void; onNext?: (selection: { goals: string[] }) => void };

export default function ProfileStepThree({ language = "ko", goals, onGoalsChange, onPrevious, onNext }: ProfileStepThreeProps) {
  const text = messages[language];

  function toggleGoal(id: string) {
    onGoalsChange(goals.includes(id) ? goals.filter((goal) => goal !== id) : [...goals, id]);
  }

  return (
    <main className="profile-page" lang={language}>
      <section className="profile-card profile-step-three" aria-labelledby="goals-title">
        <header className="profile-header">
          <img src={logo} alt="FINMATE" />
          <span>{text.section}</span>
        </header>
        <div className="profile-progress-label"><span>STEP 3 / 4</span><span>75%</span></div>
        <div className="profile-progress" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}><span /></div>
        <h1 id="goals-title">{text.title}</h1>
        <p className="profile-description">{text.description}</p>

        <div className="goal-grid">
          {goalIds.map((id, index) => {
            const selected = goals.includes(id);
            const [title, description] = text.goals[index];
            return (
              <button className={selected ? "goal-card selected" : "goal-card"} key={id} type="button" aria-pressed={selected} onClick={() => toggleGoal(id)}>
                <span className="goal-mark" aria-hidden="true">{selected ? "✓" : "○"}</span>
                <strong>{title}</strong>
                {description && <span>{description}</span>}
              </button>
            );
          })}
        </div>

        <div className="profile-actions">
          <button type="button" onClick={onPrevious}>{text.previous}</button>
          <button type="button" onClick={() => onNext?.({ goals })}>{text.next}</button>
        </div>
      </section>
    </main>
  );
}
