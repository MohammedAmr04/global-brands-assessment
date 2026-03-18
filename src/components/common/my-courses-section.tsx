import { ChevronRight } from "lucide-react";
import { HorizontalCourseCard } from "./courses/horizontal-course-card";
import { Button } from "../ui/button";

export function MyCoursesSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Courses</h2>
        <Button variant="outline" className="flex items-center">
          View all
          <ChevronRight size={14} />
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <HorizontalCourseCard
          title="Automated Lead Capture"
          category="UI UX Design"
          progress={18}
        />
        <HorizontalCourseCard
          title="Automated Lead Capture"
          category="UI UX Design"
          progress={18}
        />
        <HorizontalCourseCard
          title="Automated Lead Capture"
          category="UI UX Design"
          progress={18}
        />
      </div>
    </div>
  );
}
