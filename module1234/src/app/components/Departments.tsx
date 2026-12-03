
"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface Department {
  id: number;
  name: string;
  leadName: string;
}

export default function Departments() {
  const [departments, setDepartments] = useState<Department[]>([
    { id: 1, name: "IT Department", leadName: "John Smith" },
    { id: 2, name: "HR Department", leadName: "Mary Johnson" },
    { id: 3, name: "Finance Department", leadName: "David Lee" },
    { id: 4, name: "Marketing Department", leadName: "Sarah Brown" },
  ]);

  const [name, setName] = useState("");
  const [leadName, setLeadName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !leadName.trim()) return;

    if (editId !== null) {
      setDepartments(
        departments.map((dept) =>
          dept.id === editId
            ? { ...dept, name, leadName }
            : dept
        )
      );
      setEditId(null);
    } else {
      const newDepartment: Department = {
        id: Date.now(),
        name,
        leadName,
      };

      setDepartments([...departments, newDepartment]);
    }

    setName("");
    setLeadName("");
  }

  function handleEdit(dept: Department) {
    setEditId(dept.id);
    setName(dept.name);
    setLeadName(dept.leadName);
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

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(search.toLowerCase()) ||
      dept.leadName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="dept-page">
          <div className="dept-heading">
            <div>
              <h1>Departments</h1>
            </div>

            <span className="dept-total">
              Total: {departments.length}
            </span>
          </div>

          <div className="dept-card">
            <h2>
              {editId !== null ? "Edit Department" : "Add Department"}
            </h2>

            <form onSubmit={handleSubmit} className="dept-form">
              <div className="dept-field">
                <label>Department Name</label>
                <input
                  type="text"
                  placeholder="Enter department name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="dept-field">
                <label>Department Lead</label>
                <input
                  type="text"
                  placeholder="Enter lead name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  required
                />
              </div>

              <div className="dept-form-actions">
                <button type="submit" className="dept-add-btn">
                  {editId !== null ? "Update Department" : "+ Add Department"}
                </button>

                {editId !== null && (
                  <button
                    type="button"
                    className="dept-cancel-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="dept-card">
            <div className="dept-table-heading">
              <div>
                <h2>Department List</h2>
              </div>

              <input
                className="dept-search"
                type="text"
                placeholder="Search department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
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
                          <div className="dept-actions">
                            <button
                              className="dept-edit-btn"
                              onClick={() => handleEdit(dept)}
                            >
                              Edit
                            </button>

                            <button
                              className="dept-delete-btn"
                              onClick={() => handleDelete(dept.id)}
                            >
                              Delete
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
      </main>
    </div>
  );
}
