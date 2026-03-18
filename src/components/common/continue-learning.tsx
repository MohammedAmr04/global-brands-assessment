import { ChevronRight, Clock4, Play } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { CircularProgress } from "../ui/circular-progress";
import { Button } from "../ui/button";
import { ProgressBar } from "../ui/progress-bar";

export function ContinueLearning() {
  return (
    <div className="flex flex-col gap-4">
      <header className="flex justify-between gap-2 items-center">
        <h2 className="text-xl font-bold">Continue Learning</h2>
        <Button variant="outline" className="flex items-center">
          View Schedule
          <ChevronRight size={14} />
        </Button>
      </header>
      <Card className="overflow-hidden border-border/50 bg-card shadow-sm rounded-lg">
        <CardContent className="p-4 px-6">
          <span className="px-3 py-1 rounded-xs bg-brand-light text-primary text-[10px] font-bold uppercase">
            Next Lesson
          </span>
          <div className="flex justify-between mt-4 items-center">
            <div className="max-w-90">
              <h3 className="text-xl font-bold text-foreground leading-tight">
                Module 4:Advanced Framer Motion Orchestration
              </h3>
              <h4 className="text-muted-foreground mt-2">
                Master complex layout animations and shared element transitions
                to
              </h4>
            </div>
            <div className="flex items-center gap-8 px-4">
              <CircularProgress progress={68} size={90} strokeWidth={10} />
            </div>
          </div>
          <div className="flex gap-4 mt-2 mb-3 items-center">
            {" "}
            <Button className="rounded-md font-extrabold" size="lg">
              <Play className="fill-current size-4" />
              Resume Now
            </Button>
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Clock4 size={14} />
              24 mins remaining
            </p>
          </div>
          <ProgressBar is_show_progress progress={68} />
        </CardContent>
      </Card>
    </div>
  );
}
