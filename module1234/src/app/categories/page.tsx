"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import {
    LayoutGrid,
    ListChecks,
    Users,
    UserCheck,
    MonitorSpeaker,
    Settings,
    LogOut,
    Search,
    Plus,
    Pencil,
    X,
} from "lucide-react";

interface Category {
    id: number;
    name: string;
    description: string;
}

const STORAGE_KEY = "asset_system_categories";

const initialCategories: Category[] = [
    {
        id: 1,
        name: "Laptops",
        description: "Portable computers and notebooks",
    },
    {
        id: 2,
        name: "Monitors",
        description: "External displays and screens",
    },
    {
        id: 3,
        name: "Cables",
        description: "Power and connectivity cables",
    },
    {
        id: 4,
        name: "Audio Gear",
        description: "Microphones, speakers and headphones",
    },
];

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>(() => {
        if (typeof window === "undefined") return initialCategories;
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) return initialCategories;
        try {
            return JSON.parse(saved) as Category[];
        } catch {
            return initialCategories;
        }
    });

    const [searchQuery, setSearchQuery] = useState<string>("");

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [name, setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    }, [categories]);

    const filteredCategories = categories.filter(
        (category) =>
            category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            category.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleOpenAddModal = () => {
        setEditingCategory(null);
        setName("");
        setDescription("");
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (category: Category) => {
        setEditingCategory(category);
        setName(category.name);
        setDescription(category.description);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCategory(null);
        setName("");
        setDescription("");
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        if (editingCategory) {
            setCategories((prev) =>
                prev.map((cat) =>
                    cat.id === editingCategory.id
                        ? { ...cat, name: name.trim(), description: description.trim() }
                        : cat
                )
            );
        } else {
            const nextId =
                categories.length > 0
                    ? Math.max(...categories.map((c) => c.id)) + 1
                    : 1;
            const newCategory: Category = {
                id: nextId,
                name: name.trim(),
                description: description.trim(),
            };
            setCategories((prev) => [...prev, newCategory]);
        }

        handleCloseModal();
    };

    const handleDelete = (id: number) => {
        if (window.confirm("ဒီ Category ကို ဖျက်မှာ သေချာပါသလား?")) {
            setCategories((prev) => prev.filter((cat) => cat.id !== id));
        }
    };

    return (
        <div className="flex min-h-screen bg-[#f8f9fa] font-sans text-gray-800">
            <aside className="w-64 bg-[#7b2837] text-white flex flex-col justify-between shrink-0">
                <div>
                    <div className="p-6">
                        <div className="flex items-center gap-2 text-xl font-bold tracking-wide">
                            <span className="border-2 border-white rotate-45 w-3.5 h-3.5 inline-block mr-1"></span>
                            Equipment
                        </div>
                        <p className="text-xs text-rose-200 mt-1 ml-6">& Asset System</p>
                    </div>

                    <nav className="mt-4 px-3 space-y-1.5">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-100 hover:bg-[#913546] rounded-lg transition"
                        >
                            <LayoutGrid className="w-4 h-4" />
                            Dashboard
                        </Link>
                        <Link
                            href="/categories"
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium bg-[#9e3f50] text-white rounded-lg shadow-sm"
                        >
                            <ListChecks className="w-4 h-4" />
                            Categories
                        </Link>
                        <Link
                            href="/departments"
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-100 hover:bg-[#913546] rounded-lg transition"
                        >
                            <Users className="w-4 h-4" />
                            Departments
                        </Link>
                        <Link
                            href="/staff"
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-100 hover:bg-[#913546] rounded-lg transition"
                        >
                            <UserCheck className="w-4 h-4" />
                            Staff / Borrowers
                        </Link>
                        <Link
                            href="/equipment-loans"
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-100 hover:bg-[#913546] rounded-lg transition"
                        >
                            <MonitorSpeaker className="w-4 h-4" />
                            Equipment & Loans
                        </Link>
                    </nav>
                </div>

                <div className="p-4 border-t border-[#8e3343] space-y-1">
                    <a
                        href="#"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-rose-100 hover:bg-[#913546] rounded-lg transition"
                    >
                        <Settings className="w-4 h-4" />
                        Settings
                    </a>
                    <a
                        href="#"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-rose-100 hover:bg-[#913546] rounded-lg transition"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </a>
                </div>
            </aside>
            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
                    <div className="relative w-72">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-100 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7b2837]/30"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#7b2837] text-white flex items-center justify-center font-semibold text-sm">
                            A
                        </div>
                        <div className="text-sm leading-tight">
                            <p className="font-semibold text-gray-800">Admin</p>
                            <p className="text-xs text-gray-400">Administrator</p>
                        </div>
                    </div>
                </header>

                <main className="p-8 max-w-6xl w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <p className="text-xs text-gray-400 mb-1">
                                Dashboard / Categories
                            </p>
                            <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
                            <p className="text-sm text-gray-500 mt-0.5">
                                Manage equipment categories and classifications.
                            </p>
                        </div>

                        <button
                            onClick={handleOpenAddModal}
                            className="inline-flex items-center gap-2 bg-[#7b2837] hover:bg-[#641f2c] text-white text-sm font-medium px-4 py-2.5 rounded-lg shadow-sm transition cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                            Add Category
                        </button>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl p-5 w-60 shadow-2xs mb-8 flex items-center gap-4">
                        <div className="w-11 h-11 rounded-lg bg-rose-50 text-[#7b2837] flex items-center justify-center">
                            <ListChecks className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium">
                                Total Categories
                            </p>
                            <p className="text-2xl font-bold text-gray-900 mt-0.5">
                                {categories.length}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl shadow-2xs overflow-hidden">
                        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100">
                            <div>
                                <h2 className="text-base font-bold text-gray-900">
                                    Category List
                                </h2>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    View and manage all registered categories
                                </p>
                            </div>

                            <div className="relative w-full sm:w-64">
                                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search categories..."
                                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#7b2837]"
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50/70 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        <th className="py-3.5 px-6 w-20">ID</th>
                                        <th className="py-3.5 px-6 w-64">Category Name</th>
                                        <th className="py-3.5 px-6">Description</th>
                                        <th className="py-3.5 px-6 w-32 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm">
                                    {filteredCategories.length > 0 ? (
                                        filteredCategories.map((category) => (
                                            <tr
                                                key={category.id}
                                                className="hover:bg-gray-50/80 transition"
                                            >
                                                <td className="py-4 px-6 text-gray-600 font-medium">
                                                    {category.id}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <span className="w-8 h-8 rounded-md bg-rose-50 text-[#7b2837] flex items-center justify-center shrink-0">
                                                            <ListChecks className="w-4 h-4" />
                                                        </span>
                                                        <span className="font-medium text-gray-800">
                                                            {category.name}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-gray-600">
                                                    {category.description}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <button
                                                            onClick={() => handleOpenEditModal(category)}
                                                            title="Edit"
                                                            className="p-1.5 text-[#7b2837] hover:bg-rose-50 rounded-md transition cursor-pointer"
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(category.id)}
                                                            title="Delete"
                                                            className="p-1.5 text-[#7b2837] hover:bg-rose-50 rounded-md transition cursor-pointer"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="py-10 text-center text-gray-400 text-sm"
                                            >
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-900">
                                {editingCategory ? "Edit Category" : "Add New Category"}
                            </h3>
                            <button
                                onClick={handleCloseModal}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Category Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g., Cameras, Projectors"
                                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#7b2837]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    rows={3}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Enter brief description of this category..."
                                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#7b2837]"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium bg-[#7b2837] hover:bg-[#641f2c] text-white rounded-lg transition cursor-pointer"
                                >
                                    {editingCategory ? "Update Category" : "Save Category"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}