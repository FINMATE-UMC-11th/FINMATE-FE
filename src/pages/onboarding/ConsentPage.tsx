import { emailFlowCopy } from "../../data/onboarding";
import type { Language } from "../../types/onboarding";

type ConsentPageProps = {
  language: Language;
  agreements: { terms: boolean; privacy: boolean; age: boolean };
  onChange: (value: { terms: boolean; privacy: boolean; age: boolean }) => void;
  onContinue: () => void;
};

export default function ConsentPage({
  language,
  agreements,
  onChange,
  onContinue,
}: ConsentPageProps) {
  const text = emailFlowCopy[language];
  const allChecked = agreements.terms && agreements.privacy && agreements.age;
  return (
    <main className="auth-page" lang={language}>
      <section className="auth-card auth-consent-card">
        <h1>{text.consentTitle}</h1>
        <p className="auth-description">{text.consentDesc}</p>
        <div className="auth-consents">
          <label className="auth-agree-all">
            <input
              type="checkbox"
              checked={allChecked}
              onChange={(event) =>
                onChange({
                  terms: event.target.checked,
                  privacy: event.target.checked,
                  age: event.target.checked,
                })
              }
            />
            {text.all}
          </label>
          <label>
            <input
              type="checkbox"
              checked={agreements.terms}
              onChange={(event) =>
                onChange({ ...agreements, terms: event.target.checked })
              }
            />
            {text.terms}
          </label>
          <label>
            <input
              type="checkbox"
              checked={agreements.privacy}
              onChange={(event) =>
                onChange({ ...agreements, privacy: event.target.checked })
              }
            />
            {text.privacy}
          </label>
          <label>
            <input
              type="checkbox"
              checked={agreements.age}
              onChange={(event) =>
                onChange({ ...agreements, age: event.target.checked })
              }
            />
            {text.age}
          </label>
        </div>
        <p className="auth-consent-hint">{text.consentHint}</p>
        <button
          className="auth-primary"
          type="button"
          disabled={!allChecked}
          onClick={onContinue}
        >
          {text.continue}
        </button>
      </section>
    </main>
  );
}
