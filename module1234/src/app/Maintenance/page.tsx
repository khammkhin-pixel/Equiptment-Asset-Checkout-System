"use client";

import React, { useState } from "react";
import { z } from "zod";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import {
  Wrench,
  Plus,
  Pencil,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const maintenanceStatusSchema = z.enum(["In Progress", "Pending", "Completed"]);

const maintenanceSchema = z.object({
  equipment: z.string().trim().min(1, "Equipment name is required."),
  serialNumber: z.string().trim().min(1, "Serial number is required."),
  category: z.string().trim().min(1, "Category is required."),
  issue: z.string().trim().min(1, "Issue description is required."),
  reportedDate: z.string().trim().min(1, "Reported date is required."),
  status: maintenanceStatusSchema,
});

type MaintenanceFormInput = z.infer<typeof maintenanceSchema>;
type MaintenanceFormErrors = Partial<Record<keyof MaintenanceFormInput, string>>;

interface Maintenance extends MaintenanceFormInput {
  id: number;
}

const INITIAL_RECORDS: Maintenance[] = [
  {
    id: 1,
    equipment: "Canon EOS 250D",
    serialNumber: "EQ-2026-003",
    category: "Camera",
    issue: "Camera lens not working properly",
    reportedDate: "2026-12-01",
    status: "In Progress",
  },
  {
    id: 2,
    equipment: "Dell Latitude 5440",
    serialNumber: "EQ-2026-001",
    category: "Laptop",
    issue: "Battery replacement",
    reportedDate: "2026-12-02",
    status: "Pending",
  },
  {
    id: 3,
    equipment: "HP ProBook 450",
    serialNumber: "EQ-2026-002",
    category: "Laptop",
    issue: "Keyboard repair",
    reportedDate: "2026-11-28",
    status: "Completed",
  },
];

const EMPTY_ERRORS: MaintenanceFormErrors = {};

export default function MaintenancePage() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [records, setRecords] = useState<Maintenance[]>(INITIAL_RECORDS);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All Status");

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [equipment, setEquipment] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [category, setCategory] = useState("");
  const [issue, setIssue] = useState("");
  const [reportedDate, setReportedDate] = useState("");
  const [status, setStatus] = useState<Maintenance["status"]>("Pending");
  const [errors, setErrors] = useState<MaintenanceFormErrors>(EMPTY_ERRORS);

  function resetFormFields(nextDate = "") {
    setEditId(null);
    setEquipment("");
    setSerialNumber("");
    setCategory("");
    setIssue("");
    setReportedDate(nextDate);
    setStatus("Pending");
    setErrors(EMPTY_ERRORS);
  }

  function openAdd() {
    resetFormFields(new Date().toISOString().split("T")[0]);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    resetFormFields("");
  }

  function clearFieldError(field: keyof MaintenanceFormInput) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsed = maintenanceSchema.safeParse({
      equipment,
      serialNumber,
      category,
      issue,
      reportedDate,
      status,
    });

    if (!parsed.success) {
      const nextErrors: MaintenanceFormErrors = {};
      for (const item of parsed.error.issues) {
        const field = item.path[0] as keyof MaintenanceFormInput | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = item.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors(EMPTY_ERRORS);

    if (editId !== null) {
      setRecords((prev) =>
        prev.map((record) =>
          record.id === editId ? { ...record, ...parsed.data } : record
        )
      );
    } else {
      const newRecord: Maintenance = {
        id: Date.now(),
        ...parsed.data,
      };
      setRecords((prev) => [...prev, newRecord]);
    }

    closeModal();
  }

  function handleEdit(record: Maintenance) {
    setEditId(record.id);
    setEquipment(record.equipment);
    setSerialNumber(record.serialNumber);
    setCategory(record.category);
    setIssue(record.issue);
    setReportedDate(record.reportedDate);
    setStatus(record.status);
    setErrors(EMPTY_ERRORS);
    setShowModal(true);
  }

  function handleStatusChange(
    id: number,
    newStatus: Maintenance["status"]
  ) {
    const parsedStatus = maintenanceStatusSchema.safeParse(newStatus);
    if (!parsedStatus.success) return;

    setRecords((prev) =>
      prev.map((record) =>
        record.id === id ? { ...record, status: parsedStatus.data } : record
      )
    );
  }

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.equipment.toLowerCase().includes(search.toLowerCase()) ||
      record.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
      record.category.toLowerCase().includes(search.toLowerCase()) ||
      record.issue.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All Status" || record.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const inProgress = records.filter((r) => r.status === "In Progress").length;
  const pending = records.filter((r) => r.status === "Pending").length;
  const completed = records.filter((r) => r.status === "Completed").length;

  const statusBadgeClass = (st: Maintenance["status"]) => {
    if (st === "Completed")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (st === "In Progress")
      return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-rose-50 text-rose-700 border-rose-200";
  };

  return (
    <div className="min-h-screen bg-[#94a3b8] font-sans text-stone-800">
      <Sidebar />

      <div className="min-w-0 pr-4" style={{ marginLeft: "315px" }}>
        <Navbar />

        <main className="px-6 py-5">
          {/* Page Heading */}
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-[30px] font-bold tracking-tight text-stone-900">
                Maintenance
              </h1>
            </div>

            <button
              type="button"
              onClick={openAdd}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-red-900 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-red-800"
            >
              <Plus size={15} />
              Add Maintenance
            </button>
          </div>

          {/* 4 Stat Cards */}
          <section className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3.5 rounded-xl border border-stone-200/80 bg-white p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                <Wrench size={17} />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-500">
                  Total Records
                </p>
                <p className="mt-1 text-xl font-bold text-stone-900">
                  {records.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-stone-200/80 bg-white p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Clock size={17} />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-500">
                  In Progress
                </p>
                <p className="mt-1 text-xl font-bold text-amber-600">
                  {inProgress}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-stone-200/80 bg-white p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                <AlertTriangle size={17} />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-500">Pending</p>
                <p className="mt-1 text-xl font-bold text-sky-700">
                  {pending}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-stone-200/80 bg-white p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <CheckCircle size={17} />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-500">Completed</p>
                <p className="mt-1 text-xl font-bold text-emerald-700">
                  {completed}
                </p>
              </div>
            </div>
          </section>

          {/* Maintenance List Card */}
          <div className="rounded-xl border border-stone-200/80 bg-white">
            {/* Single-row Header: Title + Search + Status Filter */}
            <div className="flex items-center justify-between gap-4 border-b border-stone-100 px-5 py-3.5">
              <h2 className="shrink-0 text-sm font-semibold text-stone-900">
                Maintenance List
              </h2>

              <div className="flex shrink-0 items-center gap-2.5">
                <div className="table-search">
                  ⌕{" "}
                  <input
                    type="text"
                    placeholder="Search equipment..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="shrink-0 rounded-lg border border-stone-200 bg-white px-3 py-1 text-sm text-stone-700 focus:border-stone-300 focus:outline-none"
                >
                  <option>All Status</option>
                  <option>In Progress</option>
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="dept-table-wrapper">
              <table className="dept-table">
                <thead>
                  <tr>
                    <th className="px-5 py-2.5">Equipment</th>
                    <th className="px-5 py-2.5">Serial Number</th>
                    <th className="px-5 py-2.5">Issue</th>
                    <th className="px-5 py-2.5">Reported Date</th>
                    <th className="px-5 py-2.5">Status</th>
                    <th className="px-5 py-2.5">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-stone-100">
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((record) => (
                      <tr key={record.id} className="hover:bg-stone-50/60">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                            <div>
                              <p className="font-medium text-stone-900">
                                {record.equipment}
                              </p>
                              <p className="text-[11px] text-stone-400">
                                {record.category}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-3 font-mono text-xs text-stone-600">
                          {record.serialNumber}
                        </td>

                        <td className="px-5 py-3 text-stone-600">
                          {record.issue}
                        </td>

                        <td className="px-5 py-3 text-xs text-stone-500">
                          {record.reportedDate}
                        </td>

                        <td className="px-5 py-3">
                          <select
                            value={record.status}
                            onChange={(e) =>
                              handleStatusChange(
                                record.id,
                                e.target.value as Maintenance["status"]
                              )
                            }
                            className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium focus:outline-none ${statusBadgeClass(
                              record.status
                            )}`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>

                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          <div className="category-actions">
                            <button
                              type="button"
                              className="category-edit-btn"
                              onClick={() => handleEdit(record)}
                              title="Edit"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteId(record.id)}
                              className="category-delete-btn"
                              title="Delete Maintenance"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-8 text-center text-xs text-stone-400"
                      >
                        No maintenance records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-stone-100 px-5 py-2.5 text-xs text-stone-400">
              Showing {filteredRecords.length} of {records.length} maintenance
              records
            </div>
          </div>

          {/* Add / Edit Modal */}
          {showModal && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
              onClick={closeModal}
            >
              <div
                className="w-full max-w-md rounded-xl border border-stone-200 bg-white p-5 shadow-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-stone-900">
                      {editId !== null
                        ? "Edit Maintenance"
                        : "Add Maintenance"}
                    </h2>
                    <p className="text-xs text-stone-500">
                      Enter equipment maintenance information.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="cursor-pointer rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                  >
                    <X size={18} />
                  </button>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-3"
                >
                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-700">
                      Equipment Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter equipment name"
                      value={equipment}
                      onChange={(e) => {
                        setEquipment(e.target.value);
                        clearFieldError("equipment");
                      }}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${
                        errors.equipment
                          ? "border-red-500 focus:border-red-500"
                          : "border-stone-200 focus:border-stone-400"
                      }`}
                    />
                    {errors.equipment && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.equipment}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-700">
                      Serial Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter serial number"
                      value={serialNumber}
                      onChange={(e) => {
                        setSerialNumber(e.target.value);
                        clearFieldError("serialNumber");
                      }}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${
                        errors.serialNumber
                          ? "border-red-500 focus:border-red-500"
                          : "border-stone-200 focus:border-stone-400"
                      }`}
                    />
                    {errors.serialNumber && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.serialNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-700">
                      Category
                    </label>
                    <input
                      type="text"
                      placeholder="Enter category"
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        clearFieldError("category");
                      }}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${
                        errors.category
                          ? "border-red-500 focus:border-red-500"
                          : "border-stone-200 focus:border-stone-400"
                      }`}
                    />
                    {errors.category && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-700">
                      Issue Description
                    </label>
                    <textarea
                      placeholder="Describe the equipment issue"
                      value={issue}
                      onChange={(e) => {
                        setIssue(e.target.value);
                        clearFieldError("issue");
                      }}
                      rows={3}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${
                        errors.issue
                          ? "border-red-500 focus:border-red-500"
                          : "border-stone-200 focus:border-stone-400"
                      }`}
                    />
                    {errors.issue && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.issue}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-700">
                      Reported Date
                    </label>
                    <input
                      type="date"
                      value={reportedDate}
                      onChange={(e) => {
                        setReportedDate(e.target.value);
                        clearFieldError("reportedDate");
                      }}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${
                        errors.reportedDate
                          ? "border-red-500 focus:border-red-500"
                          : "border-stone-200 focus:border-stone-400"
                      }`}
                    />
                    {errors.reportedDate && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.reportedDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-700">
                      Maintenance Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => {
                        setStatus(e.target.value as Maintenance["status"]);
                        clearFieldError("status");
                      }}
                      className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:border-stone-400 focus:outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    {errors.status && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.status}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="cursor-pointer rounded-lg border border-stone-200 px-3.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="cursor-pointer rounded-lg bg-red-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-red-800"
                    >
                      {editId !== null
                        ? "Update Maintenance"
                        : "Save Maintenance"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <AlertDialog
            open={deleteId !== null}
            onOpenChange={(open) => {
              if (!open) setDeleteId(null);
            }}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  Do you want to delete this maintenance record? This action
                  cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>

                <AlertDialogAction
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => {
                    if (deleteId !== null) {
                      setRecords((prev) =>
                        prev.filter((record) => record.id !== deleteId)
                      );
                    }
                    setDeleteId(null);
                  }}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </main>
      </div>
    </div>
  );
}