import { motion } from "motion/react";

interface HeroSectionProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroSection({ children, className = "" }: HeroSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`flex items-center justify-center flex-1 max-w-[220px] max-h-[250px] xs:max-w-full xs:max-h-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
