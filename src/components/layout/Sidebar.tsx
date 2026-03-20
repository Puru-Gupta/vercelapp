"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, User, Shield, LogOut } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { href: "/", label: "Hub", icon: Home },
    ...(session ? [{ href: "/profile", label: "Profile", icon: User }] : []),
    ...(session?.user?.role === "ADMIN" ? [
       { href: "/research", label: "Research", icon: Shield },
       { href: "/admin", label: "Admin", icon: Shield }
    ] : []),
  ];

  return (
    <aside className="w-64 border-r border-border bg-card/50 hidden md:flex flex-col h-screen fixed top-0 left-0">
      <div className="p-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-primary/20 p-1.5 rounded-lg">
            <MessageSquare className="h-5 w-5 text-primary" />
          </div>
          <span className="font-semibold text-lg tracking-tight">Qoves Loop</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      {session && (
        <div className="p-4 border-t border-border mt-auto">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex flex-col">
              <span className="text-sm font-medium">{session.user.name || "User"}</span>
              <span className="text-xs text-muted-foreground truncate w-32">{session.user.email}</span>
            </div>
            <button
              onClick={() => signOut()}
              className="p-2 text-muted-foreground hover:text-destructive transition-colors"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
      {!session && (
        <div className="p-4 border-t border-border mt-auto">
          <Link
            href="/auth/login"
            className="w-full block text-center bg-primary text-primary-foreground py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Sign In
          </Link>
        </div>
      )}
    </aside>
  );
}
