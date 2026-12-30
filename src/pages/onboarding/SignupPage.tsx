import logo from "../../assets/onboarding/logo.png";
import emailIcon from "../../assets/onboarding/email.svg";
import type { Language } from "../../types/onboarding";
import { copy } from "../../data/onboarding";

type SignupPageProps = {
  language: Language;
  method: "email" | "google" | null;
  setMethod: (method: "email" | "google") => void;
  agreements: { terms: boolean; privacy: boolean };
  setAgreements: (value: { terms: boolean; privacy: boolean }) => void;
  onContinue: () => void;
  onGuest?: () => void;
};

export default function SignupPage({
  language,
  method,
  setMethod,
  agreements,
  setAgreements,
  onContinue,
  onGuest,
}: SignupPageProps) {
  const text = copy[language];
  const canContinue = Boolean(method && agreements.terms && agreements.privacy);
  return (
    <main className="signup-page" lang={language}>
      <section className="signup-card" aria-labelledby="signup-title">
        <img className="signup-logo" src={logo} alt="FINMATE" />
        <h1 id="signup-title">{text.signup.title}</h1>
        <p className="signup-description">{text.signup.description}</p>
        <div className="signup-methods" aria-label={text.signup.methodLabel}>
          <button
            className={
              method === "email" ? "method-button selected" : "method-button"
            }
            type="button"
            aria-pressed={method === "email"}
            onClick={() => setMethod("email")}
          >
            <img src={emailIcon} alt="" />
            {text.signup.email}
          </button>
          <button
            className={
              method === "google" ? "method-button selected" : "method-button"
            }
            type="button"
            aria-pressed={method === "google"}
            onClick={() => setMethod("google")}
          >
            <span className="google-mark" aria-hidden="true">
              G
            </span>
            {text.signup.google}
          </button>
        </div>
        <div className="agreements">
          <h2>{text.signup.required}</h2>
          <label>
            <input
              type="checkbox"
              checked={agreements.terms}
              onChange={(event) =>
                setAgreements({ ...agreements, terms: event.target.checked })
              }
            />
            {text.signup.terms}
          </label>
          <label>
            <input
              type="checkbox"
              checked={agreements.privacy}
              onChange={(event) =>
                setAgreements({
                  ...agreements,
                  privacy: event.target.checked,
                })
              }
            />
            {text.signup.privacy}
          </label>
        </div>
        <button
          className="signup-continue"
          type="button"
          disabled={!canContinue}
          onClick={onContinue}
        >
          {text.signup.continue}
        </button>
        <button className="signup-guest" type="button" onClick={onGuest}>
          {text.guest}
        </button>
      </section>
    </main>
  );
}
