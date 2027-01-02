import type { Language, Visa } from "../../types/onboarding";
import fini from "../../assets/onboarding/ui/complete-fini.png";

const goalIds = ["account", "savings", "terms", "contracts", "visa", "unsure"];
const workIds = ["student", "employed", "job-seeker", "business", "other"];
const identityIds = [
  "alien-registration",
  "permanent-residence",
  "domestic-residence",
  "passport",
  "none",
  "unsure",
];
const situationIds = ["resident", "arriving", "unsure"];

const messages = {
  ko: {
    section: "기본 프로필",
    title: "FINMATE를 시작할 준비가 되었어요!",
    description: "입력하신 정보를 바탕으로 나의 프로필이 등록되었어요.",
    profile: "나의 프로필",
    edit: "수정하기",
    labels: [
      "체류 상태",
      "체류자격",
      "직업",
      "관심 목표",
      "체류기간 만료일",
      "보유 신분증",
    ],
    situations: ["한국 거주 중", "한국 입국 준비 중", "잘 모르겠어요"],
    work: ["학생", "재직 중", "구직 중", "사업 중", "그 외"],
    goals: [
      "계좌·카드 만들기",
      "예금·적금 알아보기",
      "어려운 금융용어 이해",
      "계약서 이해·관리",
      "비자 관리",
      "아직 잘 모르겠어요",
    ],
    identity: [
      "외국인등록증",
      "영주증",
      "국내거소신고증",
      "여권",
      "보유한 신분증 없음",
      "잘 모르겠어요",
    ],
    empty: "선택 안 함",
    note: "프로필은 언제든 수정할 수 있어요.",
    finish: "FINMATE 시작하기",
  },
  en: {
    section: "Basic profile",
    title: "You're ready to get started with FINMATE!",
    description:
      "Your profile has been created from the information you entered.",
    profile: "My profile",
    edit: "Edit",
    labels: [
      "Residence status",
      "Visa status",
      "Occupation",
      "Goals",
      "Visa expiry date",
      "ID documents",
    ],
    situations: ["Living in Korea", "Preparing to enter Korea", "Not sure yet"],
    work: [
      "Student",
      "Employed",
      "Looking for work",
      "Running a business",
      "Other",
    ],
    goals: [
      "Open an account or get a card",
      "Explore savings products",
      "Understand financial terms",
      "Understand and manage contracts",
      "Manage my visa",
      "Not sure yet",
    ],
    identity: [
      "Alien registration card",
      "Permanent resident card",
      "Domestic residence card",
      "Passport",
      "No ID documents",
      "Not sure yet",
    ],
    empty: "Not selected",
    note: "You can edit your profile at any time.",
    finish: "Start FINMATE",
  },
  zh: {
    section: "基本资料",
    title: "您已准备好开始使用 FINMATE！",
    description: "已根据您填写的信息建立个人资料。",
    profile: "我的资料",
    edit: "修改",
    labels: [
      "居留状态",
      "居留资格",
      "职业",
      "关注目标",
      "居留期限到期日",
      "持有证件",
    ],
    situations: ["居住在韩国", "准备入境韩国", "尚不确定"],
    work: ["学生", "在职", "求职中", "经营企业", "其他"],
    goals: [
      "开立账户·办理银行卡",
      "了解存款·储蓄",
      "理解金融术语",
      "理解和管理合同",
      "管理签证",
      "尚不确定",
    ],
    identity: [
      "外国人登录证",
      "永久居留证",
      "国内居所申报证",
      "护照",
      "目前没有",
      "不确定",
    ],
    empty: "未选择",
    note: "您可以随时修改个人资料。",
    finish: "开始使用 FINMATE",
  },
};

type ProfileStepFourProps = {
  language?: Language;
  situation: string | null;
  visa: Visa | null;
  expiry: string;
  work: string | null;
  identity: string[];
  goals: string[];
  onEdit: () => void;
  onFinish?: () => void;
};

export default function ProfileStepFour({
  language = "ko",
  situation,
  visa,
  expiry,
  work,
  identity,
  goals,
  onEdit,
  onFinish,
}: ProfileStepFourProps) {
  const text = messages[language];
  const selectedGoals = goalIds
    .filter((id) => goals.includes(id))
    .map((id) => text.goals[goalIds.indexOf(id)]);
  const selectedIdentity = identityIds
    .filter((id) => identity.includes(id))
    .map((id) => text.identity[identityIds.indexOf(id)]);
  const values = [
    text.situations[situationIds.indexOf(situation ?? "")] ?? text.empty,
    visa
      ? `${visa.code === "other" ? "" : `${visa.code} `}${visa[language]}`
      : text.empty,
    text.work[workIds.indexOf(work ?? "")] ?? text.empty,
    selectedGoals.join(" · ") || text.empty,
    expiry ? expiry.replaceAll("-", ".") : text.empty,
    selectedIdentity.join(" · ") || text.empty,
  ];

  return (
    <main className="profile-page" lang={language}>
      <section
        className="profile-card profile-step-four"
        aria-labelledby="complete-title"
      >
        <header className="profile-header">
          <span>{text.section}</span>
        </header>
        <div className="profile-progress-label">
          <span>STEP 4 / 4</span>
          <span>100%</span>
        </div>
        <div
          className="profile-progress"
          role="progressbar"
          aria-valuenow={100}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span />
        </div>
        <div className="complete-intro">
          <div className="complete-characters">
            <img src={fini} alt="" />
          </div>
          <h1 id="complete-title">{text.title}</h1>
          <p>{text.description}</p>
        </div>
        <section className="profile-summary" aria-labelledby="summary-title">
          <div className="summary-heading">
            <h2 id="summary-title">{text.profile}</h2>
            <button type="button" onClick={onEdit}>
              {text.edit}
            </button>
          </div>
          <dl>
            {text.labels.map((label, index) => (
              <div className="summary-row" key={label}>
                <dt>{label}</dt>
                <dd>{values[index]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="profile-note">{text.note}</p>
        <button className="profile-finish" type="button" onClick={onFinish}>
          {text.finish}
        </button>
      </section>
    </main>
  );
}
