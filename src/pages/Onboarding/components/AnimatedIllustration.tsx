import { motion, AnimatePresence } from "motion/react";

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

interface AnimatedIllustrationProps {
  illustration: React.ComponentType<{ className?: string }>;
  currentStep: number;
  slideDirection: 1 | -1;
}

export function AnimatedIllustration({
  illustration: Illustration,
  currentStep,
  slideDirection,
}: AnimatedIllustrationProps) {
  return (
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
  );
}
