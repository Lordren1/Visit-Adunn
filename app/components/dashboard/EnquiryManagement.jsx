
"use client";

import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { recentEnquiries } from "@/lib/dashboard/mockData";

const statusOptions = ["New", "In Progress", "Resolved"];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Resolved: "bg-green-50 text-green-700",
};

export default function EnquiryManagement() {
  const [enquiries, setEnquiries] = useState(recentEnquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // Search and filter enquiries
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((enquiry) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        enquiry.name.toLowerCase().includes(searchValue) ||
        enquiry.email.toLowerCase().includes(searchValue) ||
        enquiry.subject.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        enquiry.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter]);

  // Calculate summary statistics
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter(
    (item) => item.status === "New"
  ).length;
  const inProgress = enquiries.filter(
    (item) => item.status === "In Progress"
  ).length;
  const resolved = enquiries.filter(
    (item) => item.status === "Resolved"
  ).length;

  // Update enquiry status
  const handleStatusChange = (id, newStatus) => {
    setEnquiries((prev) =>
      prev.map((enquiry) =>
        enquiry.id === id
          ? { ...enquiry, status: newStatus }
          : enquiry
      )
    );

    setSelectedEnquiry((prev) =>
      prev?.id === id
        ? { ...prev, status: newStatus }
        : prev
    );
  };

  const summaryCards = [
    {
      label: "Total Enquiries",
      value: totalEnquiries,
      icon: "lucide:inbox",
      color: "text-primary",
      background: "bg-primary/10",
    },
    {
      label: "New Enquiries",
      value: newEnquiries,
      icon: "lucide:message-square",
      color: "text-blue-700",
      background: "bg-blue-50",
    },
    {
      label: "In Progress",
      value: inProgress,
      icon: "lucide:clock",
      color: "text-amber-700",
      background: "bg-amber-50",
    },
    {
      label: "Resolved",
      value: resolved,
      icon: "lucide:check-circle",
      color: "text-green-700",
      background: "bg-green-50",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-secondary">
          Website Management
        </p>

        <h1 className="text-3xl font-semibold text-primary md:text-4xl">
          Enquiries
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-muted">
          Manage and respond to enquiries submitted by visitors.
        </p>
      </div>

      {/* Summary cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted">{card.label}</p>

              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.background} ${card.color}`}>
                <Icon icon={card.icon} width={21} />
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-semibold text-primary">
              {card.value}
            </h2>
          </div>
        ))}
      </section>

      {/* Enquiries table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-white">

        {/* Table heading and filters */}
        <div className="border-b border-border p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-primary">
              All Enquiries
            </h2>

            <p className="mt-1 text-sm text-muted">
              View and manage visitor enquiries.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative z-10 min-w-0 flex-1">
              <Icon
                icon="lucide:search"
                width={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email or subject..."
                autoComplete="off"
                className="relative z-10 w-full rounded-lg border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              />
            </div>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-secondary sm:w-40 sm:flex-none "
            >
              <option value="All">All statuses</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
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
              {filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="transition hover:bg-background/60"
                  >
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
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[enquiry.status]}`}>
                        {enquiry.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedEnquiry(enquiry)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-secondary"
                      >
                        View
                        <Icon icon="lucide:arrow-up-right" width={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <Icon
                      icon="lucide:inbox"
                      width={35}
                      className="mx-auto mb-3 text-muted"
                    />

                    <p className="text-sm font-medium text-foreground">
                      No enquiries found
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Try adjusting your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="border-t border-border px-6 py-4">
          <p className="text-xs text-muted">
            Showing {filteredEnquiries.length} of {totalEnquiries} enquiries
          </p>
        </div>
      </section>

      {/* Enquiry details modal */}
      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Enquiry details
                </p>

                <h2 id="enquiry-title" className="mt-2 text-2xl font-semibold text-primary">
                  {selectedEnquiry.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                aria-label="Close enquiry details"
                className="rounded-full p-2 text-muted transition hover:bg-background hover:text-primary"
              >
                <Icon icon="lucide:x" width={21} />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-xs text-muted">Email address</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedEnquiry.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Phone number</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedEnquiry.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Subject</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedEnquiry.subject}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Date received</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedEnquiry.date}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">Message</p>
                <p className="mt-2 rounded-xl bg-background p-4 text-sm leading-7 text-foreground">
                  {selectedEnquiry.message}
                </p>
              </div>

              <div>
                <label
                  htmlFor="enquiry-status"
                  className="text-sm font-semibold text-primary"
                >
                  Update enquiry status
                </label>

                <select
                  id="enquiry-status"
                  value={selectedEnquiry.status}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedEnquiry.id,
                      e.target.value
                    )
                  }
                  className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-secondary"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183525]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
