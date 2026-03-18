import { StatCard } from "./stats-card";
const stats = [
  {
    label: "Courses Enrolled",
    value: 4,
    description:
      "Total number of courses currently in your active learning list.",
  },
  {
    label: "Completed",
    value: 2,
    description:
      "Courses where you have finished all lessons and passed final assessments.",
  },
  {
    label: "Hours Learned",
    value: 24,
    description:
      "The total time spent watching lessons and interacting with course content.",
  },
  {
    label: "Certifications",
    value: 1,
    description:
      "Verified certificates earned upon successful course completion.",
  },
];
export default function WelcomeSection() {
  return (
    <>
      <section className=" max-w-375">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground mb-2">
              Welcome Back, Kamal. 👋
            </h1>
            <p className="text-muted-foreground font-medium">
              Keep up the great work — you're on a 7-day streak!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 w-full ">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>
    </>
  );
}
