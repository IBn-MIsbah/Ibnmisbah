"use client";

import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  Cuboid,
  Home,
  type LucideIcon,
  Mail,
  Microscope,
} from "lucide-react";

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: "Home", to: "home", icon: Home },
  { label: "Work", to: "work", icon: BriefcaseBusiness },
  { label: "Experience", to: "experience", icon: Building2 },
  { label: "Tools", to: "tools", icon: Cuboid },
  { label: "Case Study", to: "case-study", icon: Microscope },
  { label: "Contact", to: "contact", icon: Mail },
];

const Navbar = ({ activeSection }: { activeSection: string }) => {
  return (
    <div className="fixed top-6 w-full flex justify-center z-50 px-4 pointer-events-none">
      <nav
        aria-label="Main navigation"
        className="flex gap-1.5 md:gap-3 px-3 md:px-4 py-2 border border-white/10 rounded-full items-center justify-center bg-black/60 backdrop-blur-xl shadow-2xl pointer-events-auto"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.to;

          return (
            <Link
              key={item.to}
              href={`#${item.to}`}
              aria-label={item.label}
              aria-current={isActive ? "true" : undefined}
              className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ring-blue-500 ${
                isActive
                  ? "text-white bg-white/15"
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon
                size={18}
                strokeWidth={isActive ? 2.5 : 2}
                aria-hidden="true"
              />
              <span className="hidden md:inline text-sm font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Navbar;
