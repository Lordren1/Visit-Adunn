
'use client';

import { Icon } from "@iconify/react";

export default function DashboardTopbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-2 border-b border-border bg-white px-3 sm:px-6 lg:px-8">

      {/* Left section */}
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open dashboard navigation"
          className="shrink-0 rounded-lg p-2 text-primary transition-colors hover:bg-background-soft lg:hidden"
        >
          <Icon icon="lucide:menu" width={24} />
        </button>

        {/* Page title */}
        <div className="min-w-0">
          <p className="truncate text-[11px] sm:text-xs text-muted">
            Visit Adun
          </p>

          <h2 className="truncate font-sans text-sm font-semibold text-primary sm:text-base">
            Admin Dashboard
          </h2>
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative shrink-0 rounded-full p-2 text-muted transition-colors hover:bg-background-soft hover:text-primary"
        >
          <Icon icon="lucide:bell" width={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-terracotta" />
        </button>

        {/* Administrator */}
        <div className="flex shrink-0 items-center gap-2 border-l border-border pl-2 sm:gap-3 sm:pl-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-foreground">
              Administrator
            </p>
            <p className="text-xs text-muted">Admin Account</p>
          </div>
        </div>
      </div>
    </header>
  );
}
