"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import Link from "next/link";

export default function MobileHeaderLinks({ item, onNavigate }) {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`));

  const hasActiveSubmenu = item.submenu?.some((subItem) =>
    isActive(subItem.href)
  );

  return (
    <div className="w-full border-b border-white/10 last:border-none">
      {item.submenu ? (
        <>
          <button
            type="button"
            onClick={() => setSubmenuOpen((prev) => !prev)}
            aria-expanded={submenuOpen}
            className={`flex w-full items-center justify-between py-4 text-left transition-colors ${
              hasActiveSubmenu || submenuOpen
                ? "text-accent"
                : "text-background hover:text-accent"
            }`}
          >
            <span className="font-medium">{item.label}</span>

            <Icon
              icon="lucide:chevron-down"
              width={20}
              height={20}
              className={`transition-transform duration-300 ${
                submenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`grid overflow-hidden transition-all duration-300 ${
              submenuOpen
                ? "grid-rows-[1fr] pb-3 opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="ml-3 space-y-1 border-l border-white/15 pl-4">
                {item.submenu.map((subItem) => {
                  const active = isActive(subItem.href);

                  return (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      onClick={onNavigate}
                      className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        active
                          ? "bg-white/10 text-accent"
                          : "text-background/75 hover:bg-white/10 hover:text-background"
                      }`}
                    >
                      {subItem.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      ) : (
        <Link
          href={item.href}
          onClick={onNavigate}
          className={`block py-4 font-medium transition-colors ${
            isActive(item.href)
              ? "text-accent"
              : "text-background hover:text-accent"
          }`}
        >
          {item.label}
        </Link>
      )}
    </div>
  );
}