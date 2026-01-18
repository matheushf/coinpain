import {
  HandshakeShield,
  HandshakeClipboard,
} from "@/components/illustrations";

export interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  illustration: React.ComponentType<{ className?: string }>;
}

export const onboardingSteps: OnboardingStep[] = [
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
