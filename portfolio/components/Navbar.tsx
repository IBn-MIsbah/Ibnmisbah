"use client";

import Link from "next/link";
import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StackNavItem {
  label: string;
  to: string;
  index: number;
}

export const STACK_NAV_ITEMS: StackNavItem[] = [
  { label: "Welcome", to: "home", index: 1 },
  { label: "Projects", to: "work", index: 2 },
  { label: "Case Studies", to: "case-study", index: 3 },
  { label: "Experience", to: "experience", index: 4 },
  { label: "About", to: "about", index: 5 },
  { label: "Contact", to: "contact", index: 6 },
];

const Navbar = ({ activeSection }: { activeSection: string }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-black">
      <div className="max-w-6xl mx-auto px-3 md:px-6 h-12 flex items-center justify-between gap-2 md:gap-4">
        <Link
          href="#home"
          aria-label="Portfolio Stack"
          className="inline-flex items-center gap-2 font-mono text-xs md:text-sm font-bold tracking-tight text-black hover:underline underline-offset-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <Layers className="size-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Portfolio Stack</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-0.5 md:gap-1 overflow-x-auto no-scrollbar py-1"
        >
          {STACK_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.to;

            return (
              <Link
                key={item.to}
                href={`#${item.to}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "px-2 md:px-2.5 py-1 font-mono text-[11px] md:text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black",
                  isActive
                    ? "bg-black text-white"
                    : "text-black hover:bg-black/10",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
