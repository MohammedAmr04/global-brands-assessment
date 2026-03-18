import { NAV_LINKS } from "../../services/constants/navs";

export function NavLinks({ className }: { className?: string }) {
  return (
    <nav className={`flex ${className}`}>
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
  );
}
