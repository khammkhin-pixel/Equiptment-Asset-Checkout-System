
"use client";
import { z } from "zod";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Users, Pencil, Trash2, Plus, Search, Building2 } from "lucide-react";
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

interface Department {
  id: number;
  name: string;
  leadName: string;
}
const departmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Department name is required")
    .min(2, "Department name must be at least 2 characters"),

  leadName: z
    .string()
    .trim()
    .min(1, "Lead name is required")
    .min(2, "Lead name must be at least 2 characters"),
});

export default function Departments() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [errors, setErrors] = useState<{
  name?: string;
  leadName?: string;
}>({});
  const [departments, setDepartments] = useState<Department[]>([
    { id: 1, name: "IT ", leadName: "John Smith" },
    { id: 2, name: "Human Resources", leadName: "Mary Johnson" },
    { id: 3, name: "Finance ", leadName: "David Lee" },
    { id: 4, name: "Engineering", leadName: "Sarah Brown" },
     { id: 5, name: "Marketing", leadName: "Alice" },
  ]);

  const [name, setName] = useState("");
  const [leadName, setLeadName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const result = departmentSchema.safeParse({
    name,
    leadName,
  });

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;

    setErrors({
      name: fieldErrors.name?.[0],
      leadName: fieldErrors.leadName?.[0],
    });

    return;
  }

  if (editId !== null) {
    setDepartments((prev) =>
      prev.map((department) =>
        department.id === editId
          ? {
              ...department,
              name: result.data.name,
              leadName: result.data.leadName,
            }
          : department
      )
    );
  } else {
    setDepartments((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: result.data.name,
        leadName: result.data.leadName,
      },
    ]);
  }

  setErrors({});
  closeModal();
};
 function handleEdit(dept: Department) {
  setEditId(dept.id);
  setName(dept.name);
  setLeadName(dept.leadName);
  setShowModal(true);
}
  function handleDelete(id: number) {
    if (window.confirm("Are you sure you want to delete this department?")) {
      setDepartments(departments.filter((dept) => dept.id !== id));
    }
  }

  function handleCancel() {
    setEditId(null);
    setName("");
    setLeadName("");
  }
  const [showModal, setShowModal] = useState(false);
  function openAdd() {
  setEditId(null);
  setName("");
  setLeadName("");
  setShowModal(true);
}
function closeModal() {
  setShowModal(false);
  setEditId(null);
  setName("");
  setLeadName("");
}

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(search.toLowerCase()) ||
      dept.leadName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <Sidebar />

{showModal && (
  <div className="dept-modal-overlay" onClick={closeModal}>
    <div
      className="dept-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="dept-modal-header">
        <div>
          <h2>
            {editId !== null ? "Edit Department" : "Add Department"}
          </h2>
          <p>Enter department information below.</p>
        </div>

        <button type="button" onClick={closeModal}>
          X
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="dept-modal-body">
          <div className="dept-field">
            <label>Department Name</label>
            <input
              type="text"
              placeholder="Enter department name"
              value={name}
            onChange={(e) => {
  setName(e.target.value);
  setErrors((prev) => ({ ...prev, name: undefined }));
}}
              required 
            />{errors.name && (
  <p className="text-red-500 text-sm mt-1">
    {errors.name}
  </p>
)}
          </div>

          <div className="dept-field">
            <label>Department Lead</label>
            <input
              type="text"
              placeholder="Enter lead name"
              value={leadName}
            onChange={(e) => {
  setLeadName(e.target.value);
  setErrors((prev) => ({ ...prev, leadName: undefined }));
}}
              required
            />{errors.leadName && (
  <p className="text-red-500 text-sm mt-1">
    {errors.leadName}
  </p>
)}
          </div>
        </div>

        <div className="dept-modal-footer">
          <button
            type="button"
            className="dept-cancel-btn"
            onClick={closeModal}
          >
            Cancel
          </button>

          <button type="submit" className="dept-save-btn">
            {editId !== null ? "Update Department" : "Save Department"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}


      <main className="main-content">
        <Navbar />

        <div className="dept-page">
          <div className="dept-heading">
            <div>
              <h1>Departments</h1>
            </div>
 <button className="primary-btn"  onClick={openAdd}>
  ＋
  Add Department
</button>
          </div>
  <section className="equipment-stats">
          <div className="equipment-stat">
            <div className="stat-icon red">
              <Building2 size={20} />
            </div>

            <div>
              <p>Total Department</p>
              <strong>{departments.length}</strong>
            </div>
          </div>
        </section>

        

          <div className="dept-card">
            <div className="dept-table-heading">
              <div>
                <h2>Department List</h2>
              </div>
<div className="table-search">⌕ 
              <input
              
                type="text"
                placeholder="Search department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              /></div>
            </div>

            <div className="dept-table-wrapper">
              <table className="dept-table">
                <thead>
                  <tr>
        
                    <th>Department Name</th>
                    <th>Department Lead</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredDepartments.length > 0 ? (
                    filteredDepartments.map((dept, index) => (
                      <tr key={dept.id}>
                       
                        <td><strong>{dept.name}</strong></td>
                        <td>{dept.leadName}</td>
                        <td>
                         <div className="category-actions">
                            <button
                              type="button"
                              className="category-edit-btn"
                              onClick={() => handleEdit(dept)}
                              title="Edit "
                            >
                              <Pencil size={16} />
                            </button>

                            <button
  onClick={() => setDeleteId(dept.id)}
  className="category-delete-btn"
  title="Delete "
>
  <Trash2 size={16} />
</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="dept-empty">
                        No departments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="dept-footer">
              Showing {filteredDepartments.length} of {departments.length} departments
            </p>
          </div>
        </div>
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
        Do you want to delete this department?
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
            setDepartments((prev) =>
              prev.filter((department) => department.id !== deleteId)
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
