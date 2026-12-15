
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    X,
    Layers,
    Image,
    Code,
    Video,
    MessageSquare,
    Mic,
    Brain,
    BriefcaseBusiness,
    Palette,
} from "lucide-react";
import {
    createCategory,
    deleteCategory,
    getCategories,
    updateCategory,
} from "../../services/categoryService";
import { toast } from "sonner";

const initialCategories = [
    {
        id: 1,
        name: "AI Chatbot",
        slug: "ai-chatbot",
        description: "AI assistants and conversational platforms.",
        tools: 120,
        status: "Active",
        icon: "MessageSquare",
    },
    {
        id: 2,
        name: "AI Image Generation",
        slug: "ai-image-generation",
        description: "Tools for generating and editing AI images.",
        tools: 85,
        status: "Active",
        icon: "Image",
    },
    {
        id: 3,
        name: "AI Coding",
        slug: "ai-coding",
        description: "AI-powered coding and development assistants.",
        tools: 65,
        status: "Active",
        icon: "Code",
    },
    {
        id: 4,
        name: "AI Video",
        slug: "ai-video",
        description: "AI video generation and editing platforms.",
        tools: 50,
        status: "Active",
        icon: "Video",
    },
    {
        id: 5,
        name: "AI Audio",
        slug: "ai-audio",
        description: "AI voice, music and audio generation tools.",
        tools: 42,
        status: "Active",
        icon: "Mic",
    },
    {
        id: 6,
        name: "AI Research",
        slug: "ai-research",
        description: "Research, analysis and knowledge discovery tools.",
        tools: 35,
        status: "Active",
        icon: "Brain",
    },
    {
        id: 7,
        name: "AI Business",
        slug: "ai-business",
        description: "AI tools for business productivity and operations.",
        tools: 28,
        status: "Inactive",
        icon: "BriefcaseBusiness",
    },
    {
        id: 8,
        name: "AI Design",
        slug: "ai-design",
        description: "Creative design and graphic generation tools.",
        tools: 24,
        status: "Active",
        icon: "Palette",
    },
];

const iconOptions = [
    "MessageSquare",
    "Image",
    "Code",
    "Video",
    "Mic",
    "Brain",
    "BriefcaseBusiness",
    "Palette",
    "Layers",
];

const iconMap = {
    MessageSquare,
    Image,
    Code,
    Video,
    Mic,
    Brain,
    BriefcaseBusiness,
    Palette,
    Layers,
};

const emptyForm = {
    name: "",
    slug: "",
    description: "",
    icon: "Layers",
    status: "Active",
};

const mapCategory = (category) => ({
    ...category,
    id: category._id || category.id,
    status: category.status?.toLowerCase() === "active" ? "Active" : "Inactive",
    tools: Number(category.tools || 0),
});

