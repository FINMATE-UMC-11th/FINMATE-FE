import type { Language } from "../../types/onboarding";
import { useState } from "react";
import "./onboarding.css";
import StartPage from "./StartPage";
import SignupPage from "./SignupPage";
import ProfileStep from "./ProfilePage";


type OnboardingPageProps = { onGuest?: () => void };

export default function OnboardingPage({ onGuest }: OnboardingPageProps) {
  const [language, setLanguage] = useState<Language>("ko");
  const [screen, setScreen] = useState<"intro" | "signup" | "profile">("intro");
  const [method, setMethod] = useState<"email" | "google" | null>(null);
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
  });

  if (screen === "profile") {
    return <ProfileStep language={language} />;
  }

  if (screen === "signup") {
    return <SignupPage language={language} method={method} setMethod={setMethod} agreements={agreements} setAgreements={setAgreements} onContinue={() => setScreen("profile")} onGuest={onGuest} />;
  }

  return <StartPage language={language} setLanguage={setLanguage} onStart={() => setScreen("signup")} onGuest={onGuest} />;
}
