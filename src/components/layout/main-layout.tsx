import { BadgesWidget } from "../common/badges-widget";
import { Leaderboard } from "../common/leader-board/leader-board-card";
import { SkillGraph } from "../common/skill-graph";
import { StreakWidget } from "../common/streak-widget";
import { XPProgressCard } from "../common/XP-progress-card";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="max-w-[1500px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-8  flex flex-col gap-10">
          {children}
        </section>

        <aside className="lg:col-span-4  flex flex-col gap-6">
          <XPProgressCard />
          <StreakWidget /> <Leaderboard />
          <BadgesWidget />
          <SkillGraph />
          {/*
           */}
        </aside>
      </main>
    </>
  );
}
