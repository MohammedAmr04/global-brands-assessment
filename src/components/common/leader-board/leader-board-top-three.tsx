import type { LeaderboardItemProps } from "./leader-board-item";
interface Props {
  user: LeaderboardItemProps;
  index: number;
}
export default function TopThree({ user, index }: Props) {
  const isFirst = user?.rank === 1;
  const badgeColors = ["bg-[#E5E4E2]", "bg-[#FFD700]", "bg-[#ee343a]"];

  return (
    <div key={user?.rank} className="flex flex-col items-center gap-3">
      <div className="relative">
        <img
          src={user?.avatar}
          className={`${isFirst ? "size-24" : "size-18"} rounded-full  shadow-xl object-cover`}
          alt={user?.name}
        />
        <div
          className={`absolute -bottom-1 -right-1 size-6 rounded-full  flex items-center justify-center text-[10px] font-black shadow-md ${badgeColors[index]}`}
        >
          {user?.rank}
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-black text-foreground leading-tight">
          {user?.name}
        </p>
        <p className="text-sm font-bold text-muted-foreground/60">
          {user?.xp.toLocaleString()} XP
        </p>
      </div>
    </div>
  );
}
