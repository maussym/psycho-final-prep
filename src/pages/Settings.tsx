import { useState } from "react";
import {
  ChevronLeft,
  HardDrive,
  Moon,
  Shuffle,
  Sun,
  Timer,
  Trash2,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Settings() {
  const navigate = useStore((s) => s.navigate);
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const settings = useStore((s) => s.settings);
  const setExamMode = useStore((s) => s.setExamMode);
  const setShuffleOptions = useStore((s) => s.setShuffleOptions);
  const resetProgress = useStore((s) => s.resetProgress);
  const stats = useStore((s) => s.stats);
  const wrongIds = useStore((s) => s.wrongIds);
  const [resetOpen, setResetOpen] = useState(false);

  const practiced = Object.values(stats).filter((s) => s.timesSeen).length;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate({ name: "home" })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </button>

      <div className="space-y-1.5">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          All settings and progress are stored locally on this device.
        </p>
      </div>

      <Card>
        <CardContent className="divide-y divide-border p-0">
          <Row
            icon={theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            title="Dark mode"
            subtitle="Switch the entire interface to a low-light palette."
            action={
              <Switch
                checked={theme === "dark"}
                onCheckedChange={toggleTheme}
              />
            }
          />
          <Row
            icon={<Timer className="h-4 w-4" />}
            title="Exam mode"
            subtitle="Hide correctness until the end of the session."
            action={
              <Switch
                checked={settings.examMode}
                onCheckedChange={setExamMode}
              />
            }
          />
          <Row
            icon={<Shuffle className="h-4 w-4" />}
            title="Shuffle answer order"
            subtitle="Randomize the position of the 4 options on every question."
            action={
              <Switch
                checked={settings.shuffleOptions}
                onCheckedChange={setShuffleOptions}
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start gap-3 p-5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <HardDrive className="h-4 w-4" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-bold">Progress is saved automatically</div>
            <p className="text-xs text-muted-foreground">
              Your stats, mistakes, and best scores are stored locally in this
              browser after every answer.{" "}
              {practiced > 0 ? (
                <span className="font-semibold text-foreground">
                  {practiced} question{practiced === 1 ? "" : "s"} practiced ·{" "}
                  {wrongIds.length} in your mistakes list.
                </span>
              ) : (
                <span>
                  Start any test and you'll see your stats grow on the home
                  dashboard.
                </span>
              )}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-danger/40">
        <CardContent className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Trash2 className="h-4 w-4 text-danger" />
              Reset all progress
            </div>
            <p className="text-xs text-muted-foreground">
              Erases per-question stats, mistakes list, and best scores. Cannot
              be undone.
            </p>
          </div>
          <Dialog open={resetOpen} onOpenChange={setResetOpen}>
            <DialogTrigger asChild>
              <Button variant="danger" size="sm">
                Reset progress
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Reset all progress?</DialogTitle>
                <DialogDescription>
                  This will wipe your stats, mistakes list, and best scores from
                  this device. There's no undo.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setResetOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    resetProgress();
                    setResetOpen(false);
                  }}
                >
                  Yes, reset everything
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 p-5">
      <div className="flex items-start gap-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <div className="space-y-0.5">
          <div className="text-sm font-bold">{title}</div>
          <div className="text-xs text-muted-foreground">{subtitle}</div>
        </div>
      </div>
      {action}
    </div>
  );
}
