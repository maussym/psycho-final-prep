import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Layers,
  Search,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/store/useStore";
import { QUESTIONS } from "@/lib/questions";
import { pct } from "@/lib/utils";
import { BlockMastery } from "@/components/stats/BlockMastery";

const QUICK_SIZES = [10, 20, 50] as const;

export function Home() {
  const navigate = useStore((s) => s.navigate);
  const startQuiz = useStore((s) => s.startQuiz);
  const stats = useStore((s) => s.stats);
  const wrongIds = useStore((s) => s.wrongIds);
  const bestScores = useStore((s) => s.bestScores);

  const [query, setQuery] = useState("");

  // Lifetime tallies derived from per-question stats.
  const totals = useMemo(() => {
    let seen = 0;
    let correct = 0;
    for (const s of Object.values(stats)) {
      seen += s.timesSeen;
      correct += s.timesCorrect;
    }
    return {
      seen,
      correct,
      accuracy: pct(correct, seen),
      uniquePracticed: Object.values(stats).filter((s) => s.timesSeen).length,
    };
  }, [stats]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return QUESTIONS.filter(
      (it) =>
        it.question.toLowerCase().includes(q) ||
        it.answer.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [query]);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-medium">Psychology — final exam prep</span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            What do you want to practice today?
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            189 exam questions across 10 blocks. Quick sessions, full mock tests,
            mistake review, or flashcards — all stored locally.
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <div className="rounded-2xl border border-border bg-card px-4 py-2.5">
            <div className="text-xs font-medium text-muted-foreground">
              Lifetime accuracy
            </div>
            <div className="text-xl font-extrabold text-primary">
              {totals.accuracy}%
            </div>
          </div>
        </div>
      </motion.section>

      {/* Search */}
      <Card>
        <CardContent className="p-3 sm:p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any question or answer keyword…"
              className="pl-11 text-base"
            />
          </div>
          {searchResults.length > 0 && (
            <ul className="mt-3 divide-y divide-border overflow-hidden rounded-xl border border-border">
              {searchResults.map((q) => (
                <li
                  key={q.id}
                  className="bg-card/50 p-3 text-sm transition-colors hover:bg-secondary"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="font-medium">{q.question}</div>
                      <div className="text-muted-foreground">{q.answer}</div>
                    </div>
                    <Badge variant="muted" className="shrink-0">
                      {q.block}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {query.trim() && searchResults.length === 0 && (
            <div className="mt-3 rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
              No matches. Try a different keyword.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mode picker */}
      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Choose a mode
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ModeCard
            icon={<BookOpen className="h-5 w-5" />}
            title="Full test"
            subtitle={`All ${QUESTIONS.length} questions · shuffled`}
            accent="from-primary/15 to-primary/5"
            onClick={() => startQuiz({ kind: "full" })}
            primary
          />
          <ModeCard
            icon={<Layers className="h-5 w-5" />}
            title="Test by block"
            subtitle="Pick one or more topics"
            accent="from-indigo-500/15 to-indigo-500/5"
            onClick={() => navigate({ name: "block-picker" })}
          />
          <ModeCard
            icon={<Timer className="h-5 w-5" />}
            title="Quick test"
            subtitle="10, 20, or 50 questions"
            accent="from-sky-500/15 to-sky-500/5"
          >
            <div className="mt-3 flex gap-2">
              {QUICK_SIZES.map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant="outline"
                  onClick={() => startQuiz({ kind: "quick", size: n })}
                  className="flex-1"
                >
                  {n}
                </Button>
              ))}
            </div>
          </ModeCard>
          <ModeCard
            icon={<Target className="h-5 w-5" />}
            title="Review mistakes"
            subtitle={
              wrongIds.length === 0
                ? "Nothing wrong yet — start a test"
                : `${wrongIds.length} questions to retry`
            }
            accent="from-rose-500/15 to-rose-500/5"
            disabled={wrongIds.length === 0}
            onClick={() => startQuiz({ kind: "mistakes" })}
          />
          <ModeCard
            icon={<Sparkles className="h-5 w-5" />}
            title="Flashcards"
            subtitle="Tap to flip · filter by block"
            accent="from-amber-500/15 to-amber-500/5"
            onClick={() => navigate({ name: "flashcards" })}
          />
          <ModeCard
            icon={<TrendingUp className="h-5 w-5" />}
            title="Stats & history"
            subtitle="Mastery by block"
            accent="from-emerald-500/15 to-emerald-500/5"
            onClick={() =>
              document
                .getElementById("stats-section")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          />
        </div>
      </section>

      {/* Stats */}
      <section id="stats-section" className="space-y-3">
        <div className="flex items-end justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Your stats
          </h2>
          {totals.seen > 0 && (
            <span className="text-xs text-muted-foreground">
              {totals.uniquePracticed} of {QUESTIONS.length} unique practiced
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile label="Answered" value={totals.seen.toString()} />
          <StatTile label="Correct" value={totals.correct.toString()} />
          <StatTile label="Accuracy" value={`${totals.accuracy}%`} />
          <StatTile
            label="Best scores"
            value={
              bestScores[0]
                ? `${pct(bestScores[0].correct, bestScores[0].total)}%`
                : "—"
            }
            sub={bestScores[0]?.modeLabel}
          />
        </div>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Mastery by block
            </CardTitle>
            <CardDescription>
              A block counts as mastered when ≥ 60% of its questions you've seen
              have been answered correctly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {totals.seen > 0 ? (
              <BlockMastery />
            ) : (
              <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
                Play a quick test to start filling this in.
              </div>
            )}
          </CardContent>
        </Card>

        {bestScores.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Best scores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {bestScores.map((b, i) => (
                  <li
                    key={`${b.modeLabel}-${i}`}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span className="font-medium">{b.modeLabel}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {b.correct}/{b.total} · {pct(b.correct, b.total)}%
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}

function StatTile({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <Card className="px-4 py-3">
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="text-2xl font-extrabold tracking-tight">{value}</div>
      {sub ? (
        <div className="truncate text-xs text-muted-foreground">{sub}</div>
      ) : null}
    </Card>
  );
}

function ModeCard({
  icon,
  title,
  subtitle,
  accent,
  onClick,
  disabled,
  primary,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accent: string;
  onClick?: () => void;
  disabled?: boolean;
  primary?: boolean;
  children?: React.ReactNode;
}) {
  const interactive = !disabled && (onClick || children);
  const Wrap: "button" | "div" = interactive && !children ? "button" : "div";
  return (
    <Wrap
      onClick={!children ? onClick : undefined}
      disabled={Wrap === "button" ? disabled : undefined}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-all ${
        interactive
          ? "hover:-translate-y-0.5 hover:shadow-pop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          : "opacity-60"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent}`}
        aria-hidden="true"
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div
            className={`grid h-10 w-10 place-items-center rounded-xl ${
              primary
                ? "bg-primary text-primary-foreground"
                : "bg-primary/15 text-primary"
            }`}
          >
            {icon}
          </div>
          {Wrap === "button" && !disabled && (
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
          )}
        </div>
        <div className="mt-4">
          <div className="text-base font-bold tracking-tight">{title}</div>
          <div className="text-sm text-muted-foreground">{subtitle}</div>
        </div>
        {children}
      </div>
    </Wrap>
  );
}
