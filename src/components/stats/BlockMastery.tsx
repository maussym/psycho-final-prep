import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BLOCKS } from "@/lib/types";
import { QUESTIONS_BY_BLOCK } from "@/lib/questions";
import { useStore } from "@/store/useStore";

const SHORT_LABELS: Record<string, string> = {
  "History & Fundamentals": "History",
  "Approaches & Perspectives": "Approaches",
  "Freud & Psychoanalysis": "Freud",
  "Personality Theories": "Personality",
  Motivation: "Motivation",
  "Emotions & EI": "Emotions",
  "Self-Regulation": "Self-reg",
  Conflict: "Conflict",
  "Drama Triangle & Transactional Analysis": "Drama/TA",
  Communication: "Comms",
};

export function BlockMastery() {
  const stats = useStore((s) => s.stats);

  const data = useMemo(() => {
    return BLOCKS.map((block) => {
      const qs = QUESTIONS_BY_BLOCK[block] ?? [];
      let seen = 0;
      let correct = 0;
      for (const q of qs) {
        const s = stats[q.id];
        if (s?.timesSeen) {
          seen += 1;
          if (s.timesCorrect / s.timesSeen >= 0.6) correct += 1;
        }
      }
      const mastery = qs.length ? Math.round((correct / qs.length) * 100) : 0;
      return {
        block,
        short: SHORT_LABELS[block] ?? block,
        mastery,
        seen,
        total: qs.length,
      };
    });
  }, [stats]);

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            vertical={false}
          />
          <XAxis
            dataKey="short"
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval={0}
            angle={-22}
            dy={12}
            height={50}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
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
              (payload?.[0]?.payload as { block?: string } | undefined)?.block ?? ""
            }
            formatter={(value, _name, info) => {
              const row = info.payload as { seen: number; total: number };
              return [
                `${value}% mastered`,
                `${row.seen}/${row.total} questions practiced`,
              ];
            }}
          />
          <Bar dataKey="mastery" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
