import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Check, Home, RefreshCw, Target, X } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useStore } from "@/store/useStore";
import { QUESTIONS } from "@/lib/questions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { pct } from "@/lib/utils";
import type { AnswerRecord } from "@/lib/types";

function gradeFor(p: number) {
  if (p >= 90) return { label: "Excellent", tone: "success" as const };
  if (p >= 75) return { label: "Good", tone: "primary" as const };
  if (p >= 60) return { label: "Pass", tone: "warning" as const };
  return { label: "Needs work", tone: "danger" as const };
}

export function Results() {
  const session = useStore((s) => s.session);
  const navigate = useStore((s) => s.navigate);
  const retakeSame = useStore((s) => s.retakeSame);
  const retakeMistakes = useStore((s) => s.retakeMistakes);

  const stats = useMemo(() => {
    if (!session) return null;
    const answered = session.answers.filter(
      (a): a is AnswerRecord => a !== null,
    );
    const total = session.order.length;
    const correct = answered.filter((a) => a.isCorrect).length;
    const percentage = pct(correct, total);

    // Per-block breakdown
    const byBlock = new Map<string, { correct: number; total: number }>();
    for (let i = 0; i < session.order.length; i++) {
      const q = QUESTIONS.find((x) => x.id === session.order[i]);
      if (!q) continue;
      const entry = byBlock.get(q.block) ?? { correct: 0, total: 0 };
      entry.total += 1;
      const a = session.answers[i];
      if (a?.isCorrect) entry.correct += 1;
      byBlock.set(q.block, entry);
    }
    const blockData = [...byBlock.entries()].map(([block, v]) => ({
      block,
      shortBlock:
        block.length > 14 ? block.slice(0, 12).trim() + "…" : block,
      ...v,
      pct: pct(v.correct, v.total),
    }));

    const mistakes: { q: (typeof QUESTIONS)[number]; a: AnswerRecord }[] = [];
    for (let i = 0; i < session.order.length; i++) {
      const a = session.answers[i];
      const q = QUESTIONS.find((x) => x.id === session.order[i]);
      if (a && q && !a.isCorrect) mistakes.push({ q, a });
    }

    return { total, correct, percentage, blockData, mistakes };
  }, [session]);

  // Confetti on high scores. Fire once.
  useEffect(() => {
    if (!stats) return;
    if (stats.percentage < 90) return;
    const end = Date.now() + 800;
    const defaults = {
      startVelocity: 28,
      spread: 70,
      ticks: 90,
      zIndex: 100,
      colors: ["#8b5cf6", "#22c55e", "#06b6d4", "#fbbf24"],
    };
    const burst = () => {
      confetti({
        ...defaults,
        particleCount: 32,
        origin: { x: Math.random() * 0.4 + 0.1, y: 0.2 },
      });
      confetti({
        ...defaults,
        particleCount: 32,
        origin: { x: Math.random() * 0.4 + 0.5, y: 0.2 },
      });
      if (Date.now() < end) requestAnimationFrame(burst);
    };
    burst();
  }, [stats]);

  if (!session || !stats) {
    return (
      <div className="grid place-items-center py-20 text-center text-muted-foreground">
        No completed session to show.
      </div>
    );
  }

  const grade = gradeFor(stats.percentage);

  return (
    <div className="space-y-8">
      {/* Hero score */}
      <Card className="overflow-hidden">
        <div
          className={`relative px-6 py-8 sm:px-10 sm:py-12 ${
            grade.tone === "success"
              ? "bg-gradient-to-br from-success/20 via-success/10 to-transparent"
              : grade.tone === "primary"
                ? "bg-gradient-to-br from-primary/20 via-primary/10 to-transparent"
                : grade.tone === "warning"
                  ? "bg-gradient-to-br from-warning/20 via-warning/10 to-transparent"
                  : "bg-gradient-to-br from-danger/20 via-danger/10 to-transparent"
          }`}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <Badge
              variant={
                grade.tone === "success"
                  ? "success"
                  : grade.tone === "danger"
                    ? "danger"
                    : grade.tone === "primary"
                      ? "default"
                      : "muted"
              }
            >
              {grade.label}
            </Badge>
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              className={`text-6xl font-black tracking-tight tabular-nums sm:text-7xl ${
                grade.tone === "success"
                  ? "text-success"
                  : grade.tone === "danger"
                    ? "text-danger"
                    : "text-primary"
              }`}
            >
              {stats.percentage}%
            </motion.div>
            <div className="text-sm font-medium text-muted-foreground tabular-nums">
              {stats.correct} of {stats.total} correct
            </div>
          </div>
        </div>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <Button onClick={() => retakeSame()} variant="default">
              <RefreshCw className="h-4 w-4" />
              Retake same set
            </Button>
            <Button
              onClick={() => retakeMistakes()}
              variant="outline"
              disabled={stats.mistakes.length === 0}
            >
              <Target className="h-4 w-4" />
              Retake mistakes ({stats.mistakes.length})
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate({ name: "home" })}
            >
              <Home className="h-4 w-4" />
              Home
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Per-block breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Per-block accuracy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats.blockData}
                layout="vertical"
                margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
              >
                <CartesianGrid
                  horizontal={false}
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  dataKey="shortBlock"
                  type="category"
                  width={110}
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted))", opacity: 0.5 }}
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 12,
                    color: "hsl(var(--popover-foreground))",
                    fontSize: 12,
                    padding: "8px 12px",
                  }}
                  labelFormatter={(_label, payload) =>
                    (payload?.[0]?.payload as { block?: string } | undefined)
                      ?.block ?? ""
                  }
                  formatter={(_v, _name, info) => {
                    const row = info.payload as {
                      correct: number;
                      total: number;
                      pct: number;
                    };
                    return [
                      `${row.correct}/${row.total} (${row.pct}%)`,
                      "Accuracy",
                    ];
                  }}
                />
                <Bar dataKey="pct" radius={[4, 4, 4, 4]}>
                  {stats.blockData.map((d) => (
                    <Cell
                      key={d.block}
                      fill={
                        d.pct >= 75
                          ? "hsl(var(--success))"
                          : d.pct >= 50
                            ? "hsl(var(--primary))"
                            : "hsl(var(--danger))"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Mistake review */}
      {stats.mistakes.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Mistakes to review ({stats.mistakes.length})
          </h2>
          <div className="space-y-3">
            {stats.mistakes.map(({ q, a }) => (
              <Card key={q.id}>
                <CardContent className="space-y-3 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-bold leading-snug sm:text-base">
                      {q.question}
                    </div>
                    <Badge variant="muted">{q.block}</Badge>
                  </div>
                  <div className="grid gap-2 text-sm">
                    <div className="flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/10 px-3 py-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" strokeWidth={3} />
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-danger">
                          You answered
                        </div>
                        <div className="text-foreground">{a.selected}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 rounded-xl border border-success/40 bg-success/10 px-3 py-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={3} />
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-success">
                          Correct answer
                        </div>
                        <div className="text-foreground">{a.correct}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
