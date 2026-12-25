import { recentActivities } from "@/lib/dashboard/mockData";
import { Icon } from "@iconify/react";



export default function RecentActivity() {
  return(
    <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-primary">
          Recent Activity
        </h2>

        <p className="mt-1 text-sm text-muted">
          A summary of recent dashboard activities.
        </p>
      </div>

      <div className="space-y-6">
        {recentActivities.map((activity, index) => (
          <div key={activity.id} className="flex gap-4">

            {/* Activity icon */}
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activity.background} ${activity.color}`}
            >
              <Icon icon={activity.icon} width={19}/>
            </div>

            {/* Activity details */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  {activity.title}
                </h3>

                <span className="text-xs text-muted">
                  {activity.time}
                </span>
              </div>
              
              <p className="mt-1 text-sm leading-6 text-muted">
                {activity.description}
              </p>
            </div>
   
          </div>
        ))}
      </div>
    </section>
  );
}