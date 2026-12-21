
"use client";

import ActiveLinkIndicator from "@/app/components/linkIndicator/ActiveLinkIndicator";
import Link from "next/link";
import { Suspense } from "react";

export default function HeaderLinks({ item, sticky }) {

  
  const linkColor = sticky
    ? "text-primary hover:text-secondary"
    : "text-white hover:text-accent";

  return (
    <Suspense
      fallback={
        <Link
          href={item.href}
          className={`py-4 text-sm font-medium transition-colors duration-300 lg:text-base ${linkColor}`}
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
