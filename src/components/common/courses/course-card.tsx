// components/courses/course-card.tsx
import { PlayCircle, Clock } from "lucide-react";
import { Button } from "../../ui/button";

interface CourseCardProps {
  title: string;
  category: string;
  duration: string;
  lessons: number;
  image?: string;
}

export function CourseCard({
  title,
  category,
  duration,
  lessons,
}: CourseCardProps) {
  return (
    <div className="bg-card rounded-lg max-h-27.5 items-center border border-border/50 p-4 flex justify-between w-full max-w-120 gap-4 ">
      {/* Course Image */}
      <div className="flex items-center gap-3">
        <div className="relative max-h-24 max-w-24 rounded-lg overflow-hidden bg-muted">
          <img
            src={
              "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=400&h=250&auto=format&fit=crop"
            }
            alt={title}
            className="object-cover w-full h-full transition-transform duration-300"
          />
        </div>

        {/* Course Info */}
        <div className="flex flex-col gap-1">
          <span className=" bg-muted w-fit backdrop-blur-sm px-3 py-1 rounded-full text-[10px]  text-primary">
            {category}
          </span>
          <h3 className="font-bold text-foreground leading-tight line-clamp-2">
            {title}
          </h3>
          <div className="flex items-center gap-3 text-muted-foreground text-xs mt-2">
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <PlayCircle size={14} />
              <span>{lessons} Courses</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <Button variant={"outline"}>Enroll</Button>
    </div>
  );
}
