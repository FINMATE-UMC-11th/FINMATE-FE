import { useState, type ReactNode } from "react";

import type { Language } from "../../types/onboarding";
import logo from "../../assets/onboarding/ui/finmate-logo.png";
import "./onboarding.css";
import StartPage from "./StartPage";
import SignupPage from "./SignupPage";
import ProfilePage from "./ProfilePage";
import EmailAddressPage from "./EmailAddressPage";
import EmailCodePage from "./EmailCodePage";
import ConsentPage from "./ConsentPage";

type OnboardingPageProps = { onGuest?: () => void };

type OnboardingFrameProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  children: ReactNode;
};

function OnboardingFrame({
  language,
  onLanguageChange,
  children,
}: OnboardingFrameProps) {
  return (
    <div className="onboarding-layout">
      <header className="onboarding-site-header">
        <div className="onboarding-site-header-inner">
          <img src={logo} alt="FINMATE" />
          <label className="onboarding-language-picker">
            <span className="sr-only">언어 선택</span>
            <select
              value={language}
              onChange={(event) =>
                onLanguageChange(event.target.value as Language)
              }
            >
              <option value="ko">한국어</option>
              <option value="en">English</option>
              <option value="zh">简体中文</option>
            </select>
          </label>
        </div>
      </header>
      {children}
    </div>
  );
}

export default function OnboardingPage({ onGuest }: OnboardingPageProps) {
  const [language, setLanguage] = useState<Language>("ko");
  const [screen, setScreen] = useState<
    "intro" | "signup" | "email-address" | "email-code" | "consent" | "profile"
  >("intro");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<"email" | "google" | null>(null);
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    age: false,
  });

  let page: ReactNode;
  if (screen === "profile") {
    page = <ProfilePage language={language} />;
  } else if (screen === "email-address") {
    page = (
      <EmailAddressPage
        language={language}
        email={email}
        onEmailChange={setEmail}
        onSend={() => setScreen("email-code")}
        onBack={() => setScreen("signup")}
      />
    );
  } else if (screen === "email-code") {
    page = (
      <EmailCodePage
        language={language}
        email={email}
        onVerified={() => setScreen("consent")}
        onChangeEmail={() => setScreen("email-address")}
      />
    );
  } else if (screen === "consent") {
    page = (
      <ConsentPage
        language={language}
        agreements={agreements}
        onChange={setAgreements}
        onContinue={() => setScreen("profile")}
      />
    );
  } else if (screen === "signup") {
    page = (
      <SignupPage
        language={language}
        method={method}
        setMethod={setMethod}
        onContinue={() => {
          if (method === "email") setScreen("email-address");
        }}
        onGuest={onGuest}
      />
    );
  } else {
    page = (
      <StartPage
        language={language}
        onStart={() => setScreen("signup")}
        onGuest={onGuest}
      />
    );
  }

  return (
    <OnboardingFrame language={language} onLanguageChange={setLanguage}>
      {page}
    </OnboardingFrame>
  );
}
