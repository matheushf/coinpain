import { motion } from "motion/react";
import { Text } from "./text";
import { TextLink } from "./text-link";

interface LegalFooterProps {
  className?: string;
  animated?: boolean;
  animationDelay?: number;
}

export function LegalFooter({
  className = "",
  animated = false,
  animationDelay = 0,
}: LegalFooterProps) {
  const content = (
    <Text
      variant="legal"
      color="muted"
      align="center"
      className={`px-2 xs:px-4 ${className}`}
    >
      By continuing you accept our
      <br />
      <TextLink to="/terms" className="text-[10px] xs:text-xs sm:text-sm">
        Terms of Service
      </TextLink>{" "}
      and{" "}
      <TextLink to="/privacy" className="text-[10px] xs:text-xs sm:text-sm">
        Privacy Policy
      </TextLink>
    </Text>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: animationDelay }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
