import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoadingScreen, PageHeader, LegalFooter } from "@/components/ui";
import { SignupHero } from "@/components/illustrations";
import { HeroSection, IntroBlock, AuthActions } from "./components";

export function SignUpPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    navigate("/onboarding");
  };

  const handleSignUp = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Would navigate to next step in real app
    }, 2000);
  };

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  if (isLoading) {
    return <LoadingScreen message="Setting up your account..." />;
  }

  return (
    <div className="flex flex-col flex-1">
      <PageHeader onBack={handleBack} progress={33} />

      <div className="flex flex-col items-center justify-between flex-1">
        <HeroSection>
          <SignupHero className="w-full h-auto" />
        </HeroSection>

        <div className="flex-1 flex flex-col px-4 pt-3 pb-4 xs:px-6 xs:pt-4 xs:pb-6 sm:px-8 sm:pt-6 sm:pb-10 bg-background justify-around">
          <div className="flex flex-col gap-2">
            <IntroBlock
              title={
                <>
                  Create your
                  <br />
                  Coinpay account
                </>
              }
              description="Coinpay is a powerful tool that allows you to easily send, receive, and track all your transactions."
            />

            <AuthActions onSignUp={handleSignUp} onLogin={handleLogin} />
          </div>

          <LegalFooter animated animationDelay={0.2} />
        </div>
      </div>
    </div>
  );
}