export default function CategoriesPage() {
    const [categories, setCategories] = useState(initialCategories);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(emptyForm);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const loadCategories = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const result = await getCategories();
            setCategories((result.categories || []).map(mapCategory));
        } catch (err) {
            setError(err.message || "Failed to load categories.");
            toast.error(err.message || "Failed to load categories.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadCategories();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [loadCategories]);

    const filteredCategories = categories.filter((category) => {
        const matchesSearch =
            category.name.toLowerCase().includes(search.toLowerCase()) ||
            category.description.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || category.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const activeCount = categories.filter(
        (category) => category.status === "Active"
    ).length;

    const totalTools = categories.reduce(
        (total, category) => total + category.tools,
        0
    );

    const openAddModal = () => {
        setEditingId(null);
        setFormData(emptyForm);
        setShowModal(true);
    };

    const openEditModal = (category) => {
        setEditingId(category.id);
        setFormData({
            name: category.name,
            slug: category.slug,
            description: category.description,
            icon: category.icon,
            status: category.status,
        });
        setShowModal(true);
    };

    const handleNameChange = (value) => {
        const slug = value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        setFormData((prev) => ({
            ...prev,
            name: value,
            slug: editingId ? prev.slug : slug,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();



        const duplicate = categories.some(
            (category) =>
                category.slug === formData.slug &&
                category.id !== editingId
        );

        if (duplicate) {
            setError("This category slug already exists.");
            toast.error("This category slug already exists.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const payload = {
                name: formData.name.trim(),
                slug: formData.slug.trim().toLowerCase(),
                description: formData.description.trim(),
                icon: formData.icon,
                status: formData.status.toLowerCase(),
            };

            if (editingId) {
                await updateCategory(editingId, payload);
                toast.success("Category updated successfully.");
            } else {
                await createCategory(payload);
                toast.success("Category created successfully.");
            }

            await loadCategories();
            setShowModal(false);
            setFormData(emptyForm);
            setEditingId(null);
        } catch (err) {
            setError(err.message || "Failed to save category.");
            toast.error(err.message || "Failed to save category.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure? Deleting a category may affect its associated tools.")) {
            return;
        }

        try {
            setError("");
            await deleteCategory(id);
            await loadCategories();
        } catch (err) {
            setError(err.message || "Failed to delete category.");
            toast.error(err.message || "Failed to delete category.");
        }
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Categories Management
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Organize and manage AI tool categories.
                    </p>
                </div>

                <button
                    onClick={openAddModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                >
                    <Plus size={18} />
                    Add Category
                </button>
            </div>

            {error && (
                <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <span>{error}</span>
                    <button
                        type="button"
                        onClick={loadCategories}
                        className="font-semibold text-purple-600 hover:text-purple-700"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Total Categories</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        {categories.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Active Categories</p>
                    <h2 className="mt-2 text-2xl font-bold text-green-600">
                        {activeCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Tools Across Categories</p>
                    <h2 className="mt-2 text-2xl font-bold text-purple-600">
                        {totalTools}
                    </h2>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search categories..."
                        className={`${inputClass} pl-10`}
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className={`${inputClass} sm:w-48`}
                >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            {/* Category Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredCategories.map((category) => {
                    const Icon = iconMap[category.icon] || Layers;

                    return (
                        <div
                            key={category.id}
                            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                    <Icon size={23} />
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${category.status === "Active"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-slate-100 text-slate-600"
                                        }`}
                                >
                                    {category.status}
                                </span>
                            </div>

                            <h3 className="mt-5 font-semibold text-slate-900">
                                {category.name}
                            </h3>

                            <p className="mt-2 min-h-10 text-sm text-slate-500">
                                {category.description}
                            </p>

                            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                                <div>
                                    <p className="text-xs text-slate-400">Listed tools</p>
                                    <p className="mt-1 font-bold text-slate-900">
                                        {category.tools}
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => openEditModal(category)}
                                        title="Edit category"
                                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-purple-50 hover:text-purple-600"
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        onClick={() => handleDelete(category.id)}
                                        title="Delete category"
                                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredCategories.length === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center text-slate-500">
                    No categories found.
                </div>
            )}

            {/* Add / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">
                                    {editingId ? "Edit Category" : "Add New Category"}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Enter category details below.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Category Name *
                                </label>
                                <input
                                    required
                                    value={formData.name}
                                    onChange={(e) => handleNameChange(e.target.value)}
                                    placeholder="e.g. AI Automation"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Category Slug *
                                </label>
                                <input
                                    required
                                    value={formData.slug}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            slug: e.target.value
                                                .toLowerCase()
                                                .replace(/[^a-z0-9-]/g, "-"),
                                        }))
                                    }
                                    placeholder="ai-automation"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Description *
                                </label>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            description: e.target.value,
                                        }))
                                    }
                                    placeholder="Describe this category..."
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Category Icon
                                </label>
                                <select
                                    value={formData.icon}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            icon: e.target.value,
                                        }))
                                    }
                                    className={inputClass}
                                >
                                    {iconOptions.map((icon) => (
                                        <option key={icon} value={icon}>
                                            {icon}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Status
                                </label>
                                <select
                                    value={formData.status}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            status: e.target.value,
                                        }))
                                    }
                                    className={inputClass}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving || loading}
                                    className="rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Category"
                                            : "Save Category"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
