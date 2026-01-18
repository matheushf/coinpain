import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui";
import { onboardingSteps } from "./constants";
import { AnimatedIllustration, OnboardingStepContent } from "./components";

export function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const navigate = useNavigate();

  const currentStepData = onboardingSteps[currentStep];
  const isLastStep = currentStep === onboardingSteps.length - 1;

  const handleNext = useCallback(() => {
    if (isLastStep) {
      navigate("/signup");
      return;
    }

    setSlideDirection(1);
    setCurrentStep((prev) => prev + 1);
  }, [isLastStep, navigate]);

  const handleStepClick = useCallback(
    (step: number) => {
      if (step === currentStep) return;

      setSlideDirection(step > currentStep ? 1 : -1);
      setCurrentStep(step);
    },
    [currentStep]
  );

  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 flex flex-col items-center justify-around px-3 py-4 xs:px-4 xs:py-6 sm:px-6 sm:py-8">
        <div />

        <AnimatedIllustration
          illustration={currentStepData.illustration}
          currentStep={currentStep}
          slideDirection={slideDirection}
        />

        <OnboardingStepContent
          currentStep={currentStep}
          totalSteps={onboardingSteps.length}
          title={currentStepData.title}
          onStepClick={handleStepClick}
        />

        <div className="w-full flex justify-center">
          <Button
            fullWidth
            size="lg"
            onClick={handleNext}
            className="font-semibold lg:max-w-[200px]"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
