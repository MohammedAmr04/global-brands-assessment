"use client";

import { Zap, Gift, Bell, ChevronDown, Menu } from "lucide-react";
import { NAV_LINKS } from "../../services/constants/navs";

import { Button } from "../../components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";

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
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* ===== Logo + Desktop Nav ===== */}
        <div className="flex items-center rounded-2xl bg-card px-3 sm:px-4 py-2 gap-2">
          <GsgAcademyLogo />

          <nav className="hidden md:flex items-center gap-1">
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

        {/* ===== Right side ===== */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Streak */}
            <Button
              variant="ghost"
              size="icon"
              className="bg-card rounded-full size-9 sm:size-10 hover:bg-primary hover:text-primary-foreground"
            >
              <Zap size={15} />
              <span className="text-sm font-semibold">{user.streak}</span>
            </Button>

            {/* Level ring */}
            <div className="relative w-9 h-9 sm:w-10 sm:h-10">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray={113}
                  strokeDashoffset={113 * (1 - 0.7)}
                  className="text-primary"
                />
              </svg>
              <div className="flex items-center justify-center w-full h-full rounded-full bg-card text-primary font-bold text-[10px] sm:text-xs">
                Lv.{user.level}
              </div>
            </div>

            {/* Gift */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex bg-card rounded-full size-9 sm:size-10 hover:bg-primary hover:text-primary-foreground"
            >
              <Gift size={15} />
            </Button>

            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="bg-card rounded-full size-9 sm:size-10 hover:bg-primary hover:text-primary-foreground"
              >
                <Bell size={15} />
                <span className="absolute top-2 end-2.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
              </Button>
              <span className="absolute -top-1 -end-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold pointer-events-none">
                2
              </span>
            </div>
          </div>

          {/* User Profile — desktop */}
          <div className="hidden sm:flex items-center bg-card gap-3 cursor-pointer p-1.5 rounded-xl hover:bg-muted transition-colors">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-border"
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

          {/* Mobile hamburger — Sheet trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="flex md:hidden bg-card rounded-full size-9 hover:bg-muted"
                aria-label="Open menu"
              >
                <Menu size={16} />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-72 p-0">
              <SheetHeader className="px-5 pt-5 pb-3 border-b border-border">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>

                {/* User info */}
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-11 h-11 rounded-full object-cover border border-border"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-foreground leading-none mb-1 truncate">
                      {user.name}
                    </span>
                    <span className="text-xs text-muted-foreground leading-none truncate">
                      {user.email}
                    </span>
                  </div>
                </div>
              </SheetHeader>

              {/* Nav links */}
              <nav className="flex flex-col gap-1 p-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                      ${
                        link.active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              {/* Quick stats inside sheet */}
              <div className="mx-3 mt-2 p-4 rounded-xl bg-muted flex items-center justify-around">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-card rounded-full size-9 sm:size-10 hover:bg-primary hover:text-primary-foreground"
                >
                  <Zap size={15} />
                  <span className="text-sm font-semibold">{user.streak}</span>
                </Button>

                <div className="w-px h-8 bg-border" />

                <div className="relative w-9 h-9 sm:w-10 sm:h-10">
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeDasharray={113}
                      strokeDashoffset={113 * (1 - 0.7)}
                      className="text-primary"
                    />
                  </svg>
                  <div className="flex items-center justify-center w-full h-full rounded-full bg-card text-primary font-bold text-[10px] sm:text-xs">
                    Lv.{user.level}
                  </div>
                </div>

                <div className="w-px h-8 bg-border" />
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-card rounded-full size-9 sm:size-10 hover:bg-primary hover:text-primary-foreground"
                  >
                    <Bell size={15} />
                    <span className="absolute top-2 end-2.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
                  </Button>
                  <span className="absolute -top-1 -end-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold pointer-events-none">
                    2
                  </span>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const GsgAcademyLogo = () => (
  <svg
    width="80"
    height="34"
    viewBox="0 0 140 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="cursor-pointer shrink-0"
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
