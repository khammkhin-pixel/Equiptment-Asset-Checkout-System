"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Users, Pencil, Trash2, Plus, Search } from "lucide-react";
import { staffSchema } from "@/lib/staffSchema";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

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

type Department = {
  id: number;
  name: string;
};

type Staff = {
  id: number;
  fullName: string;
  email: string;
  departmentId: number;
};

const departments: Department[] = [
  { id: 1, name: "Engineering" },
  { id: 2, name: "Human Resources" },
  { id: 3, name: "Finance" },
  { id: 4, name: "Marketing" },
];

const initialStaff: Staff[] = [
  {
    id: 1,
    fullName: "Aisha",
    email: "aisha@gmail.com",
    departmentId: 2,
  },
  {
    id: 2,
    fullName: "John",
    email: "john@gmail.com",
    departmentId: 1,
  },
  {
    id: 3,
    fullName: "Sultana",
    email: "sultana@gmail.com",
    departmentId: 3,
  },
  {
    id: 4,
    fullName: "Mary",
    email: "mary@gmail.com",
    departmentId: 4,
  },
  {
    id: 5,
    fullName: "David",
    email: "david@gmail.com",
    departmentId: 1,
  },
];

const emptyForm = {
  fullName: "",
  email: "",
  departmentId: "",
};

export default function StaffPage() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  // Zod validation errors
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    departmentId?: string;
  }>({});

  // Search staff
  const filteredStaff = useMemo(() => {
    const query = search.toLowerCase();

    return staff.filter((member) => {
      const department = departments.find(
        (d) => d.id === member.departmentId
      );

      return (
        member.fullName.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        department?.name.toLowerCase().includes(query)
      );
    });
  }, [staff, search]);

  // Open Add Staff form
  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setModal(true);
  }

  // Open Edit Staff form
  function openEdit(member: Staff) {
    setEditingId(member.id);

    setForm({
      fullName: member.fullName,
      email: member.email,
      departmentId: String(member.departmentId),
    });

    setErrors({});
    setModal(true);
  }

  // Save Staff with Zod validation
  function saveStaff(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Validate form data using Zod
    const result = staffSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        fullName: fieldErrors.fullName?.[0],
        email: fieldErrors.email?.[0],
        departmentId: fieldErrors.departmentId?.[0],
      });

      return;
    }

    // Clear errors if validation succeeds
    setErrors({});

    const staffData: Staff = {
      id:
        editingId !== null
          ? editingId
          : Math.max(0, ...staff.map((x) => x.id)) + 1,

      fullName: result.data.fullName,
      email: result.data.email,
      departmentId: Number(result.data.departmentId),
    };

    // Update existing staff
    if (editingId !== null) {
      setStaff((prev) =>
        prev.map((x) =>
          x.id === editingId ? staffData : x
        )
      );
    } else {
      // Add new staff
      setStaff((prev) => [staffData, ...prev]);
    }

    setModal(false);
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  // Delete Staff
  function deleteStaff(id: number) {
    if (
      window.confirm(
        "Are you sure you want to delete this staff member?"
      )
    ) {
      setStaff((prev) => prev.filter((x) => x.id !== id));
    }
  }

  // Close modal
  function closeModal() {
    setModal(false);
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        {/* Page Heading */}
        <div className="equipment-heading">
          <div>
            <h1 className="page-title">Staff / Borrowers</h1>
          </div>

          <button className="primary-btn" onClick={openAdd}>
            ＋
            Add Staff
          </button>
        </div>

        {/* Staff Statistics */}
        <section className="equipment-stats">
          <div className="equipment-stat">
            <div className="stat-icon red">
              <Users size={20} />
            </div>

            <div>
              <p>Total Staff</p>
              <strong>{staff.length}</strong>
            </div>
          </div>
        </section>

        {/* Staff Table */}
        <section className="equipment-panel">
          <div className="panel-top">
            <div>
              <h2>Staff List</h2>
              <p>View and manage all registered staff members.</p>
            </div>

            <div className="table-tools">
              <div className="table-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search staff..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="table-wrap">
            <table className="equipment-table">
              <thead>
                <tr>
                  <th>Staff ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStaff.map((member) => {
                  const department = departments.find(
                    (d) => d.id === member.departmentId
                  );

                  return (
                    <tr key={member.id}>
                      <td>
                        STF-{String(member.id).padStart(3, "0")}
                      </td>

                      <td>
                        <strong>{member.fullName}</strong>
                      </td>

                      <td>{member.email}</td>

                      <td>{department?.name || "Unknown"}</td>

                      <td>
                        <div className="category-actions">
                          <button
                            type="button"
                            className="category-edit-btn"
                            onClick={() => openEdit(member)}
                            title="Edit Staff"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteId(member.id)}
                            className="category-delete-btn"
                            title="Delete Staff"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredStaff.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty-row">
                      No staff members found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            Showing <strong>{filteredStaff.length}</strong> of{" "}
            <strong>{staff.length}</strong> staff records
          </div>
        </section>

        {/* Add / Edit Modal */}
        {modal && (
          <div
            className="modal-backdrop"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                closeModal();
              }
            }}
          >
            <form
              className="equipment-modal"
              onSubmit={saveStaff}
              noValidate
            >
              <div className="modal-heading">
                <div>
                  <h2>
                    {editingId === null
                      ? "Add New Staff"
                      : "Edit Staff"}
                  </h2>

                  <p>Enter the staff information below.</p>
                </div>

                <button
                  type="button"
                  className="close-modal"
                  onClick={closeModal}
                >
                  ×
                </button>
              </div>

              {/* Full Name */}
              <label>
                Full Name

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter staff full name"
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      fullName: e.target.value,
                    });

                    setErrors((prev) => ({
                      ...prev,
                      fullName: undefined,
                    }));
                  }}
                />

                {errors.fullName && (
                  <p className="field-error">
                    {errors.fullName}
                  </p>
                )}
              </label>

              {/* Email */}
              <label>
                Email

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      email: e.target.value,
                    });

                    setErrors((prev) => ({
                      ...prev,
                      email: undefined,
                    }));
                  }}
                />

                {errors.email && (
                  <p className="field-error">
                    {errors.email}
                  </p>
                )}
              </label>

              {/* Department */}
              <label>
                Department

                <select
                  name="departmentId"
                  value={form.departmentId}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      departmentId: e.target.value,
                    });

                    setErrors((prev) => ({
                      ...prev,
                      departmentId: undefined,
                    }));
                  }}
                >
                  <option value="">Select Department</option>

                  {departments.map((department) => (
                    <option
                      key={department.id}
                      value={department.id}
                    >
                      {department.name}
                    </option>
                  ))}
                </select>

                {errors.departmentId && (
                  <p className="field-error">
                    {errors.departmentId}
                  </p>
                )}
              </label>

              {/* Modal Buttons */}
              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId === null
                    ? "Add Staff"
                    : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog
          open={deleteId !== null}
          onOpenChange={(open) => {
            if (!open) setDeleteId(null);
          }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Are you sure?
              </AlertDialogTitle>

              <AlertDialogDescription>
                Do you want to delete this staff member?
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>
                Cancel
              </AlertDialogCancel>

              <AlertDialogAction
                className="bg-red-600 hover:bg-red-700"
                onClick={() => {
                  if (deleteId !== null) {
                    setStaff((prev) =>
                      prev.filter(
                        (member) => member.id !== deleteId
                      )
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
  );
}
