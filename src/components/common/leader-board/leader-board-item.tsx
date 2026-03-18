export interface LeaderboardItemProps {
  rank: number;
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export function LeaderboardItem({
  rank,
  name,
  xp,
  avatar,
  isCurrentUser,
}: LeaderboardItemProps) {
  return (
    <div
      className={`flex items-center gap-4 p-3 rounded-lg transition-all ${
        isCurrentUser
          ? "bg-brand-light/40 border border-brand/10"
          : "hover:bg-muted/30"
      }`}
    >
      {/* Rank Number */}
      <div className="flex items-center justify-center size-8 rounded-full bg-muted/50 text-[11px] font-bold text-muted-foreground shrink-0">
        {rank}
      </div>

      {/* User Info & Avatar */}
      <div className="flex items-center gap-3 flex-1">
        <img
          src={avatar}
          alt={name}
          className="size-11 rounded-full object-cover border-2 border-background shadow-sm"
        />
        <span
          className={`text-sm font-bold ${isCurrentUser ? "text-foreground" : "text-foreground/80"}`}
        >
          {name} {isCurrentUser && "(You)"}
        </span>
      </div>

      {/* XP Value */}
      <div className="flex items-center gap-1 shrink-0">
        <span className="text-sm font-bold text-muted-foreground/80">
          {xp.toLocaleString()}
        </span>
        <span className="text-[10px] font-bold text-muted-foreground/40">
          XP
        </span>
      </div>
    </div>
  );
}
