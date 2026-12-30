import type { Language, Visa } from "../../types/onboarding";
import { profilePageMessages, visas } from "../../data/onboarding";
import { useState } from "react";
import logo from "../../assets/onboarding/logo.png";
import searchIcon from "../../assets/onboarding/search.svg";
import "./onboarding.css";
import ProfileStepTwo from "../../components/onboarding/ProfileStepTwo";
import ProfileStepThree from "../../components/onboarding/ProfileStepThree";
import ProfileStepFour from "../../components/onboarding/ProfileStepFour";
import ExpiryDatePicker from "../../components/onboarding/ExpiryDatePicker";

type ProfilePageProps = { language?: Language; onNext?: () => void };

export default function ProfilePage({ language = "ko", onNext }: ProfilePageProps) {
  const [step, setStep] = useState(1);
  const [situation, setSituation] = useState("resident");
  const [visa, setVisa] = useState<Visa | null>(null);
  const [visaOpen, setVisaOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [expiry, setExpiry] = useState("");
  const [work, setWork] = useState<string | null>(null);
  const [identity, setIdentity] = useState<string | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const text = profilePageMessages[language];
  const situationValues = ["resident", "arriving", "unsure"];
  const filteredVisas = visas.filter((item) =>
    `${item.code} ${item.ko} ${item.en} ${item.zh}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  if (step === 2) {
    return (
      <ProfileStepTwo
        language={language}
        work={work}
        onWorkChange={setWork}
        identity={identity}
        onIdentityChange={setIdentity}
        onPrevious={() => setStep(1)}
        onNext={() => setStep(3)}
      />
    );
  }

  if (step === 3) {
    return (
      <ProfileStepThree
        language={language}
        goals={goals}
        onGoalsChange={setGoals}
        onPrevious={() => setStep(2)}
        onNext={() => setStep(4)}
      />
    );
  }

  if (step === 4) {
    return (
      <ProfileStepFour
        language={language}
        situation={situation}
        visa={visa}
        work={work}
        goals={goals}
        onEdit={() => setStep(1)}
        onFinish={onNext}
      />
    );
  }

  return (
    <main className="profile-page" lang={language}>
      <section className="profile-card" aria-labelledby="profile-title">
        <header className="profile-header">
          <img src={logo} alt="FINMATE" />
          <span>{text.section}</span>
        </header>
        <div className="profile-progress-label">
          <span>STEP 1 / 4</span>
          <span>25%</span>
        </div>
        <div
          className="profile-progress"
          role="progressbar"
          aria-valuenow={25}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span />
        </div>

        <h1 id="profile-title">{text.title}</h1>
        <p className="profile-description">{text.description}</p>

        <fieldset className="situation-options">
          <legend className="sr-only">{text.title}</legend>
          {situationValues.map((value, index) => (
            <label key={value}>
              <input
                type="radio"
                name="situation"
                value={value}
                checked={situation === value}
                onChange={() => setSituation(value)}
              />
              {text.situations[index]}
            </label>
          ))}
        </fieldset>

        <div className="profile-fields">
          <div className="visa-field">
            <label id="visa-label">{text.visa}</label>
            <button
              className="profile-input visa-trigger"
              type="button"
              aria-labelledby="visa-label"
              aria-expanded={visaOpen}
              onClick={() => setVisaOpen(!visaOpen)}
            >
              <span>
                {visa
                  ? `${visa.code === "other" ? "" : `${visa.code}  `}${visa[language]}`
                  : text.visaPlaceholder}
              </span>
              <span aria-hidden="true">⌄</span>
            </button>
            {visaOpen && (
              <div className="visa-menu">
                <div className="visa-search">
                  <img src={searchIcon} alt="" />
                  <input
                    autoFocus
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder={text.search}
                    aria-label={text.search}
                  />
                </div>
                <div className="visa-list">
                  {filteredVisas.map((item) => (
                    <button
                      className={
                        visa?.code === item.code
                          ? "visa-option active"
                          : "visa-option"
                      }
                      type="button"
                      key={item.code}
                      onClick={() => {
                        setVisa(item);
                        setVisaOpen(false);
                        setSearch("");
                      }}
                    >
                      {item.code === "other"
                        ? item[language]
                        : `${item.code}  ${item[language]}`}
                      {visa?.code === item.code && (
                        <span aria-hidden="true">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="expiry-field">
            <ExpiryDatePicker
              language={language}
              value={expiry}
              onChange={setExpiry}
              label={text.expiry}
              placeholder={text.expiryPlaceholder}
            />
            <p>{text.expiryHint}</p>
          </div>
        </div>

        <div className="profile-actions">
          <button type="button" onClick={() => setStep(2)}>
            {text.skip}
          </button>
          <button type="button" onClick={() => setStep(2)}>
            {text.next}
          </button>
        </div>
      </section>
    </main>
  );
}
