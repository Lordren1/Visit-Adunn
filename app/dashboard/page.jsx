
import { dashboardStats } from "@/lib/dashboard/mockData";
import { Icon } from "@iconify/react";
import Link from "next/link";
import StatCard from "../components/dashboard/StatCard";
import RecentEnquiries from "../components/dashboard/RecentEnquiries";
import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-secondary">
          Overview
        </p>

        <h1 className="text-3xl font-semibold text-primary md:text-4xl">
          Welcome to Visit Adun
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-muted">
          Manage your website content, enquiries and experiences
          from one place.
        </p>
      </div>

      {/* Welcome banner */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-primary text-white">

        <div className="relative z-10 grid min-h-[280px] items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_280px]">

          {/* Banner content */}
          <div className="max-w-2xl">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-accent">
              Administration Panel
            </p>

            <h2 className="mb-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Manage your digital experience.
            </h2>

            <p className="mb-7 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Keep your experiences updated, manage visitor enquiries
              and maintain the content displayed on the Visit Adun
              website.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white"
            >
              View Website
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>

          </div>

          {/* Decorative visual */}
          <div className="relative hidden h-[220px] items-center justify-center lg:flex">

            <div className="absolute h-[210px] w-[210px] rounded-full border border-white/15" />

            <div className="absolute h-[160px] w-[160px] rounded-full border border-white/15" />

            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <Icon
                icon="lucide:trees"
                width={58}
                className="text-accent"
              />
            </div>

            <Icon
              icon="lucide:leaf"
              width={25}
              className="absolute right-5 top-5 rotate-45 text-accent/70"
            />

            <Icon
              icon="lucide:flower-2"
              width={28}
              className="absolute bottom-5 left-5 text-white/50"
            />

          </div>

        </div>

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full border border-white/10" />

      </section>

      {/* Dashboard statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-primary">
            At a Glance
          </h2>

          <p className="mt-1 text-sm text-muted">
            An overview of your website activity and content.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              description={stat.description}
              icon={stat.icon}
            />
          ))}
        </div>
      </section>

      <RecentEnquiries />
      <section className="grid gap-6 xl:grid-cols-2">
        <QuickActions />
        <RecentActivity />
      </section>
    </div>
  );
}
