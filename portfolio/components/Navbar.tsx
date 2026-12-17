"use client";

import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  Home,
  type LucideIcon,
  Mail,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: "Home", to: "home", icon: Home },
  { label: "Projects", to: "work", icon: BriefcaseBusiness },
  { label: "Experience", to: "experience", icon: Building2 },
  { label: "About", to: "about", icon: User },
  { label: "Contact", to: "contact", icon: Mail },
];

const Navbar = ({ activeSection }: { activeSection: string }) => {
  return (
    <div className="fixed top-5 w-full flex justify-center z-50 px-4 pointer-events-none">
      <nav
        aria-label="Main navigation"
        className="flex gap-1 md:gap-2 px-2.5 md:px-3 py-1.5 border border-border/80 rounded-full items-center justify-center bg-card/85 backdrop-blur-xl shadow-lg pointer-events-auto"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.to;

          return (
            <Link
              key={item.to}
              href={`#${item.to}`}
              aria-label={item.label}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
              )}
            >
              <item.icon
                className="size-4"
                strokeWidth={isActive ? 2.25 : 2}
                aria-hidden="true"
              />
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Navbar;
