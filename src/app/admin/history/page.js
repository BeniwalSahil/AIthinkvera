
"use client";

import { useMemo, useState } from "react";
import {
    Search,
    History,
    DollarSign,
    Globe,
    Tag,
    Settings,
    Eye,
    X,
    CalendarDays,
    User,
    ArrowRight,
    Filter,
} from "lucide-react";

const initialHistory = [
    {
        id: 1,
        tool: "ChatGPT",
        company: "OpenAI",
        type: "Pricing",
        field: "Plus Plan",
        oldValue: "$20 / month",
        newValue: "$20 / month",
        description: "Pricing information verified from the official website.",
        source: "Official Website",
        changedBy: "Admin",
        date: "2026-12-07",
        status: "Verified",
    },
    {
        id: 2,
        tool: "Claude",
        company: "Anthropic",
        type: "Features",
        field: "Available Features",
        oldValue: "Text generation",
        newValue: "Text, coding and analysis",
        description: "Updated the feature information for the tool.",
        source: "Company Blog",
        changedBy: "Admin",
        date: "2026-12-06",
        status: "Approved",
    },
    {
        id: 3,
        tool: "Gamma",
        company: "Gamma",
        type: "Website",
        field: "Official URL",
        oldValue: "Old website URL",
        newValue: "Updated website URL",
        description: "Official website link was reviewed and updated.",
        source: "Official Website",
        changedBy: "Admin",
        date: "2026-12-05",
        status: "Approved",
    },
    {
        id: 4,
        tool: "Suno AI",
        company: "Suno",
        type: "Pricing",
        field: "Premier Plan",
        oldValue: "$25 / month",
        newValue: "$30 / month",
        description: "A possible pricing change was detected and requires review.",
        source: "Discovery Queue",
        changedBy: "Discovery Agent",
        date: "2026-12-04",
        status: "Pending",
    },
    {
        id: 5,
        tool: "Canva",
        company: "Canva",
        type: "Category",
        field: "Category",
        oldValue: "Graphic Design",
        newValue: "AI Design",
        description: "Updated tool category after reviewing its capabilities.",
        source: "Admin Panel",
        changedBy: "Admin",
        date: "2026-12-03",
        status: "Approved",
    },
];

const typeStyles = {
    Pricing: "bg-green-100 text-green-700",
    Features: "bg-blue-100 text-blue-700",
    Website: "bg-purple-100 text-purple-700",
    Category: "bg-orange-100 text-orange-700",
    General: "bg-gray-100 text-gray-700",
};

const statusStyles = {
    Verified: "bg-green-100 text-green-700",
    Approved: "bg-blue-100 text-blue-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-700",
};

const typeIcons = {
    Pricing: DollarSign,
    Features: Settings,
    Website: Globe,
    Category: Tag,
    General: History,
};

