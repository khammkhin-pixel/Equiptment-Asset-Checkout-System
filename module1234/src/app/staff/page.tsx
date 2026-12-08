"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Users, Pencil, Trash2, Plus, Search } from "lucide-react";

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

// Sample departments for the dropdown
const departments: Department[] = [
  { id: 1, name: "Engineering" },
  { id: 2, name: "Human Resources" },
  { id: 3, name: "Finance" },
  { id: 4, name: "Marketing" },
];

// Sample staff records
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

    setModal(true);
  }

  // Save Staff
  function saveStaff(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const staffData: Staff = {
      id:
        editingId !== null
          ? editingId
          : Math.max(0, ...staff.map((x) => x.id)) + 1,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      departmentId: Number(form.departmentId),
    };

    if (editingId !== null) {
      setStaff((prev) =>
        prev.map((x) =>
          x.id === editingId ? staffData : x
        )
      );
    } else {
      setStaff((prev) => [staffData, ...prev]);
    }

    setModal(false);
    setForm(emptyForm);
    setEditingId(null);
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

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        {/* Page Heading */}
        <div className="equipment-heading">
          <div>
            {/* <div className="breadcrumb">
              Dashboard <span>/</span> Staff / Borrowers
            </div> */}

            <h1 className="page-title">Staff / Borrowers</h1>

            {/* <p className="page-description">
              Manage your office staff members and departments.
            </p> */}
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
                              title="Edit "
                            >
                              <Pencil size={16} />
                            </button>

                           <button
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
                setModal(false);
              }
            }}
          >
            <form
              className="equipment-modal"
              onSubmit={saveStaff}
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
                  onClick={() => setModal(false)}
                >
                  ×
                </button>
              </div>

              <label>
                Full Name

                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Enter staff full name"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      fullName: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Email

                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Department

                <select
                  required
                  value={form.departmentId}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      departmentId: e.target.value,
                    })
                  }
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
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setModal(false)}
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
              prev.filter((member) => member.id !== deleteId)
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