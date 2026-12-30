import logo from "../../assets/onboarding/logo.png";
import walletIcon from "../../assets/onboarding/wallet.svg";
import type { Language } from "../../types/onboarding";
import { copy, features } from "../../data/onboarding";

type StartPageProps = {
  language: Language;
  setLanguage: (language: Language) => void;
  onStart: () => void;
  onGuest?: () => void;
};

export default function StartPage({ language, setLanguage, onStart, onGuest }: StartPageProps) {
  const text = copy[language];
  return (
    <main className="start-page" lang={language}>
      <section className="start-card" aria-labelledby="start-title">
        <header className="start-header">
          <img className="logo" src={logo} alt="FINMATE" />

          <label className="language-picker">
            <span className="sr-only">언어 선택</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
            >
              <option value="ko">한국어</option>
              <option value="en">English</option>
              <option value="zh">简体中文</option>
            </select>
          </label>
        </header>

        <div className="start-content">
          <div className="intro">
            <div className="intro-icon" aria-hidden="true">
              <img src={walletIcon} alt="" />
            </div>

            <h1 id="start-title">{text.title}</h1>

            <p>{text.description}</p>
          </div>

          <ul className="feature-grid">
            {features.map((feature, index) => (
              <li className="feature-item" key={feature.label}>
                <span className="feature-icon">
                  <img src={feature.icon} alt="" />
                </span>
                <span>{text.features[index]}</span>
              </li>
            ))}
          </ul>

          <div className="start-actions">
            <button
              className="start-button"
              type="button"
              onClick={onStart}
            >
              {text.start} <span aria-hidden="true">→</span>
            </button>

            <p className="guest-description">{text.guestHint}</p>

            <button className="guest-button" type="button" onClick={onGuest}>
              {text.guest}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