export default function UpdateHistoryPage() {
    const [history, setHistory] = useState(initialHistory);
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedRecord, setSelectedRecord] = useState(null);

    const filteredHistory = useMemo(() => {
        return history.filter((item) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                item.tool.toLowerCase().includes(searchText) ||
                item.company.toLowerCase().includes(searchText) ||
                item.field.toLowerCase().includes(searchText) ||
                item.changedBy.toLowerCase().includes(searchText);

            const matchesType =
                typeFilter === "All" || item.type === typeFilter;

            const matchesStatus =
                statusFilter === "All" || item.status === statusFilter;

            return matchesSearch && matchesType && matchesStatus;
        });
    }, [history, search, typeFilter, statusFilter]);

    const stats = [
        {
            title: "Total Updates",
            value: history.length,
            icon: History,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Pricing Updates",
            value: history.filter((item) => item.type === "Pricing").length,
            icon: DollarSign,
            color: "bg-green-100 text-green-600",
        },
        {
            title: "Feature Updates",
            value: history.filter((item) => item.type === "Features").length,
            icon: Settings,
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Pending Review",
            value: history.filter((item) => item.status === "Pending").length,
            icon: CalendarDays,
            color: "bg-orange-100 text-orange-600",
        },
    ];

    const updateRecordStatus = (id, status) => {
        setHistory((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, status } : item
            )
        );

        setSelectedRecord((prev) =>
            prev && prev.id === id ? { ...prev, status } : prev
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                        <History size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Update History
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Track changes made to AI tools and their information.
                        </p>
                    </div>
                </div>
            </div>

            {/* Demo Notice */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                This page contains sample activity records for frontend development.
                Real audit logs will be connected after backend development.
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-gray-200 bg-white p-5"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">{stat.title}</p>
                                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div className={`rounded-xl p-3 ${stat.color}`}>
                                    <Icon size={22} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Filters */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <Filter size={17} />
                    Filter Activity
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search tool, company or admin..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                        />
                    </div>

                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="All">All Update Types</option>
                        <option value="Pricing">Pricing</option>
                        <option value="Features">Features</option>
                        <option value="Website">Website</option>
                        <option value="Category">Category</option>
                        <option value="General">General</option>
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Verified">Verified</option>
                        <option value="Approved">Approved</option>
                        <option value="Pending">Pending</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
            </div>

            {/* Activity Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-5 py-4">
                    <h2 className="font-semibold text-gray-900">
                        Activity Records
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        {filteredHistory.length} records found
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1050px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Tool</th>
                                <th className="px-5 py-4">Update Type</th>
                                <th className="px-5 py-4">Changes</th>
                                <th className="px-5 py-4">Changed By</th>
                                <th className="px-5 py-4">Date</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredHistory.map((item) => {
                                const Icon = typeIcons[item.type] || History;

                                return (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-gray-900">
                                                {item.tool}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {item.company}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${typeStyles[item.type]}`}
                                            >
                                                <Icon size={13} />
                                                {item.type}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="font-medium text-gray-700">
                                                {item.field}
                                            </p>
                                            <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                                                <span>{item.oldValue}</span>
                                                <ArrowRight size={13} />
                                                <span className="font-medium text-gray-800">
                                                    {item.newValue}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <User size={15} />
                                                {item.changedBy}
                                            </div>
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {item.date}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <button
                                                onClick={() => setSelectedRecord(item)}
                                                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
                                            >
                                                <Eye size={15} />
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {filteredHistory.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="px-5 py-12 text-center text-gray-500"
                                    >
                                        No activity records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Details Modal */}
            {selectedRecord && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Update Details
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Complete information about this activity.
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedRecord(null)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-500">AI Tool</p>
                                <p className="mt-1 font-semibold text-gray-900">
                                    {selectedRecord.tool} — {selectedRecord.company}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500">Update Type</p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedRecord.type}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">Field</p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedRecord.field}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl bg-gray-50 p-4">
                                <p className="mb-3 text-sm font-semibold text-gray-700">
                                    Change Comparison
                                </p>

                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs text-gray-500">Previous Value</p>
                                        <p className="mt-1 text-sm text-gray-700">
                                            {selectedRecord.oldValue}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">New Value</p>
                                        <p className="mt-1 text-sm font-semibold text-green-700">
                                            {selectedRecord.newValue}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">Description</p>
                                <p className="mt-1 text-sm text-gray-700">
                                    {selectedRecord.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500">Source</p>
                                    <p className="mt-1 text-sm font-medium text-gray-800">
                                        {selectedRecord.source}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">Changed By</p>
                                    <p className="mt-1 text-sm font-medium text-gray-800">
                                        {selectedRecord.changedBy}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">Date</p>
                                <p className="mt-1 text-sm font-medium text-gray-800">
                                    {selectedRecord.date}
                                </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selectedRecord.status]}`}
                                >
                                    {selectedRecord.status}
                                </span>

                                {selectedRecord.status === "Pending" && (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                updateRecordStatus(selectedRecord.id, "Rejected")
                                            }
                                            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                        >
                                            Reject
                                        </button>

                                        <button
                                            onClick={() =>
                                                updateRecordStatus(selectedRecord.id, "Approved")
                                            }
                                            className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                                        >
                                            Approve
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
