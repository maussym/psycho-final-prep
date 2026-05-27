import { motion } from "framer-motion";
import { Brain, Flame, Settings as SettingsIcon } from "lucide-react";
import { useStore } from "@/store/useStore";
import { ThemeToggle } from "./ThemeToggle";
import { QUESTIONS } from "@/lib/questions";
import { Badge } from "./ui/badge";

/**
 * Persistent header. During an active quiz it renders a thin progress bar
 * underneath the bar tracking question position.
 */
export function TopBar() {
  const navigate = useStore((s) => s.navigate);
  const route = useStore((s) => s.route);
  const session = useStore((s) => s.session);
  const stats = useStore((s) => s.stats);

  const totalCorrect = Object.values(stats).reduce(
    (s, v) => s + v.timesCorrect,
    0,
  );

  const inQuiz = route.name === "quiz" && session;
  const answeredCount = inQuiz
    ? session.answers.filter((a) => a !== null).length
    : 0;
  const progress = inQuiz
    ? Math.round((answeredCount / session.order.length) * 100)
    : 0;

  const currentBlock =
    inQuiz && session
      ? QUESTIONS.find((q) => q.id === session.order[answeredCount])?.block ??
        QUESTIONS.find((q) => q.id === session.order[session.order.length - 1])
          ?.block
      : null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate({ name: "home" })}
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="Go home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft transition-transform group-hover:-rotate-3 group-hover:scale-[1.04]">
            <Brain className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="hidden text-base font-extrabold tracking-tight sm:inline">
            Psych Trainer
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {inQuiz && currentBlock ? (
            <Badge variant="default" className="hidden sm:inline-flex">
              {currentBlock}
            </Badge>
          ) : (
            <div className="hidden items-center gap-1.5 rounded-full bg-warning/15 px-3 py-1 text-xs font-bold text-warning sm:inline-flex">
              <Flame className="h-3.5 w-3.5" strokeWidth={2.6} />
              {totalCorrect}
            </div>
          )}

          <ThemeToggle />
          <button
            type="button"
            onClick={() => navigate({ name: "settings" })}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground/80 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Settings"
          >
            <SettingsIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
      {inQuiz ? (
        <div className="relative h-1 w-full overflow-hidden bg-muted">
          <motion.div
            className="absolute left-0 top-0 h-full bg-primary"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
          />
        </div>
      ) : null}
    </header>
  );
}
