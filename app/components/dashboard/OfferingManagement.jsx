
"use client";

import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { offerings as initialOfferings } from "@/lib/dashboard/mockData";

const statusOptions = ["Active", "Draft", "Inactive"];

const categoryOptions = [
  "Accommodation",
  "Dining",
  "Wellness",
  "Activities",
  "Events",
];

const statusStyles = {
  Active: "bg-green-50 text-green-700",
  Draft: "bg-amber-50 text-amber-700",
  Inactive: "bg-gray-100 text-gray-600",
};

const emptyForm = {
  name: "",
  category: "Accommodation",
  description: "",
  status: "Draft",
  image: "",
};

export default function OfferingManagement() {
  const [items, setItems] = useState(initialOfferings);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingOffering, setEditingOffering] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Search and filter offerings
  const filteredOfferings = useMemo(() => {
    return items.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(searchValue) ||
        item.description.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" ||
        item.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, search, categoryFilter, statusFilter]);

  // Summary statistics
  const totalOfferings = items.length;

  const activeOfferings = items.filter(
    (item) => item.status === "Active"
  ).length;

  const draftOfferings = items.filter(
    (item) => item.status === "Draft"
  ).length;

  const inactiveOfferings = items.filter(
    (item) => item.status === "Inactive"
  ).length;

  const summaryCards = [
    {
      label: "Total Offerings",
      value: totalOfferings,
      icon: "lucide:layers",
      color: "text-primary",
      background: "bg-primary/10",
    },
    {
      label: "Active",
      value: activeOfferings,
      icon: "lucide:check-circle",
      color: "text-green-700",
      background: "bg-green-50",
    },
    {
      label: "Draft",
      value: draftOfferings,
      icon: "lucide:file-edit",
      color: "text-amber-700",
      background: "bg-amber-50",
    },
    {
      label: "Inactive",
      value: inactiveOfferings,
      icon: "lucide:eye-off",
      color: "text-gray-600",
      background: "bg-gray-100",
    },
  ];

  // Open modal for a new offering
  const handleAddOffering = () => {
    setEditingOffering(null);
    setFormData({ ...emptyForm });
    setShowModal(true);
  };

  // Open modal for editing
  const handleEditOffering = (offering) => {
    setEditingOffering(offering);
    setFormData({
      name: offering.name,
      category: offering.category,
      description: offering.description,
      status: offering.status,
      image: offering.image || "",
    });
    setShowModal(true);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save new or edited offering
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingOffering) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingOffering.id
            ? { ...item, ...formData }
            : item
        )
      );
    } else {
      const newOffering = {
        id: Date.now(),
        ...formData,
        dateCreated: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setItems((prev) => [newOffering, ...prev]);
    }

    setShowModal(false);
    setEditingOffering(null);
    setFormData({ ...emptyForm });
  };

  // Delete offering
  const handleDeleteOffering = () => {
    if (!deleteTarget) return;

    setItems((prev) =>
      prev.filter((item) => item.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
  };

  // Update offering status
  const handleStatusChange = (id, newStatus) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
      )
    );
  };

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-secondary">
            Website Management
          </p>

          <h1 className="text-3xl font-semibold text-primary md:text-4xl">
            Offerings
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-muted">
            Create, update and manage the experiences displayed on your website.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddOffering}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#183525]"
        >
          <Icon icon="lucide:plus" width={19} />
          Add Offering
        </button>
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

      {/* Offerings table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-white">

        {/* Table heading and filters */}
        <div className="border-b border-border p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-primary">
              All Offerings
            </h2>

            <p className="mt-1 text-sm text-muted">
              View and manage your website offerings.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* Search */}
            <div className="relative min-w-0 flex-1">
              <Icon
                icon="lucide:search"
                width={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search offerings..."
                autoComplete="off"
                className="w-full rounded-lg border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              />
            </div>

            {/* Category filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-secondary sm:w-40"
            >
              <option value="All">All categories</option>

              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-secondary sm:w-36"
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
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-background">
              <tr className="text-xs uppercase tracking-wider text-muted">
                <th className="px-6 py-4 font-semibold">Offering</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Date Created</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredOfferings.length > 0 ? (
                filteredOfferings.map((offering) => (
                  <tr
                    key={offering.id}
                    className="transition hover:bg-background/60"
                  >
                    {/* Offering */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {offering.image ? (
                          <img
                            src={offering.image}
                            alt={offering.name}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon icon="lucide:trees" width={22} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">
                            {offering.name}
                          </p>

                          <p className="mt-1 max-w-xs truncate text-xs text-muted">
                            {offering.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4 text-sm text-foreground">
                      {offering.category}
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-sm text-muted">
                      {offering.dateCreated}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[offering.status]}`}>
                        {offering.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <button
                          type="button"
                          onClick={() => handleEditOffering(offering)}
                          title="Edit offering"
                          aria-label={`Edit ${offering.name}`}
                          className="rounded-lg p-2 text-primary transition hover:bg-primary/10"
                        >
                          <Icon icon="lucide:pencil" width={18} />
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(offering)}
                          title="Delete offering"
                          aria-label={`Delete ${offering.name}`}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                        >
                          <Icon icon="lucide:trash-2" width={18} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <Icon
                      icon="lucide:layers"
                      width={35}
                      className="mx-auto mb-3 text-muted"
                    />

                    <p className="text-sm font-medium text-foreground">
                      No offerings found
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Try adjusting your search or filters.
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
            Showing {filteredOfferings.length} of {totalOfferings} offerings
          </p>
        </div>
      </section>

      {/* Add/Edit offering modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="offering-modal-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Offering management
                </p>

                <h2
                  id="offering-modal-title"
                  className="mt-2 text-2xl font-semibold text-primary"
                >
                  {editingOffering ? "Edit Offering" : "Add New Offering"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
                className="rounded-full p-2 text-muted transition hover:bg-background hover:text-primary"
              >
                <Icon icon="lucide:x" width={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Offering name */}
              <div>
                <label
                  htmlFor="offering-name"
                  className="text-sm font-semibold text-primary"
                >
                  Offering Name
                </label>

                <input
                  id="offering-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter offering name"
                  className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-secondary"
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="offering-category"
                  className="text-sm font-semibold text-primary"
                >
                  Category
                </label>

                <select
                  id="offering-category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-secondary"
                >
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="offering-description"
                  className="text-sm font-semibold text-primary"
                >
                  Description
                </label>

                <textarea
                  id="offering-description"
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe this offering..."
                  className="mt-2 w-full resize-y rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-secondary"
                />
              </div>

              {/* Image URL */}
              <div>
                <label
                  htmlFor="offering-image"
                  className="text-sm font-semibold text-primary"
                >
                  Image URL
                </label>

                <input
                  id="offering-image"
                  name="image"
                  type="url"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-secondary"
                />
              </div>

              {/* Status */}
              <div>
                <label
                  htmlFor="offering-status"
                  className="text-sm font-semibold text-primary"
                >
                  Status
                </label>

                <select
                  id="offering-status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-secondary"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Form actions */}
              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-background"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183525]"
                >
                  {editingOffering ? "Save Changes" : "Create Offering"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-offering-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Icon icon="lucide:trash-2" width={23} />
            </div>

            <h2
              id="delete-offering-title"
              className="text-xl font-semibold text-primary"
            >
              Delete Offering?
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-background"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteOffering}
                className="rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Offering
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
