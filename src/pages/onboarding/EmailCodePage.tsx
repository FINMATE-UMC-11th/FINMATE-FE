import { useEffect, useRef, useState } from "react";
import { emailFlowCopy } from "../../data/onboarding";
import type { Language } from "../../types/onboarding";

type EmailCodePageProps = {
  language: Language;
  email: string;
  onVerified: () => void;
  onChangeEmail: () => void;
};

export default function EmailCodePage({
  language,
  email,
  onVerified,
  onChangeEmail,
}: EmailCodePageProps) {
  const text = emailFlowCopy[language];
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(299);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const timer = window.setInterval(
      () => setSeconds((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);
  function handleVerify() {
    if (seconds === 0) {
      setError(text.expired);
      return;
    }
    if (code !== "123456") {
      setError(text.invalidCode);
      return;
    }
    setError("");
    onVerified();
  }
  function handleResend() {
    setCode("");
    setSeconds(299);
    setError("");
    inputRef.current?.focus();
  }
  return (
    <main className="auth-page" lang={language}>
      <section className="auth-card auth-code-card">
        <h1>{text.sentTitle}</h1>
        <p className="auth-description">
          {email}
          {text.sentDesc}
        </p>
        <p className="auth-spam">{text.spam}</p>
        <label className="auth-code-label" htmlFor="verification-code">
          {text.code}
        </label>
        <div
          className="auth-code-input"
          onClick={() => inputRef.current?.focus()}
        >
          <input
            ref={inputRef}
            id="verification-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={6}
            value={code}
            onChange={(event) => {
              setCode(event.target.value.replace(/\D/g, "").slice(0, 6));
              setError("");
            }}
          />
          {Array.from({ length: 6 }, (_, index) => (
            <span
              className={
                index === code.length && code.length < 6 ? "active" : ""
              }
              key={index}
            >
              {code[index] ?? ""}
            </span>
          ))}
        </div>
        <p className="auth-timer">
          {text.remaining} {String(Math.floor(seconds / 60)).padStart(2, "0")}:
          {String(seconds % 60).padStart(2, "0")}
        </p>
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        {import.meta.env.DEV && <p className="auth-demo">{text.demo}</p>}
        <button
          className="auth-primary"
          type="button"
          disabled={code.length !== 6 || seconds === 0}
          onClick={handleVerify}
        >
          {text.verify}
        </button>
        <button className="auth-secondary" type="button" onClick={handleResend}>
          {text.resend}
        </button>
        <button
          className="auth-text-button"
          type="button"
          onClick={onChangeEmail}
        >
          {text.changeEmail}
        </button>
      </section>
    </main>
  );
}
