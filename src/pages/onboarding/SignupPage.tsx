import type { Language } from "../../types/onboarding";
import { copy } from "../../data/onboarding";

type SignupPageProps = {
  language: Language;
  method: "email" | "google" | null;
  setMethod: (method: "email" | "google") => void;
  onContinue: () => void;
  onGuest?: () => void;
};

export default function SignupPage({
  language,
  method,
  setMethod,
  onContinue,
  onGuest,
}: SignupPageProps) {
  const text = copy[language];
  const canContinue = Boolean(method);
  return (
    <main className="signup-page" lang={language}>
      <section className="signup-card" aria-labelledby="signup-title">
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
            {text.signup.google}
          </button>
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
