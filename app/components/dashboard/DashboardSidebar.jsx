'use client';

import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../layout/header/Logo";


export default function DashboardSidebar({ mobileOpen, onClose }) {
  const pathname = usePathname();

  const navigation = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: "lucide:layout-dashboard",
  },
  {
    label: "Enquiries",
    href: "/dashboard/enquiries",
    icon: "lucide:message-square",
  },
  {
    label: "Offerings",
    href: "/dashboard/offerings",
    icon: "lucide:trees",
  },
  {
    label: "Gallery",
    href: "/dashboard/gallery",
    icon: "lucide:images",
  },
  {
    label: "Events",
    href: "/dashboard/events",
    icon: "lucide:calendar-days",
  },
  {
    label: "Users",
    href: "/dashboard/users",
    icon: "lucide:users",
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: "lucide:settings",
  },
];

return (
  <>
    {/* Mobile overlay */}
    <div
      onClick={onClose}
      className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${
        mobileOpen 
          ? "visible opacity-100" 
          : "invisible opacity-0"
      }`}
    />
      
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-primary text-background transition-transform duration-300 lg:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Brand */}
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6" >
        <div className="flex flex-col">
          <Logo isSidebar={true}/>
          <span className="text-[10px] uppercase tracking-[3px] text-accent">
            Administration
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="rounded-lg p-2 text-background hover:bg-white/10 lg:hidden"
        >
          <Icon icon="lucide:x" width={22} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-7">
        <p className="mb-5 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
          Main menu
        </p>

        {navigation.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              href={item.href}
              key={item.href}
              title={item.name}
              aria-label={isActive ? "page" : undefined}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all ${
                isActive 
                  ? "bg-accent text-primary-dark shadow-sm"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon icon={item.icon} width={19}/>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Sidebar footer */}
      <div className="border-t border-white/10 p-4">
        <Link 
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Icon icon="lucide:external-link" width={19}/>
          <span>View Website</span>
        </Link>
      </div>
    </aside>

  </>
);
}