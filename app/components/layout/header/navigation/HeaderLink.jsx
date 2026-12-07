
"use client";

import ActiveLinkIndicator from "@/app/components/linkIndicator/ActiveLinkIndicator";
import Link from "next/link";
import { Suspense } from "react";

export default function HeaderLinks({ item, sticky }) {
  return (
    <Suspense
      fallback={
        <Link
          href={item.href}
          className={`py-4 text-sm lg:text-base font-medium transition-colors
            ${
              sticky
                ? "text-primary"
                : "text-white/90"
            }`}
        >
          {item.label}
        </Link>
      }
    >
      <ActiveLinkIndicator
        href={item.href}
        label={item.label}
        submenu={item.submenu}
        sticky={sticky}
      />
    </Suspense>
  );
}
