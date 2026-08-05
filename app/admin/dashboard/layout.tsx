import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { checkSession } from "@/actions/auth";
import { logout } from "@/actions/auth";
import { 
  Briefcase, 
  FileText, 
  Image as ImageIcon, 
  Settings as SettingsIcon, 
  Calendar, 
  Award,
  Layers,
  LogOut,
  User as UserIcon,
  ChevronRight
} from "lucide-react";

export const revalidate = 0;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await checkSession();
  if (!session) {
    redirect("/admin/login");
  }

  // Logout handler wrapper action (calls logout Server Action)
  const handleLogoutAction = async () => {
    "use server";
    await logout();
    redirect("/admin/login");
  };

  const navItems = [
    { name: "Overview", href: "/admin/dashboard", icon: Layers },
    { name: "Projects CMS", href: "/admin/dashboard/projects", icon: Briefcase },
    { name: "Experience CMS", href: "/admin/dashboard/experience", icon: Calendar },
    { name: "Skills CMS", href: "/admin/dashboard/skills", icon: Award },
    { name: "Media Library", href: "/admin/dashboard/media", icon: ImageIcon },
    { name: "Site Settings", href: "/admin/dashboard/settings", icon: SettingsIcon },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Sidebar navigation */}
      <aside className="w-64 border-r border-zinc-900 bg-zinc-950 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Dashboard Logo Header */}
          <div className="h-20 flex items-center px-8 border-b border-zinc-900 justify-between">
            <Link href="/" className="font-serif text-sm tracking-[0.2em] uppercase font-light text-zinc-100 hover:text-white">
              Sarmishtha Singh Chauhan
            </Link>
            <span className="bg-zinc-800 text-zinc-400 text-[9px] px-2 py-0.5 uppercase tracking-widest font-semibold">
              CMS
            </span>
          </div>

          {/* User profile card */}
          <div className="px-6 py-2">
            <div className="flex items-center space-x-3 bg-zinc-900/40 border border-zinc-900 p-3">
              <div className="bg-zinc-800 h-8 w-8 flex items-center justify-center rounded-none text-zinc-400">
                <UserIcon className="h-4 w-4" />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-medium text-zinc-300 truncate">{session.email}</h4>
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-light">Administrator</span>
              </div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="px-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 text-xs tracking-wider uppercase font-light text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60 border border-transparent hover:border-zinc-900 transition-all duration-200"
                >
                  <Icon className="h-4 w-4 shrink-0 text-zinc-500" />
                  <span className="flex-1">{item.name}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Sidebar Control */}
        <div className="p-4 border-t border-zinc-900">
          <form action={handleLogoutAction}>
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 border border-zinc-900 hover:border-red-900/60 hover:bg-red-950/20 text-zinc-400 hover:text-red-400 px-4 py-3 text-xs tracking-wider uppercase font-light transition-all duration-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Panel Workspace */}
      <div className="flex-1 flex flex-col min-w-0 bg-zinc-900/10">
        {/* Workspace Topbar */}
        <header className="h-20 border-b border-zinc-900 flex items-center justify-between px-8 bg-zinc-950/30">
          <h2 className="text-xs uppercase tracking-[0.25em] font-light text-zinc-400">
            Portfolio Management Dashboard
          </h2>
          <div className="flex items-center space-x-4 text-xs font-light text-zinc-500">
            <span>Status: Connected</span>
            <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 p-8 md:p-12 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
