import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "selected" | "correct" | "wrong" | "missed";

export function OptionButton({
  label,
  index,
  status,
  disabled,
  onSelect,
}: {
  label: string;
  index: number;
  status: Status;
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      data-quiz-option
      whileTap={disabled ? undefined : { scale: 0.985 }}
      layout
      className={cn(
        "group relative flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-colors sm:text-base",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        status === "idle" &&
          "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
        status === "selected" && "border-primary bg-primary/10",
        status === "correct" &&
          "border-success bg-success/10 text-success-shadow",
        status === "wrong" && "border-danger bg-danger/10 text-danger-shadow",
        status === "missed" &&
          "border-success/60 bg-success/5 text-success-shadow",
        disabled && "cursor-not-allowed",
      )}
    >
      <span
        className={cn(
          "grid h-7 w-7 shrink-0 place-items-center rounded-lg border-2 text-xs font-extrabold transition-colors",
          status === "idle" &&
            "border-border bg-background text-muted-foreground group-hover:border-primary group-hover:text-primary",
          status === "selected" &&
            "border-primary bg-primary text-primary-foreground",
          status === "correct" &&
            "border-success bg-success text-success-foreground",
          status === "wrong" && "border-danger bg-danger text-danger-foreground",
          status === "missed" && "border-success/60 text-success",
        )}
        aria-hidden="true"
      >
        {index + 1}
      </span>

      <span className="flex-1 leading-snug">{label}</span>

      {status === "correct" || status === "missed" ? (
        <Check
          className={cn(
            "h-5 w-5 shrink-0",
            status === "correct" ? "text-success" : "text-success/80",
          )}
          strokeWidth={3}
        />
      ) : status === "wrong" ? (
        <X className="h-5 w-5 shrink-0 text-danger" strokeWidth={3} />
      ) : null}
    </motion.button>
  );
}
