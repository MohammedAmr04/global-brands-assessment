import { ChevronRight, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { LeaderboardItem } from "./leader-board-item";
import TopThree from "./leader-board-top-three";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../ui/tooltip";
import { Separator } from "../../ui/separator";
const LEADERBOARD_DATA = [
  {
    rank: 1,
    name: "James B.",
    xp: 4200,
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop",
  },
  {
    rank: 2,
    name: "Aisha T.",
    xp: 3850,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  },
  {
    rank: 3,
    name: "Sofia K.",
    xp: 3200,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
  },
  {
    rank: 4,
    name: "Carlos M.",
    xp: 2440,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    rank: 5,
    name: "Kamal M.",
    xp: 2200,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    isCurrentUser: true,
  },
  {
    rank: 6,
    name: "Natalia N.",
    xp: 2050,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
  },
  {
    rank: 7,
    name: "Nuray A.",
    xp: 1830,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
  },
  {
    rank: 8,
    name: "Masud A.",
    xp: 1510,
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop",
  },
];
export function Leaderboard() {
  const topThree = LEADERBOARD_DATA.filter((u) => u.rank <= 3);
  const others = LEADERBOARD_DATA.filter((u) => u.rank > 3);

  const podiumOrder = [topThree[1], topThree[0], topThree[2]];

  return (
    <Card className="rounded-lg bg-card overflow-hidden max-w-md">
      <CardHeader className="flex flex-row items-center justify-between px-6 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <CardTitle className="text-xl font-black tracking-tight">
            Leaderboard
          </CardTitle>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info
                  size={18}
                  className="text-muted-foreground cursor-help hover:text-foreground transition-colors"
                />
              </TooltipTrigger>
              <TooltipContent className="max-w-50 border border-border/50">
                <p className="max-w-xs text-xs">
                  Users are ranked by their total XP. The more you engage, the
                  higher you climb.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>{" "}
        </div>
        <Button
          variant="outline"
          className="rounded-xl h-9 text-xs font-bold border-border/60 hover:bg-muted"
        >
          View all <ChevronRight size={14} className="ml-1" />
        </Button>
      </CardHeader>

      <CardContent className="px-4 pb-2 flex flex-col gap-6">
        {/* --- Top 3 Podium Section --- */}
        <div className="flex justify-between items-end px-2 pt-4">
          {podiumOrder.map((user, index) => (
            <TopThree index={index} key={user.rank} user={user} />
          ))}
        </div>

        {/* --- Others List Section --- */}
        <div className="flex flex-col">
          {others.map((user, index) => (
            <div key={user.rank}>
              <LeaderboardItem {...user} />
              {index !== others.length - 1 && !user.isCurrentUser && (
                <Separator />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
