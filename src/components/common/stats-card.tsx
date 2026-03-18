import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/ui/tooltip";

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
}

export function StatCard({ label, value, description }: StatCardProps) {
  return (
    <div className="bg-card p-6 rounded-lg border border-border/50 flex flex-col gap-4 min-w-50 flex-1 shadow-sm">
      <div className="flex items-center justify-between text-muted-foreground  font-bold ">
        <span>{label}</span>

        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info
                size={18}
                className="text-muted-foreground cursor-help hover:text-foreground transition-colors"
              />
            </TooltipTrigger>
            <TooltipContent className="max-w-50 border border-border/50">
              <p className="max-w-xs text-xs">{description}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <span className="text-3xl font-extrabold text-foreground">{value}</span>
    </div>
  );
}
