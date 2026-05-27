import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { QUESTIONS } from "@/lib/questions";
import { BLOCKS, type Block, type PerQuestionStat } from "@/lib/types";
import { shuffle, weightedSample } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function weight(stat: PerQuestionStat | undefined) {
  if (!stat || stat.timesSeen === 0) return 1.6;
  const acc = stat.timesCorrect / stat.timesSeen;
  return 0.5 + (1 - acc) * 1.8;
}

export function Flashcards() {
  const navigate = useStore((s) => s.navigate);
  const stats = useStore((s) => s.stats);

  const [filter, setFilter] = useState<Set<Block>>(new Set());
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let pool = QUESTIONS;
    if (filter.size > 0) {
      const allow = new Set(filter);
      pool = pool.filter((q) => allow.has(q.block));
    }
    // weighted sample: weaker questions appear earlier and more often
    const ordered = weightedSample(pool, pool.length, (q) =>
      weight(stats[q.id]),
    );
    return shuffle(ordered).slice(0, Math.min(50, ordered.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, seed]);

  // Reset position when deck changes.
  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [deck]);

  const current = deck[index];

  const next = useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.min(i + 1, deck.length - 1));
  }, [deck.length]);

  const prev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  /**
   * Lightweight self-grading. We modify per-question stats so the weighting
   * picks up - but we don't mark them as "wrong" in wrongIds since the user
   * didn't actually answer a quiz item.
   */
  const setStats = useStore.setState;
  const grade = useCallback(
    (knew: boolean) => {
      if (!current) return;
      setStats((s) => {
        const prevStat = s.stats[current.id] ?? {
          timesSeen: 0,
          timesCorrect: 0,
          lastSeenAt: null,
        };
        return {
          ...s,
          stats: {
            ...s.stats,
            [current.id]: {
              timesSeen: prevStat.timesSeen + 1,
              timesCorrect: prevStat.timesCorrect + (knew ? 1 : 0),
              lastSeenAt: Date.now(),
            },
          },
        };
      });
      // Auto-advance after a beat
      setTimeout(next, 120);
    },
    [current, next, setStats],
  );

  function toggleFilter(b: Block) {
    setFilter((prev) => {
      const next = new Set(prev);
      if (next.has(b)) next.delete(b);
      else next.add(b);
      return next;
    });
  }

  // Keyboard: space/enter = flip, ←/→ = nav, j/k = grade
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "j" && flipped) {
        grade(false);
      } else if (e.key === "k" && flipped) {
        grade(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, flipped, grade]);

  if (!current) {
    return (
      <div className="grid place-items-center py-20 text-center text-muted-foreground">
        Nothing to study with the current filter.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate({ name: "home" })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSeed((s) => s + 1)}
        >
          <RotateCw className="h-4 w-4" />
          Reshuffle
        </Button>
      </div>

      <div className="space-y-1.5">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Flashcards
        </h1>
        <p className="text-sm text-muted-foreground">
          Tap the card to flip. Use thumbs up/down to weight the next session
          toward the topics you missed.
        </p>
      </div>

      {/* Block filter chips */}
      <div className="flex flex-wrap gap-2">
        {BLOCKS.map((b) => {
          const on = filter.has(b);
          return (
            <button
              type="button"
              key={b}
              onClick={() => toggleFilter(b)}
              className={cn(
                "rounded-full border-2 px-3 py-1 text-xs font-semibold transition-colors",
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {b}
            </button>
          );
        })}
      </div>

      {/* Card */}
      <div className="perspective">
        <motion.button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="relative block w-full"
          style={{ height: "clamp(260px, 50vh, 420px)" }}
          aria-label="Flip card"
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="preserve-3d absolute inset-0"
          >
            {/* Front */}
            <Card className="backface-hidden absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center sm:p-10">
              <Badge variant="muted">{current.block}</Badge>
              <h3 className="text-balance text-xl font-extrabold leading-snug sm:text-2xl">
                {current.question}
              </h3>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                Tap to reveal
              </span>
            </Card>
            {/* Back */}
            <Card
              className="backface-hidden absolute inset-0 flex flex-col items-center justify-center gap-4 border-primary/40 bg-primary/5 p-6 text-center sm:p-10"
              style={{ transform: "rotateY(180deg)" }}
            >
              <Badge>Answer</Badge>
              <p className="text-balance text-lg font-semibold leading-snug text-foreground sm:text-xl">
                {current.answer}
              </p>
            </Card>
          </motion.div>
        </motion.button>
      </div>

      {/* Bottom nav */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={prev} disabled={index === 0}>
          <ChevronLeft className="h-4 w-4" />
          Prev
        </Button>

        <div className="text-sm font-bold tabular-nums text-muted-foreground">
          {index + 1} / {deck.length}
        </div>

        <Button
          variant="ghost"
          onClick={next}
          disabled={index === deck.length - 1}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <AnimatePresence>
        {flipped && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="grid grid-cols-2 gap-3"
          >
            <Button variant="danger" onClick={() => grade(false)}>
              <ThumbsDown className="h-4 w-4" />
              Don't know
            </Button>
            <Button variant="success" onClick={() => grade(true)}>
              <ThumbsUp className="h-4 w-4" />
              Know it
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
