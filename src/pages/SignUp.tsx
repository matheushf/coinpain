import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { motion } from "motion/react";
import { Button, ProgressBar, TextLink, LoadingScreen, Text } from "@/components/ui";
import { SignupHero } from "@/components/illustrations";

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
    return (
      <LoadingScreen message="Setting up your account..." />
    );
  }

  return (
    <div className="flex flex-col flex-1">
      {/* Header with back button and progress */}
      <div className="px-3 pt-3 xs:px-4 xs:pt-4 sm:px-6 sm:pt-6">
        <button
          onClick={handleBack}
          className="p-1 xs:p-1.5 sm:p-2 -ml-1 xs:-ml-1.5 sm:-ml-2 rounded-full hover:bg-(--color-background-secondary) transition-colors"
          aria-label="Go back"
        >
          <ChevronLeft className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-(--color-text-primary)" />
        </button>
        <ProgressBar progress={33} className="mt-2" />
      </div>

      <div className="flex flex-col items-center justify-between flex-1">
        {/* Hero Section with lavender background */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex items-center justify-center flex-1 max-w-[220px] max-h-[250px] xs:max-w-full xs:max-h-full"
        >
          <SignupHero className="w-full h-auto" />
        </motion.div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col px-4 pt-3 pb-4 xs:px-6 xs:pt-4 xs:pb-6 sm:px-8 sm:pt-6 sm:pb-10 bg-(--color-background) justify-around">

          <div className="flex flex-col gap-2">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <Text
                variant="title"
                align="center"
                className="mb-3 xs:mb-3 sm:mb-4"
              >
                Create your
                <br />
                Coinpay account
              </Text>

              <Text
                variant="body"
                color="secondary"
                align="center"
                className="mb-4 xs:mb-6 sm:mb-8 px-1 xs:px-2"
              >
                Coinpay is a powerful tool that allows you to easily send,
                receive, and track all your transactions.
              </Text>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
              className="gap-3 xs:gap-3 sm:gap-4 flex flex-col m-1 xs:m-2"
            >
              <Button
                fullWidth
                size="lg"
                onClick={handleSignUp}
                className="font-semibold"
              >
                Sign up
              </Button>

              <Button
                fullWidth
                size="lg"
                variant="secondary"
                onClick={handleLogin}
                className="font-semibold"
              >
                Log in
              </Button>
            </motion.div>
          </div>

          {/* Legal Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <Text
              variant="legal"
              color="muted"
              align="center"
              className="px-2 xs:px-4"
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
          </motion.div>
        </div>
      </div>
    </div>
  );
}
