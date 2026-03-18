import { ProgressBar } from "../../ui/progress-bar";

// components/courses/horizontal-course-card.tsx
export function HorizontalCourseCard({
  title,
  category,
  progress,
}: {
  title: string;
  category: string;
  progress: number;
}) {
  return (
    <div className="bg-card rounded-lg border border-border/50 p-3 flex items-center gap-4 min-w-[300px] flex-1">
      <div className="size-14 rounded-lg bg-muted overflow-hidden shrink-0">
        <img
          src="https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=400&h=250&auto=format&fit=crop"
          alt={title}
          className="object-cover h-full w-full"
        />
      </div>
      <div className="flex flex-col flex-1 gap-1">
        <h4 className="text-sm font-bold text-foreground leading-none">
          {title}
        </h4>
        <div className="flex text-[10px] text-muted-foreground justify-between items-center">
          <span className="">{category}</span>
          <span>{progress}%</span>
        </div>
        {/* Progress Bar Mini */}
        <ProgressBar progress={progress} />
      </div>
    </div>
  );
}
