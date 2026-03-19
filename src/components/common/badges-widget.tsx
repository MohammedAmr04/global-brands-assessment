import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Info, ChevronRight } from "lucide-react";

const BADGES = [
  {
    title: "Streak Master",
    image:
      "https://api.dicebear.com/7.x/shapes/svg?seed=streak&backgroundColor=b6e3f4,c0aede,d1d4f9&shape1Color=81e6a4", // مثال لشكل هندسي أخضر
    alt: "Streak Master Badge",
  },
  {
    title: "Designer Hunter",
    image:
      "https://api.dicebear.com/7.x/shapes/svg?seed=design&backgroundColor=b6e3f4,c0aede,d1d4f9&shape1Color=81e6a4",
    alt: "Designer Hunter Badge",
  },
  {
    title: "Quick Learner",
    image:
      "https://api.dicebear.com/7.x/shapes/svg?seed=learner&backgroundColor=b6e3f4,c0aede,d1d4f9&shape1Color=81e6a4",
    alt: "Quick Learner Badge",
  },
];

export function BadgesWidget() {
  return (
    <Card className="max-w-xl rounded-2xl border-border/40 shadow-sm bg-card overflow-hidden">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight">Badges</h2>
            <Info
              size={18}
              className="text-muted-foreground/50 cursor-pointer"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-xl border-border/60 font-semibold px-4 py-5 hover:bg-muted/50"
          >
            View all
            <ChevronRight size={16} className="ml-1" />
          </Button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-3 gap-4">
          {BADGES.map((badge, index) => (
            <div
              key={index}
              className=" cursor-pointer flex flex-col items-center gap-4 p-2 py-3 rounded-md border border-primary bg-primary/5 transition-all hover:bg-primary/10 hover:border-primary/40"
            >
              {/* Badge Image Container */}
              <div className="relative size-20 flex items-center justify-center">
                <img
                  src={badge.image}
                  alt={badge.alt}
                  className="w-full h-full object-contain "
                />
              </div>

              <span className="text-[13px] font-bold text-center leading-tight">
                {badge.title}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
