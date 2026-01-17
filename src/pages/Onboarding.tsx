import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Button, Stepper, Text } from "@/components/ui";
import {
  HandshakeShield,
  HandshakeClipboard,
} from "@/components/illustrations";

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  illustration: React.ComponentType<{ className?: string }>;
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: 0,
    title: "Trusted by millions of people, part of one part",
    description:
      "Join a global community that trusts Coinpay for secure and reliable transactions.",
    illustration: HandshakeShield,
  },
  {
    id: 1,
    title: "Spend money abroad, and track your expense",
    description:
      "Travel worry-free with real-time expense tracking and competitive exchange rates.",
    illustration: HandshakeClipboard,
  },
];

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

  const Illustration = currentStepData.illustration;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -30 : 30,
      opacity: 0,
    }),
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Main Content - Flex column with justify-between */}
      <div className="flex-1 flex flex-col items-center justify-around px-3 py-4 xs:px-4 xs:py-6 sm:px-6 sm:py-8">
        {/* Spacer to push icon to middle */}
        <div />

        {/* Icon - Middle */}
        <div className="max-w-[180px] xs:max-w-[270px] sm:max-w-[320px] lg:max-w-[360px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.div
              key={currentStep}
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Illustration className="w-full" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-2 xs:gap-3 sm:gap-4 w-full">
          {/* Dots + Title */}
          <div className="flex flex-col items-center gap-5 xs:gap-3 sm:gap-4">
            <Stepper
              totalSteps={onboardingSteps.length}
              currentStep={currentStep}
              onStepClick={handleStepClick}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Text
                  variant="title"
                  align="center"
                  className="px-2"
                >
                  {currentStepData.title}
                </Text>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Button */}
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
