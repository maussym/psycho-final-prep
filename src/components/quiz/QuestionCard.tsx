import { useMemo } from "react";
import { motion } from "framer-motion";
import type { Question } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { OptionButton } from "./OptionButton";
import { shuffle } from "@/lib/utils";
import { useStore } from "@/store/useStore";

type Props = {
  question: Question;
  selected: string | null;
  revealed: boolean;
  onSelect: (option: string) => void;
};

/**
 * The four options are shuffled once per question per render of this component.
 * We memo on `question.id` so the order is stable while the user is looking at it.
 */
export function QuestionCard({ question, selected, revealed, onSelect }: Props) {
  const shuffleOpts = useStore((s) => s.settings.shuffleOptions);
  const options = useMemo(() => {
    const all = [question.answer, ...question.distractors];
    return shuffleOpts ? shuffle(all) : all;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id, shuffleOpts]);

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-5"
    >
      <div className="flex items-center gap-2">
        <Badge>{question.block}</Badge>
      </div>
      <h2 className="text-balance text-xl font-extrabold leading-snug tracking-tight sm:text-2xl">
        {question.question}
      </h2>
      <div className="grid grid-cols-1 gap-2.5">
        {options.map((opt, i) => {
          let status: "idle" | "selected" | "correct" | "wrong" | "missed" =
            "idle";
          if (selected === opt && !revealed) status = "selected";
          if (revealed) {
            if (opt === question.answer)
              status = selected === opt ? "correct" : "missed";
            else if (opt === selected) status = "wrong";
          }
          return (
            <OptionButton
              key={opt}
              label={opt}
              index={i}
              status={status}
              disabled={revealed}
              onSelect={() => onSelect(opt)}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
