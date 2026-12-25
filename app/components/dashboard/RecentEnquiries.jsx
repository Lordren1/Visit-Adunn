import { recentEnquiries } from "@/lib/dashboard/mockData";
import { Icon } from "@iconify/react";
import Link from "next/link";



const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Resolved: "bg-green-50 text-green-700",
};

export default function RecentEnquiries() {
  return (
    <section className="overflow-hidden rounded-2xl border-border bg-white">

      {/* Section heading */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-primary">
            Recent Enquiries
          </h2>
          <p className="mt-1 text-sm text-muted">
            Latest enquiries received from visitors.
          </p>
        </div>

        <Link
          href="/dashboard/enquiries"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-secondary"
        >
          View all
          <Icon icon="lucide:arrow-up-right" width={17} />
        </Link>
      </div>

      {/* Enqiries table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-background">
            <tr className="text-xs uppercase tracking-wider text-muted">
              <th className="px-6 py-4 font-semibold">Visitor</th>
              <th className="px-6 py-4 font-semibold">Subject</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {recentEnquiries.map((enquiry) => (
              <tr key={enquiry.id} className="transition hover:bg-background/70">

                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-foreground">
                    {enquiry.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {enquiry.email}
                  </p>
                </td>

                <td className="px-6 py-4 text-sm text-foreground">
                  {enquiry.subject}
                </td>

                <td className="px-6 py-4 text-sm text-muted">
                  {enquiry.date}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[enquiry.status]
                    }`}
                  >
                    {enquiry.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <Link
                    href="/dashboard/enquiries"
                    className="text-sm font-medium text-primary hover:text-secondary"
                  >
                    View
                  </Link>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}