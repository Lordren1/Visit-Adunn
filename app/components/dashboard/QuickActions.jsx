import { Icon } from "@iconify/react";
import Link from "next/link";



const quickActions =[
  {
    label: "Add Offering",
    description: "Create a new experience",
    href: "/dashboard/offerings",
    icon: "lucide:plus-circle",
  },
  {
    label: "Upload Images",
    description: "Update your website gallery",
    href: "/dashboard/gallery",
    icon: "lucide:images",
  },
  {
    label: "Create Event",
    description: "Add an upcoming event",
    href: "/dashboard/events",
    icon: "lucide:calendar-plus",
  },
  {
    label: "View Enquiries",
    description: "Manage visitor enquiries",
    href: "/dashboard/enquiries",
    icon: "lucide:message-square",
  },
];


export default function QuickActions() {
  return (
    <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-primary">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-muted">
          Shortcuts to frequently used dashboard features.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {quickActions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="group flex items-center gap-4 rounded-xl border border-border p-4 transition hover:border-secondary hover:bg-background"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
              <Icon icon={action.icon} width={22} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-foreground">
                {action.label}
              </h3>

              <p className="mt-1 text-xs text-muted">
                {action.description}
              </p>
            </div>

            <Icon 
             icon="lucide:arrow-up-right"
              width={18}
              className="shrink-0 text-muted transition group-hover:text-primary" 
            />
          </Link>
        ))}
      </div>
    </section>
  );
}