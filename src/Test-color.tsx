import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";

export default function TestColors() {
  return (
    <div className="p-8 bg-background min-h-screen space-y-6">
      <img src="/logo.svg" />
      <Card className="max-w-md shadow-card border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-text-primary text-xl font-bold">
            Mastering Framer Motion
          </CardTitle>
          <Badge className="bg-brand text-primary-foreground hover:bg-brand/90">
            Next Lesson
          </Badge>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-text-secondery text-sm">
            Keep up the great work — you're on a 7-day streak!
          </p>

          {/* تجربة لون الـ Tertiary (البنفسجي بتاع الـ XP) */}
          <div className="flex items-center gap-4 p-3 bg-secondary rounded-lg">
            <div className="h-10 w-10 rounded-full bg-tertiary flex items-center justify-center text-white font-bold">
              XP
            </div>
            <div>
              <p className="text-sm font-medium">2,450 XP</p>
              <div className="w-32 h-2 bg-muted rounded-full mt-1">
                <div className="bg-tertiary h-full rounded-full w-2/3" />
              </div>
            </div>
          </div>

          {/* تجربة الزراير والـ Radius */}
          <div className="flex gap-3 pt-2">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1">
              Resume Now
            </Button>
            <Button
              variant="outline"
              className="border-brand text-brand hover:bg-brand-light"
            >
              View Schedule
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* تجربة الـ Semantic Colors */}
      <div className="flex gap-4">
        <div className="p-4 bg-success/20 text-success rounded-md border border-success/30">
          Success Color Test
        </div>
        <div className="p-4 bg-warning/20 text-warning rounded-md border border-warning/30">
          Warning Color Test
        </div>
        <div className="p-4 bg-danger/20 text-danger rounded-md border border-danger/30">
          Danger Color Test
        </div>
      </div>
    </div>
  );
}
