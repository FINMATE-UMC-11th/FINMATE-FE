import type { Language } from "../../types/onboarding";
import logo from "../../assets/onboarding/logo.png";

const labels = {
  ko: {
    section: "선택 프로필", title: "현재 어떤 일을 하고 계신가요?",
    description: "필요한 금융서류와 상품 조건을 살펴보는 데 도움이 돼요.",
    workLabel: "직업 및 활동 상태 (필수)",
    work: ["학생이에요", "직장에 다니고 있어요", "구직 중이에요", "사업을 하고 있어요", "그 외 / 잘 모르겠어요"],
    identityLabel: "현재 보유한 신분증 (필수)",
    identity: ["외국인등록증·국내 체류 관련 신분증", "여권", "둘 다", "아직 없어요", "잘 모르겠어요"],
    hint: "신분증 번호나 사진은 수집하지 않아요.", previous: "이전", next: "다음 →",
  },
  en: {
    section: "Your profile", title: "What do you currently do?",
    description: "This helps us show relevant financial documents and product requirements.",
    workLabel: "Work and activity status (required)",
    work: ["I'm a student", "I'm employed", "I'm looking for work", "I run a business", "Other / I'm not sure"],
    identityLabel: "ID documents you have (required)",
    identity: ["Alien registration card or Korean residence ID", "Passport", "Both", "I don't have one yet", "I'm not sure"],
    hint: "We don't collect ID numbers or photos.", previous: "Previous", next: "Next →",
  },
  zh: {
    section: "个人情况", title: "您目前从事什么工作？",
    description: "这有助于了解所需的金融文件及产品条件。",
    workLabel: "职业及活动状态（必填）",
    work: ["我是学生", "我有工作", "我正在求职", "我在经营企业", "其他 / 不确定"],
    identityLabel: "目前持有的身份证件（必填）",
    identity: ["外国人登录证或韩国居留相关证件", "护照", "两者都有", "目前没有", "不确定"],
    hint: "我们不会收集证件号码或照片。", previous: "上一步", next: "下一步 →",
  },
};

const workValues = ["student", "employed", "job-seeker", "business", "other"];
const identityValues = ["residence-id", "passport", "both", "none", "unsure"];

type ProfileStepTwoProps = { language?: Language; work: string | null; onWorkChange: (value: string) => void; identity: string | null; onIdentityChange: (value: string) => void; onPrevious: () => void; onNext?: (selection: { work: string | null; identity: string | null }) => void };

export default function ProfileStepTwo({ language = "ko", work, onWorkChange, identity, onIdentityChange, onPrevious, onNext }: ProfileStepTwoProps) {
  const text = labels[language];

  return (
    <main className="profile-page" lang={language}>
      <section className="profile-card profile-step-two" aria-labelledby="work-title">
        <header className="profile-header">
          <img src={logo} alt="FINMATE" />
          <span>{text.section}</span>
        </header>
        <div className="profile-progress-label"><span>STEP 2 / 4</span><span>50%</span></div>
        <div className="profile-progress" role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}><span /></div>
        <h1 id="work-title">{text.title}</h1>
        <p className="profile-description">{text.description}</p>

        <div className="profile-choices">
          <fieldset className="situation-options">
            <legend>{text.workLabel}</legend>
            {workValues.map((value, index) => (
              <label key={value}><input type="radio" name="work" checked={work === value} onChange={() => onWorkChange(value)} />{text.work[index]}</label>
            ))}
          </fieldset>
          <fieldset className="situation-options">
            <legend>{text.identityLabel}</legend>
            {identityValues.map((value, index) => (
              <label key={value}><input type="radio" name="identity" checked={identity === value} onChange={() => onIdentityChange(value)} />{text.identity[index]}</label>
            ))}
            <p>{text.hint}</p>
          </fieldset>
        </div>
        <div className="profile-actions">
          <button type="button" onClick={onPrevious}>{text.previous}</button>
          <button type="button" disabled={!work || !identity} onClick={() => onNext?.({ work, identity })}>{text.next}</button>
        </div>
      </section>
    </main>
  );
}
