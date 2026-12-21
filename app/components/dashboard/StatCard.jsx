import { Icon } from "@iconify/react";



export default function StatCard({
  label,
  value,
  description,
  icon,
}) {
  return (
    <>
      <div className="rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-md sm:p-6">

        {/* Card heading */}
        <div className="flex items-start justify-between gap-3">

          <div>
            <p className="text-sm font-medium text-muted">
              {label}
            </p>

            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-primary">
              {value}
            </h3>
          </div>

          {/* Icon */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background-soft text-primary">
          <Icon icon={icon} width={22} />
        </div>


          {/* Description */}
          <p className="mt-4 text-xs text-muted">
            {description}
          </p>
        </div>
      </div>
    </>
  );
}