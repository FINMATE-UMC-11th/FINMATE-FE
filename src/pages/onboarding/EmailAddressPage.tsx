import { useState } from "react";
import { emailFlowCopy } from "../../data/onboarding";
import type { Language } from "../../types/onboarding";

type EmailAddressPageProps = {
  language: Language;
  email: string;
  onEmailChange: (value: string) => void;
  onSend: () => void;
  onBack: () => void;
};

export default function EmailAddressPage({
  language,
  email,
  onEmailChange,
  onSend,
  onBack,
}: EmailAddressPageProps) {
  const text = emailFlowCopy[language];
  const [attempted, setAttempted] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (valid) onSend();
  }
  return (
    <main className="auth-page" lang={language}>
      <section className="auth-card auth-address-card">
        <h1>{text.addressTitle}</h1>
        <p className="auth-description">{text.addressDesc}</p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="login-email">{text.email}</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="example@email.com"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            aria-invalid={attempted && !valid}
          />
          {attempted && !valid && (
            <p className="auth-error" role="alert">
              {text.invalidEmail}
            </p>
          )}
          <button className="auth-primary" type="submit">
            {text.send}
          </button>
        </form>
        <button className="auth-text-button" type="button" onClick={onBack}>
          {text.back}
        </button>
        <p className="auth-footnote">{text.passwordless}</p>
      </section>
    </main>
  );
}
