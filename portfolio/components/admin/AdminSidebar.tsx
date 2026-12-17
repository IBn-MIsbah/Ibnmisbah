"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  Folder,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { signOut } from "@/app/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  userName?: string | null;
  userEmail?: string | null;
  unreadCount: number;
}

const navItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard, exact: true },
  { name: "Projects", href: "/admin/projects", icon: Folder },
  { name: "Experience", href: "/admin/experience", icon: Briefcase },
  { name: "Messages", href: "/admin/messages", icon: Mail },
  { name: "Contact & Profile", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({
  userName,
  userEmail,
  unreadCount,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  function openDrawer() {
    drawerRef.current?.showModal();
    setIsDrawerOpen(true);
  }

  function closeDrawer() {
    drawerRef.current?.close();
    setIsDrawerOpen(false);
  }

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await signOut();
      toast.success("Signed out");
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Failed to sign out");
    } finally {
      setIsSigningOut(false);
    }
  }

  const navContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="p-6 border-b">
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Ibn_Misbah
          </p>
          <h2 className="text-lg font-bold tracking-tight mt-0.5">
            Portfolio Admin
          </h2>
        </div>

        <nav aria-label="Dashboard navigation" className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {item.name}
                </span>
                {item.href === "/admin/messages" && unreadCount > 0 && (
                  <Badge
                    variant={isActive ? "secondary" : "default"}
                    className="h-5 px-1.5 text-[11px]"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t space-y-3">
        {(userName || userEmail) && (
          <div className="px-2">
            {userName && (
              <p className="text-sm font-medium truncate">{userName}</p>
            )}
            {userEmail && (
              <p className="text-xs text-muted-foreground truncate">
                {userEmail}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/" onClick={onNavigate}>
              <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
              View public site
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="justify-start text-muted-foreground hover:text-destructive"
          >
            <LogOut className="w-4 h-4 mr-2" aria-hidden="true" />
            {isSigningOut ? "Signing out..." : "Sign out"}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between border-b bg-background px-4 py-3">
        <div>
          <span className="text-sm font-bold tracking-tight">
            Portfolio Admin
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={openDrawer}
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          aria-controls="admin-mobile-drawer"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </Button>
      </header>

      {/* Mobile navigation dialog */}
      <dialog
        ref={drawerRef}
        id="admin-mobile-drawer"
        aria-label="Dashboard navigation drawer"
        onClose={() => setIsDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) {
            closeDrawer();
          }
        }}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r bg-background p-0 text-foreground backdrop:bg-black/50"
      >
        <div className="relative h-full">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={closeDrawer}
            aria-label="Close navigation menu"
            autoFocus
            className="absolute right-3 top-4 z-10"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </Button>
          {navContent(closeDrawer)}
        </div>
      </dialog>

      {/* Desktop sidebar */}
      <aside className="w-64 shrink-0 border-r bg-background hidden md:flex md:flex-col">
        {navContent()}
      </aside>
    </>
  );
}
