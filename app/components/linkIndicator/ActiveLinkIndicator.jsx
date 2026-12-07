
"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ActiveLinkIndicator({
  href,
  label,
  submenu,
  sticky,
})  {
  const path = usePathname();

  // Check if the current route matches this link
  const isActive = path === href;

  // Check if any submenu route matches the current page
  const isSubmenuActive = submenu?.some(
    (subItem) => path === subItem.href
  );

  // Main link styling
  const linkColor = sticky
    ? "text-primary hover:text-secondary"
    : "text-white/90 hover:text-accent";

  return (
    <div className="relative group flex items-center h-full">
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`relative flex items-center gap-1 py-4 text-sm lg:text-base font-medium transition-colors duration-300
          after:absolute after:bottom-2 after:left-0 after:h-[2px] after:rounded-full
          after:bg-accent after:transition-all after:duration-300
          ${linkColor}
          ${
            isActive || isSubmenuActive
              ? "text-accent after:w-full"
              : "after:w-0 group-hover:after:w-full"
          }
        `}
      >
        {label}

        {/* Dropdown arrow */}
        {submenu && (
          <Icon
            icon="lucide:chevron-down"
            width={17}
            height={17}
            className={`transition-transform duration-300 group-hover:rotate-180
              ${isSubmenuActive ? "text-accent rotate-180" : ""}
            `}
          />
        )}
      </Link>

      {/* Dropdown menu */}
      {submenu && (
        <div
          className="absolute left-0 top-full mt-1 w-56 rounded-xl
            bg-background shadow-lg border border-border overflow-hidden
            opacity-0 invisible translate-y-2
            group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
            transition-all duration-300 ease-out z-50"
        >
          {submenu.map((subItem) => {
            const isSubActive = path === subItem.href;

            return (
              <Link
                key={subItem.href}
                href={subItem.href}
                aria-current={isSubActive ? "page" : undefined}
                className={`relative block px-4 py-3 text-sm transition-colors duration-200
                  ${
                    isSubActive
                      ? "bg-secondary/15 text-primary font-semibold"
                      : "text-foreground hover:bg-secondary/10 hover:text-primary"
                  }`}
              >
                {subItem.label}

                {/* Active submenu indicator */}
                {isSubActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-secondary rounded-r-full" />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
