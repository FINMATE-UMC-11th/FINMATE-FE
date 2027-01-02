import logo from "../../assets/onboarding/ui/finmate-logo.png";
import type { Language } from "../../types/onboarding";
import { copy, features } from "../../data/onboarding";

type StartPageProps = {
  language: Language;
  onStart: () => void;
  onGuest?: () => void;
};

export default function StartPage({
  language,
  onStart,
  onGuest,
}: StartPageProps) {
  const text = copy[language];

  return (
    <main className="start-page" lang={language}>
      <section className="start-card" aria-labelledby="start-title">
        <div className="start-content">
          <div className="intro">
            <img className="intro-brand" src={logo} alt="FINMATE" />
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
            <button className="start-button" type="button" onClick={onStart}>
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
