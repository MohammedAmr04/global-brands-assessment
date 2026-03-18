import { Zap, Gift, Bell, ChevronDown } from "lucide-react";
import { NAV_LINKS } from "../../services/constants/navs";

const user = {
  name: "Kamal Mohamed.",
  email: "kamalmoham@example...",
  avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
  level: 5,
  streak: 0,
};

export default function Header() {
  return (
    <header className="w-full sticky top-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="max-w-[1500px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center rounded-2xl bg-card px-4 py-2 ">
          <GsgAcademyLogo />

          <nav className="flex items-center gap-1 ">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all 
                  ${
                    link.active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            {/* Streak Icon */}
            <div
              className={`flex items-center  bg-card size-10 justify-center rounded-full text-muted-foreground  hover:bg-primary transition-colors`}
            >
              <Zap size={16} />
              <span className="text-sm font-semibold ">{user.streak}</span>
            </div>

            <div className="relative w-10 h-10">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray={113} // 2 * π * r
                  strokeDashoffset={113 * (1 - 0.7)} // 70%
                  className="text-primary"
                />
              </svg>

              <div className="flex items-center justify-center w-full h-full rounded-full bg-card text-primary font-bold text-xs">
                Lv.{user.level}
              </div>
            </div>

            <div
              className={`flex items-center size-10 justify-center bg-card rounded-full hover:bg-primary transition-colors`}
            >
              <Gift size={16} />
            </div>
            {/* Notifications */}
            <div className="relative flex items-center size-10 p-3 bg-card rounded-full hover:bg-primary transition-colors ">
              <Bell size={16} />
              <span className="absolute top-3 end-3.5 w-1 h-1 bg-red-500 rounded-full"></span>

              <span className="absolute top-0  -end-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-brand-light text-[10px] font-bold ">
                2
              </span>
            </div>
          </div>

          {/* User Profile */}
          <div className="flex items-center bg-card gap-3 cursor-pointer p-1.5 rounded-xl hover:bg-muted transition-colors">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover border border-border"
            />
            <div className="hidden md:flex flex-col">
              <span className="text-sm font-semibold text-foreground leading-none mb-1">
                {user.name}
              </span>
              <span className="text-xs text-muted-foreground leading-none">
                {user.email}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground ms-1" />
          </div>
        </div>
      </div>
    </header>
  );
}

const GsgAcademyLogo = () => (
  <svg
    width="100"
    height="34"
    viewBox="0 0 140 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="cursor-pointer"
  >
    <text
      x="0"
      y="20"
      className="fill-foreground font-sans font-extrabold text-[20px]"
    >
      GGG.
    </text>
    <text
      x="0"
      y="35"
      className="fill-muted-foreground font-sans font-medium text-[10px]"
      style={{ letterSpacing: "3px" }}
    >
      ACADEMY
    </text>
  </svg>
);
