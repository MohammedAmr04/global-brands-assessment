import { ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { CourseCard } from "./courses/course-card";

export function RecommendedSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Recommended for You</h2>
          <p className="text-xs text-muted-foreground">
            because you completed{" "}
            <span className="underline cursor-pointer">Figma for beginner</span>
          </p>
        </div>
        <Button variant="outline" className="flex items-center">
          View all
          <ChevronRight size={14} />
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <CourseCard
          title="Mastering TypeScript 5.0"
          category="Course"
          duration="1h 30m"
          lessons={3}
          image="/api/placeholder/400/250"
        />
        <CourseCard
          title="Mastering TypeScript 5.0"
          category="Course"
          duration="1h 30m"
          lessons={3}
          image="/api/placeholder/400/250"
        />
      </div>
    </div>
  );
}
