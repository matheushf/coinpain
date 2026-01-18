import { motion } from "motion/react";
import { Text } from "@/components/ui";

interface IntroBlockProps {
  title: React.ReactNode;
  description: string;
}

export function IntroBlock({ title, description }: IntroBlockProps) {
  return (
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
        {title}
      </Text>

      <Text
        variant="body"
        color="secondary"
        align="center"
        className="mb-4 xs:mb-6 sm:mb-8 px-1 xs:px-2"
      >
        {description}
      </Text>
    </motion.div>
  );
}
