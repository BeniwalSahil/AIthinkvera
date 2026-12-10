
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    ExternalLink,
    Filter,
} from "lucide-react";

import {
    getAllTools,
    deleteTool,
} from "../../services/toolService";
// static code here commit
// const initialTools = [
//     {
//         id: 1,
//         name: "ChatGPT",
//         company: "OpenAI",
//         category: "AI Chatbot",
//         pricing: "Freemium",
//         status: "Published",
//         website: "https://chatgpt.com",
//     },
//     {
//         id: 2,
//         name: "Midjourney",
//         company: "Midjourney Inc.",
//         category: "AI Image",
//         pricing: "Paid",
//         status: "Published",
//         website: "https://midjourney.com",
//     },
//     {
//         id: 3,
//         name: "Claude",
//         company: "Anthropic",
//         category: "AI Chatbot",
//         pricing: "Freemium",
//         status: "Pending",
//         website: "https://claude.ai",
//     },
//     {
//         id: 4,
//         name: "Cursor",
//         company: "Anysphere",
//         category: "AI Coding",
//         pricing: "Freemium",
//         status: "Published",
//         website: "https://cursor.com",
//     },
// ];

export default function ToolsPage() {
    // const [tools, setTools] = useState(initialTools);
    const [tools, setTools] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);

    const limit = 10;

    useEffect(() => {
        console.log("useEffect started");

        async function fetchdata() {
            try {

                const response = await fetch(
                    `https://dummyjson.com/products?=${limit}&skip=${skip}`
                );

                console.log("Response status:", response.status);

                const data = await response.json();

                setTools(data.products);
                setTotal(data.total);

                console.log("API DATA:", data);
            } catch (error) {
                console.error("API Error:", error);
            }
        }

        fetchdata();
    }, []);

    const filteredTools = tools.filter((tool) => {
        const matchesSearch =
            tool.name?.toLowerCase().includes(search.toLowerCase()) ||
            tool.company?.toLowerCase().includes(search.toLowerCase());

        const displayStatus =
            tool.status === "active" ? "Published" : "Inactive";

        const matchesStatus =
            status === "All" || displayStatus === status;

        return matchesSearch && matchesStatus;
    })
    // const [tools, setTools] = useState(initialTools);
    // const [search, setSearch] = useState("");
    // const [status, setStatus] = useState("All");

    // const filteredTools = tools.filter((tool) => {
    //     const matchesSearch =
    //         tool.name.toLowerCase().includes(search.toLowerCase()) ||
    //         tool.company.toLowerCase().includes(search.toLowerCase());

    //     const matchesStatus =
    //         status === "All" || tool.status === status;

    //     return matchesSearch && matchesStatus;
    // });

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this tool?"
        );

        if (!confirmDelete) return;

        try {
            await deleteTool(id);

            setTools((previous) =>
                previous.filter((tool) => tool._id !== id)
            );
        } catch (error) {
            alert(error.message);
        }
    };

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
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                >
                    <Plus size={18} />
                    Add New Tool
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                    { label: "Total Tools", value: tools.length },
                    {
                        label: "Published",
                        value: tools.filter((t) => t.status === "Published").length,
                    },
                    {
                        label: "Pending",
                        value: tools.filter((t) => t.status === "Pending").length,
                    },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                        <p className="text-sm text-slate-500">{item.label}</p>
                        <h2 className="mt-2 text-2xl font-bold text-slate-900">
                            {item.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">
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
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-purple-500"
                    />
                </div>

                <div className="relative">
                    <Filter
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-8 text-sm outline-none sm:w-48"
                    >
                        <option value="All">All Status</option>
                        <option value="Published">Published</option>
                        <option value="Pending">Pending</option>
                    </select>
                </div>
            </div>

            {/* Tools Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead className="bg-slate-50">
                            <tr className="text-xs uppercase text-slate-500">
                                <th className="px-6 py-4">Tool</th>
                                <th className="px-6 py-4">Company</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Pricing</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {loading && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center">
                                        Loading AI tools...
                                    </td>
                                </tr>
                            )}

                            {error && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-red-600">
                                        {error}
                                    </td>
                                </tr>
                            )}
                            {filteredTools.map((tool) => (
                                <tr key={tool._id} className="text-sm hover:bg-slate-50">
                                    <td className="px-6 py-4 font-semibold text-slate-900">
                                        {tool.category?.name || "Uncategorized"}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {tool.company}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {tool.category?.name || "Uncategorized"}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {tool.pricing}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${tool.status === "Published"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-amber-100 text-amber-700"
                                                }`}
                                        >
                                            {tool.status === "active" ? "Published" : "Inactive"}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <a
                                                href={tool.websiteUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                title="Visit website"
                                                className="text-slate-500 hover:text-purple-600"
                                            >
                                                <ExternalLink size={17} />
                                            </a>

                                            <button
                                                title="Edit tool"
                                                className="text-slate-500 hover:text-purple-600"
                                            >
                                                <Pencil size={17} />
                                            </button>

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
                            ))}

                            {filteredTools.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-10 text-center text-slate-500"
                                    >
                                        No AI tools found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
