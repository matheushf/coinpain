import { motion } from "motion/react";
import { Button } from "@/components/ui";

interface AuthActionsProps {
  onSignUp: () => void;
  onLogin: () => void;
}

export function AuthActions({ onSignUp, onLogin }: AuthActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
      className="gap-3 xs:gap-3 sm:gap-4 flex flex-col m-1 xs:m-2"
    >
      <Button
        fullWidth
        size="lg"
        onClick={onSignUp}
        className="font-semibold"
      >
        Sign up
      </Button>

      <Button
        fullWidth
        size="lg"
        variant="secondary"
        onClick={onLogin}
        className="font-semibold"
      >
        Log in
      </Button>
    </motion.div>
  );
}
