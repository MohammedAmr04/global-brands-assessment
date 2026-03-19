import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

const data = [
  { skill: "Reading", value: 85 },
  { skill: "Writing", value: 60 },
  { skill: "Speaking", value: 75 },
  { skill: "Listening", value: 90 },
  { skill: "Grammar", value: 50 },
  { skill: "Vocab", value: 70 },
];

export function SkillGraph() {
  return (
    <div className="rounded-xl border p-4 ">
      <div className="flex justify-between">
        {" "}
        <div>
          <p className="text-sm font-medium">Skill graph</p>
        </div>
        <div className="bg-muted text-muted-foreground p-1 w-fit text-sm border border-primary/10 rounded-xs">
          UX
        </div>
      </div>
      <p className="text-sm text-green-500">Recommended for you</p>

      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data} outerRadius={100}>
          <PolarGrid gridType="polygon" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Radar
            dataKey="value"
            stroke="#22c55e"
            strokeWidth={2}
            fill="#22c55e"
            fillOpacity={0.18}
            dot={{ r: 4, fill: "#22c55e", stroke: "#fff", strokeWidth: 1.5 }}
          />
        </RadarChart>
      </ResponsiveContainer>

      <p className="text-sm text-muted-foreground text-center">
        Discover your strengths and unlock your personalized learning path
      </p>
    </div>
  );
}
