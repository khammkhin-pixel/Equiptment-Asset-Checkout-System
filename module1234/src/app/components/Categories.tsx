
"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import {
  Tags,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

interface Category {
  id: number;
  name: string;
  description: string;
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: "Electronics",
      description: "Electronic devices and accessories",
    },
    {
      id: 2,
      name: "Office Equipment",
      description: "Equipment used in the office",
    },
    {
      id: 3,
      name: "Furniture",
      description: "Office tables, chairs and cabinets",
    },
    {
      id: 4,
      name: "Stationery",
      description: "Daily office supplies",
    },
  ]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Open Add Modal
  function openAdd() {
    setEditId(null);
    setName("");
    setDescription("");
    setShowModal(true);
  }

  // Close Modal
  function closeModal() {
    setShowModal(false);
    setEditId(null);
    setName("");
    setDescription("");
  }

  // Add or Update Category
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter category name");
      return;
    }

    if (editId !== null) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editId
            ? {
                ...category,
                name: name.trim(),
                description: description.trim(),
              }
            : category
        )
      );
    } else {
      const newCategory: Category = {
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
      };

      setCategories((prev) => [...prev, newCategory]);
    }

    closeModal();
  }

  // Edit Category
  function handleEdit(category: Category) {
    setEditId(category.id);
    setName(category.name);
    setDescription(category.description);
    setShowModal(true);
  }

  // Delete Category
  function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmed) {
      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );
    }
  }

  // Search
  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(search.toLowerCase()) ||
      category.description.toLowerCase().includes(search.toLowerCase())
  );

  const withDescription = categories.filter(
    (category) => category.description.trim() !== ""
  ).length;

  const withoutDescription = categories.length - withDescription;

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="category-page">

          {/* Page Heading */}
          <div className="category-heading">
            <div>
             
              <h1>Categories</h1>

             
            </div>

            <button
              type="button"
              className="category-add-btn"
              onClick={openAdd}
            >
              <Plus size={18} />
              Add Category
            </button>
          </div>

          {/* Statistics Cards */}
          <section className="category-stats-grid">

            <div className="category-stat-card">
              <div className="category-stat-icon red">
                <Tags size={22} />
              </div>
              <div>
                <p>Total Categories</p>
                <h2>{categories.length}</h2>
              </div>
            </div>

            <div className="category-stat-card">
              <div className="category-stat-icon green">
                <Tags size={22} />
              </div>
              <div>
                <p>With Description</p>
                <h2>{withDescription}</h2>
              </div>
            </div>

            <div className="category-stat-card">
              <div className="category-stat-icon orange">
                <Tags size={22} />
              </div>
              <div>
                <p>Without Description</p>
                <h2>{withoutDescription}</h2>
              </div>
            </div>

            <div className="category-stat-card">
              <div className="category-stat-icon blue">
                <Search size={22} />
              </div>
              <div>
                <p>Search Results</p>
                <h2>{filteredCategories.length}</h2>
              </div>
            </div>

          </section>

          {/* Category Table */}
          <div className="category-card">

            <div className="category-table-heading">
              <div>
                <h2>Category List</h2>
              
              </div>

              <div className="category-search">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="category-table-wrapper">
              <table className="category-table">
                <thead>
                  <tr>
                    <th>Category ID</th>
                    <th>Category Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <tr key={category.id}>
                        <td>CAT-{String(category.id).padStart(3, "0")}</td>

                        <td>
                          <div className="category-name">
                            <div className="category-small-icon">
                              <Tags size={16} />
                            </div>
                            <strong>{category.name}</strong>
                          </div>
                        </td>

                        <td>{category.description || "—"}</td>

                        <td>
                          <div className="category-actions">
                            <button
                              type="button"
                              className="category-edit-btn"
                              onClick={() => handleEdit(category)}
                              title="Edit "
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              className="category-delete-btn"
                              onClick={() => handleDelete(category.id)}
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
                      <td colSpan={4} className="category-empty">
                        No categories found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="category-table-footer">
              Showing <strong>{filteredCategories.length}</strong> of{" "}
              <strong>{categories.length}</strong> category records
            </div>

          </div>

          {/* Add / Edit Modal */}
          {showModal && (
            <div
              className="category-modal-overlay"
              onClick={closeModal}
            >
              <div
                className="category-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="category-modal-header">
                  <div>
                    <h2>
                      {editId !== null
                        ? "Edit Category"
                        : "Add Category"}
                    </h2>
                    <p>Enter category information below.</p>
                  </div>

                  <button
                    type="button"
                    className="category-close-btn"
                    onClick={closeModal}
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="category-modal-body">

                    <div className="category-field">
                      <label>Category Name</label>
                      <input
                        type="text"
                        placeholder="Enter category name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="category-field">
                      <label>Description</label>
                      <textarea
                        placeholder="Enter category description"
                        rows={4}
                        value={description}
                        onChange={(e) =>
                          setDescription(e.target.value)
                        }
                      />
                    </div>

                  </div>

                  <div className="category-modal-footer">
                    <button
                      type="button"
                      className="category-cancel-btn"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="category-save-btn"
                    >
                      {editId !== null
                        ? "Update Category"
                        : "Save Category"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
