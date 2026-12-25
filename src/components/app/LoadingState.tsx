import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Spinner that screen readers can hear. VoiceOver reads the label once
 * (role="status" is a polite live region) instead of skipping a silent icon.
 */
export default function LoadingState({
  label = "Loading",
  className,
  size = "md",
}: {
  label?: string;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div role="status" className={cn("flex items-center justify-center", className)}>
      <Loader2
        aria-hidden="true"
        className={cn("animate-spin text-primary motion-reduce:animate-none", size === "lg" ? "h-8 w-8" : "h-6 w-6")}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
