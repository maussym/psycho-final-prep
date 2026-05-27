import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, FastForward, X } from "lucide-react";
import { useStore } from "@/store/useStore";
import { QUESTIONS } from "@/lib/questions";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { Button } from "@/components/ui/button";
import { pct } from "@/lib/utils";

export function Quiz() {
  const session = useStore((s) => s.session);
  const navigate = useStore((s) => s.navigate);
  const answerCurrent = useStore((s) => s.answerCurrent);
  const resetSession = useStore((s) => s.resetSession);

  const [index, setIndex] = useState(0);
  /** Currently highlighted option for instant-feedback mode. */
  const [pending, setPending] = useState<string | null>(null);

  // Reset local pending state on question change.
  useEffect(() => {
    setPending(null);
  }, [index]);

  // If there's no session (e.g. page reload), bounce home.
  useEffect(() => {
    if (!session) navigate({ name: "home" });
  }, [session, navigate]);

  const question = useMemo(() => {
    if (!session) return null;
    const id = session.order[index];
    return QUESTIONS.find((q) => q.id === id) ?? null;
  }, [session, index]);

  const submittedAnswer = session?.answers[index] ?? null;
  const revealed =
    !!session && !session.examMode && submittedAnswer !== null;

  const handleSelect = useCallback(
    (opt: string) => {
      if (!session) return;
      if (session.examMode) {
        // In exam mode, store immediately and advance on Continue.
        setPending(opt);
        answerCurrent(index, opt);
      } else {
        if (submittedAnswer !== null) return;
        setPending(opt);
        answerCurrent(index, opt);
      }
    },
    [session, answerCurrent, index, submittedAnswer],
  );

  const goNext = useCallback(() => {
    if (!session) return;
    if (index < session.order.length - 1) {
      setIndex((i) => i + 1);
    } else {
      navigate({ name: "results" });
    }
  }, [session, index, navigate]);

  const goBack = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const skip = useCallback(() => {
    goNext();
  }, [goNext]);

  // Keyboard shortcuts: 1–4 select, Enter/Space continue.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!session || !question) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (e.key >= "1" && e.key <= "4") {
        e.preventDefault();
        const idx = parseInt(e.key, 10) - 1;
        const opts = document.querySelectorAll<HTMLButtonElement>(
          "[data-quiz-option]",
        );
        opts[idx]?.click();
      } else if (e.key === "Enter" || e.key === " ") {
        if ((revealed || session.examMode) && pending) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === "ArrowRight") {
        if (revealed) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goBack();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [session, question, revealed, pending, goNext, goBack]);

  if (!session || !question) return null;

  const totalAnswered = session.answers.filter((a) => a !== null).length;
  const positionLabel = `${index + 1} / ${session.order.length}`;

  return (
    <div className="relative flex min-h-[calc(100vh-9rem)] flex-col">
      <div className="mb-6 flex items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (window.confirm("End this session? Progress will be lost.")) {
                resetSession();
                navigate({ name: "home" });
              }
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground"
            aria-label="Quit quiz"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="text-sm font-bold tabular-nums">{positionLabel}</span>
          {session.examMode && (
            <span className="rounded-full bg-warning/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-warning">
              Exam mode
            </span>
          )}
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">
          {pct(totalAnswered, session.order.length)}%
        </span>
      </div>

      {/* Question swap container */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <div key={question.id}>
            <QuestionCard
              question={question}
              selected={submittedAnswer ? submittedAnswer.selected : pending}
              revealed={revealed}
              onSelect={handleSelect}
            />
          </div>
        </AnimatePresence>
      </div>

      {/* Bottom action bar — slides in once an answer is registered (or always in exam mode) */}
      <AnimatePresence>
        {(submittedAnswer || pending) && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            className="sticky bottom-0 mt-6 -mx-4 sm:mx-0"
          >
            <div
              className={`border-t-2 px-4 py-4 sm:rounded-2xl sm:border-2 sm:p-4 ${
                revealed
                  ? submittedAnswer?.isCorrect
                    ? "border-success/40 bg-success/10"
                    : "border-danger/40 bg-danger/10"
                  : "border-border bg-card"
              }`}
            >
              <div className="container flex items-center justify-between gap-3 px-0">
                <div className="flex-1">
                  {revealed ? (
                    submittedAnswer?.isCorrect ? (
                      <div className="text-sm font-extrabold uppercase tracking-wider text-success">
                        Correct
                      </div>
                    ) : (
                      <div className="space-y-0.5">
                        <div className="text-sm font-extrabold uppercase tracking-wider text-danger">
                          Not quite
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Correct: <span className="font-semibold text-foreground">{question.answer}</span>
                        </div>
                      </div>
                    )
                  ) : session.examMode ? (
                    <div className="text-xs text-muted-foreground">
                      Exam mode — answers are shown at the end.
                    </div>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={goBack}
                    disabled={index === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Back</span>
                  </Button>
                  <Button
                    variant={
                      revealed
                        ? submittedAnswer?.isCorrect
                          ? "success"
                          : "danger"
                        : "default"
                    }
                    onClick={goNext}
                    className="min-w-32"
                  >
                    {index === session.order.length - 1 ? "Finish" : "Continue"}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip button when nothing answered yet */}
      {!submittedAnswer && !pending && (
        <div className="mt-6 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={goBack} disabled={index === 0}>
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
          <Button variant="ghost" size="sm" onClick={skip}>
            Skip
            <FastForward className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
