import { Card, CardContent } from "../../components/ui/card";
import { Zap } from "lucide-react";

export function XPProgressCard() {
  return (
    <Card className="rounded-2xl bg-tertiary border-none text-white shadow-md overflow-hidden">
      <CardContent className="px-5 py-3  flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-14 bg-white/20 rounded-[1.2rem] flex items-center justify-center backdrop-blur-sm">
              <Zap
                size={28}
                className="text-white fill-none"
                strokeWidth={2.5}
              />
            </div>

            <div className="flex flex-col">
              <h3 className="text-2xl font-bold tracking-tight leading-none">
                2,450 XP
              </h3>
              <p className="text-sm font-medium opacity-70 mt-1">Current XP</p>
            </div>
          </div>

          <div className="bg-white/15 px-4 py-2 rounded-md flex flex-col items-center justify-center min-w-[70px] backdrop-blur-sm border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
              Level
            </span>
            <span className="text-2xl font-black">5</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-end text-[13px] font-semibold">
            <span className="opacity-60 text-[11px]">Lv.5</span>
            <span className="opacity-60 tracking-wide">450 / 1,000 XP</span>
          </div>

          <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(255,255,255,0.3)]"
              style={{ width: "45%" }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
