import { ChevronLeft } from "lucide-react";
import { ProgressBar } from "./progress-bar";

interface PageHeaderProps {
  onBack: () => void;
  progress?: number;
  className?: string;
}

export function PageHeader({ onBack, progress, className = "" }: PageHeaderProps) {
  return (
    <div className={`px-3 pt-3 xs:px-4 xs:pt-4 sm:px-6 sm:pt-6 ${className}`}>
      <button
        onClick={onBack}
        className="p-1 xs:p-1.5 sm:p-2 -ml-1 xs:-ml-1.5 sm:-ml-2 rounded-full hover:bg-background-secondary transition-colors"
        aria-label="Go back"
      >
        <ChevronLeft className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-foreground" />
      </button>
      {progress !== undefined && <ProgressBar progress={progress} className="mt-2" />}
    </div>
  );
}
