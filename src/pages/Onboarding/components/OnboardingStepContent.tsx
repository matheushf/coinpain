import { motion, AnimatePresence } from "motion/react";
import { Stepper, Text } from "@/components/ui";

interface OnboardingStepContentProps {
  currentStep: number;
  totalSteps: number;
  title: string;
  onStepClick: (step: number) => void;
}

export function OnboardingStepContent({
  currentStep,
  totalSteps,
  title,
  onStepClick,
}: OnboardingStepContentProps) {
  return (
    <div className="flex flex-col items-center gap-2 xs:gap-3 sm:gap-4 w-full">
      <div className="flex flex-col items-center gap-5 xs:gap-3 sm:gap-4">
        <Stepper
          totalSteps={totalSteps}
          currentStep={currentStep}
          onStepClick={onStepClick}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Text variant="title" align="center" className="px-2">
              {title}
            </Text>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
