import { Card, CardContent } from "../../components/ui/card";
import { Zap, Check, Info } from "lucide-react";

const DAYS = [
  { label: "S", active: true, completed: true },
  { label: "M", active: false, completed: false },
  { label: "T", active: false, completed: false },
  { label: "W", active: false, completed: false },
  { label: "T", active: false, completed: false },
  { label: "F", active: false, completed: false },
  { label: "S", active: false, completed: false },
];

export function StreakWidget() {
  return (
    <Card className=" rounded-[1.5rem] border-border/40 shadow-sm overflow-hidden bg-card">
      <CardContent>
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <h2 className="text-[1.1rem] font-bold tracking-tight">
                1 day streak
              </h2>
              <Info
                size={14}
                className="text-muted-foreground/60 cursor-pointer"
              />
            </div>
            <p className="text-[0.95rem] text-muted-foreground font-medium">
              Earn 100 XP to start a new streak
            </p>
          </div>

          <div className="relative">
            <Zap
              size={42}
              className="text-muted fill-muted/30"
              strokeWidth={1}
            />

            <div className="absolute inset-0">
              <Zap
                size={42}
                className="text-primary fill-primary"
                strokeWidth={1}
                style={{ clipPath: `inset(${100 - 35}% 0 0 0)` }}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center gap-1">
          {DAYS.map((d, i) => (
            <div
              key={i}
              className={`flex flex-col px-3 py-2 rounded-md items-center gap-3 ${d.active ? "bg-primary/10" : "bg-muted/10"}`}
            >
              <div
                className={` rounded-full flex items-center justify-center transition-all
                  ${
                    d.completed
                      ? "bg-primary/15 text-primary"
                      : d.active
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/40 text-muted-foreground/40"
                  }`}
              >
                {d.completed ? (
                  <div className="bg-primary rounded-full p-0.5 shadow-sm">
                    <Check size={16} strokeWidth={4} className="text-white" />
                  </div>
                ) : (
                  <div className="size-4 rounded-full bg-current opacity-40" />
                )}
              </div>
              <span
                className={`text-sm font-bold ${
                  d.completed || d.active
                    ? "text-foreground"
                    : "text-muted-foreground/40"
                }`}
              >
                {d.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
