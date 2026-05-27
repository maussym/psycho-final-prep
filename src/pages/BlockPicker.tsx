import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, Play } from "lucide-react";
import { BLOCKS, type Block } from "@/lib/types";
import { QUESTIONS_BY_BLOCK } from "@/lib/questions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useStore } from "@/store/useStore";
import { Badge } from "@/components/ui/badge";

export function BlockPicker() {
  const navigate = useStore((s) => s.navigate);
  const startQuiz = useStore((s) => s.startQuiz);
  const [selected, setSelected] = useState<Set<Block>>(new Set());

  const total = useMemo(() => {
    let sum = 0;
    for (const b of selected) sum += (QUESTIONS_BY_BLOCK[b] ?? []).length;
    return sum;
  }, [selected]);

  function toggle(b: Block) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(b)) next.delete(b);
      else next.add(b);
      return next;
    });
  }

  function selectAll() {
    setSelected(new Set(BLOCKS));
  }
  function clearAll() {
    setSelected(new Set());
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
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Clear
          </Button>
          <Button variant="ghost" size="sm" onClick={selectAll}>
            Select all
          </Button>
        </div>
      </div>

      <div className="space-y-1.5">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Test by block
        </h1>
        <p className="text-sm text-muted-foreground">
          Pick the blocks you want to practice. The session will draw from the
          questions in each.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {BLOCKS.map((b, i) => {
          const checked = selected.has(b);
          const count = (QUESTIONS_BY_BLOCK[b] ?? []).length;
          return (
            <motion.label
              key={b}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02, duration: 0.18 }}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 transition-colors ${
                checked
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:bg-secondary"
              }`}
            >
              <span className="flex items-center gap-3">
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggle(b)}
                  aria-label={b}
                />
                <span className="font-semibold">{b}</span>
              </span>
              <Badge variant="muted">{count}</Badge>
            </motion.label>
          );
        })}
      </div>

      <Card className="sticky bottom-4 z-20 border-2">
        <CardContent className="flex items-center justify-between gap-3 p-4">
          <div className="text-sm">
            <span className="font-bold">{selected.size}</span>{" "}
            <span className="text-muted-foreground">blocks · </span>
            <span className="font-bold">{total}</span>{" "}
            <span className="text-muted-foreground">questions</span>
          </div>
          <Button
            disabled={selected.size === 0}
            onClick={() => startQuiz({ kind: "blocks", blocks: [...selected] })}
          >
            <Play className="h-4 w-4" />
            Start
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
