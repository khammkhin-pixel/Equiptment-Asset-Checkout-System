"use client";

import { useState } from "react";
import { z } from "zod";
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

interface Category {
  id: number;
  name: string;
  description: string;
}

<<<<<<< Updated upstream
const baseCategorySchema = z.object({
=======
// Zod Validation Schema
const categorySchema = z.object({
>>>>>>> Stashed changes
  name: z
    .string()
    .trim()
    .min(1, "Category name is required.")
    .min(2, "Category name must be at least 2 characters.")
    .max(50, "Category name must be 50 characters or less."),
  description: z
    .string()
    .trim()
    .max(200, "Description must be 200 characters or less."),
});

<<<<<<< Updated upstream
// Duplicate Category Name စစ်ဆေးရန် Schema Generator
function createCategorySchema(
  existingCategories: Category[],
  editId: number | null
) {
  return baseCategorySchema.superRefine((data, ctx) => {
    const normalizedInput = data.name.toLowerCase();

    const isDuplicate = existingCategories.some(
      (category) =>
        category.id !== editId &&
        category.name.trim().toLowerCase() === normalizedInput
    );

    if (isDuplicate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["name"],
        message: "This category name already exists.",
      });
    }
  });
}

type CategoryFormData = z.infer<typeof baseCategorySchema>;
=======
type CategoryFormData = z.infer<typeof categorySchema>;
>>>>>>> Stashed changes
type FormErrors = Partial<Record<keyof CategoryFormData, string>>;

export default function Categories() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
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
  const [errors, setErrors] = useState<FormErrors>({});
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Open Add Modal
  function openAdd() {
    setEditId(null);
    setName("");
    setDescription("");
    setErrors({});
    setShowModal(true);
  }

  // Close Modal
  function closeModal() {
    setShowModal(false);
    setEditId(null);
    setName("");
    setDescription("");
    setErrors({});
  }

  // Add or Update Category with Zod Validation
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

<<<<<<< Updated upstream
    const categorySchema = createCategorySchema(categories, editId);
=======
>>>>>>> Stashed changes
    const result = categorySchema.safeParse({
      name,
      description,
    });

    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof CategoryFormData | undefined;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    const validatedData = result.data;

    if (editId !== null) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editId
            ? {
<<<<<<< Updated upstream
                ...category,
                name: validatedData.name,
                description: validatedData.description,
              }
=======
              ...category,
              name: validatedData.name,
              description: validatedData.description,
            }
>>>>>>> Stashed changes
            : category
        )
      );
    } else {
      const newCategory: Category = {
        id: Date.now(),
        name: validatedData.name,
        description: validatedData.description,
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
    setErrors({});
    setShowModal(true);
  }

  // Search
  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(search.toLowerCase()) ||
      category.description.toLowerCase().includes(search.toLowerCase())
  );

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
                              title="Edit"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteId(category.id)}
                              className="category-delete-btn"
                              title="Delete"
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
            <div className="category-modal-overlay" onClick={closeModal}>
              <div
                className="category-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="category-modal-header">
                  <div>
                    <h2>
                      {editId !== null ? "Edit Category" : "Add Category"}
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

                <form onSubmit={handleSubmit} noValidate>
                  <div className="category-modal-body">
                    <div className="category-field">
                      <label htmlFor="category-name">Category Name</label>
                      <input
                        id="category-name"
                        type="text"
                        placeholder="Enter category name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="category-field">
                      <label htmlFor="category-description">Description</label>
                      <textarea
                        id="category-description"
                        placeholder="Enter category description"
                        rows={4}
                        value={description}
                        onChange={(e) => {
                          setDescription(e.target.value);
                          if (errors.description) {
                            setErrors((prev) => ({
                              ...prev,
                              description: undefined,
                            }));
                          }
                        }}
                        aria-invalid={!!errors.description}
                      />
                      {errors.description && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.description}
                        </p>
                      )}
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

                    <button type="submit" className="category-save-btn">
                      {editId !== null ? "Update Category" : "Save Category"}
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
                  Do you want to delete this category? This action cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>

                <AlertDialogAction
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => {
                    if (deleteId !== null) {
                      setCategories((prev) =>
                        prev.filter((item) => item.id !== deleteId)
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
        </div>
      </main>
    </div>
  );
}