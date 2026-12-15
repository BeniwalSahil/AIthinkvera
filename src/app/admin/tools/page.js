
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    ExternalLink,
    Filter,
} from "lucide-react";
import { toast } from "sonner";

import {
    getAllTools,
    deleteTool,
} from "../../services/toolService";

export default function ToolsPage() {
    const [tools, setTools] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all tools from backend
    const fetchTools = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllTools();

            setTools(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error fetching tools:", err);
            setError(err.message || "Failed to load tools.");
            toast.error(err.message || "Failed to load tools.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void fetchTools();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [fetchTools]);

    // Search and status filter
    const filteredTools = tools.filter((tool) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            tool.name?.toLowerCase().includes(searchText) ||
            tool.company?.toLowerCase().includes(searchText);

        const matchesStatus =
            status === "All" || tool.status === status;

        return matchesSearch && matchesStatus;
    });

    // Delete tool
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this tool?"
        );

        if (!confirmDelete) return;

        try {
            await deleteTool(id);

            setTools((prevTools) =>
                prevTools.filter((tool) => tool._id !== id)
            );
            toast.success("Tool deleted successfully.");
        } catch (err) {
            console.error("Delete failed:", err);
            toast.error(err.message || "Failed to delete tool.");
        }
    };

    // Dashboard statistics
    const statistics = [
        {
            label: "Total Tools",
            value: tools.length,
        },
        {
            label: "Active Tools",
            value: tools.filter((tool) => tool.status === "active").length,
        },
        {
            label: "Inactive Tools",
            value: tools.filter((tool) => tool.status === "inactive").length,
        },
        {
            label: "Featured Tools",
            value: tools.filter((tool) => tool.featured === true).length,
        },
    ];

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        AI Tools
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage and organize all AI tools listed on Aithinkvera.
                    </p>
                </div>

                <Link
                    href="/admin/tools/add"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                >
                    <Plus size={18} />
                    Add New Tool
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statistics.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                        <p className="text-sm text-slate-500">
                            {item.label}
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-slate-900">
                            {item.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">

                {/* Search */}
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search tools or companies..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-500"
                    />
                </div>

                {/* Status Filter */}
                <div className="relative">
                    <Filter
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-8 text-sm outline-none focus:border-purple-500 sm:w-48"
                    >
                        <option value="All">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
            </div>

            {/* Tools Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">

                        {/* Table Header */}
                        <thead className="bg-slate-50">
                            <tr className="text-xs uppercase text-slate-500">
                                <th className="px-6 py-4">Tool</th>
                                <th className="px-6 py-4">Company</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Pricing</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody className="divide-y divide-slate-100">

                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-10 text-center text-sm text-slate-500"
                                    >
                                        Loading AI tools...
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-10 text-center text-sm text-red-600"
                                    >
                                        <p>{error}</p>

                                        <button
                                            onClick={fetchTools}
                                            className="mt-3 font-semibold text-purple-600 hover:text-purple-700"
                                        >
                                            Try Again
                                        </button>
                                    </td>
                                </tr>
                            ) : filteredTools.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-10 text-center text-sm text-slate-500"
                                    >
                                        {tools.length === 0
                                            ? "No AI tools available. Add your first tool."
                                            : "No matching AI tools found."}
                                    </td>
                                </tr>
                            ) : (
                                filteredTools.map((tool) => (
                                    <tr
                                        key={tool._id}
                                        className="text-sm transition hover:bg-slate-50"
                                    >
                                        {/* Tool Name */}
                                        <td className="px-6 py-4 font-semibold text-slate-900">
                                            {tool.name}
                                        </td>

                                        {/* Company */}
                                        <td className="px-6 py-4 text-slate-600">
                                            {tool.company || "-"}
                                        </td>

                                        <td className="px-6 py-4  text-slate-900">
                                            {tool.description?.length > 50 ? tool.description.slice(0, 50) + "..." : tool.description}
                                        </td>

                                        {/* Category */}
                                        <td className="px-6 py-4 text-slate-600">
                                            {tool.category?.name || "Uncategorized"}
                                        </td>

                                        {/* Pricing */}
                                        <td className="px-6 py-4 text-slate-600">
                                            {tool.pricing || "-"}
                                        </td>

                                        {/* Status */}
                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${tool.status === "active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {tool.status === "active"
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">

                                                {/* Visit Website */}
                                                {tool.websiteUrl && (
                                                    <a
                                                        href={tool.websiteUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        title="Visit website"
                                                        className="text-slate-500 hover:text-purple-600"
                                                    >
                                                        <ExternalLink size={17} />
                                                    </a>
                                                )}

                                                {/* Edit Tool */}
                                                <Link
                                                    href={`/admin/tools/add?edit=${tool._id}`}
                                                    title="Edit tool"
                                                    className="text-slate-500 hover:text-purple-600"
                                                >
                                                    <Pencil size={17} />
                                                </Link>

                                                {/* Delete Tool */}
                                                <button
                                                    onClick={() => handleDelete(tool._id)}
                                                    title="Delete tool"
                                                    className="text-slate-500 hover:text-red-600"
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
