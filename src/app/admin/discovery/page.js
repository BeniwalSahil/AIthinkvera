
"use client";

import { useState } from "react";
import {
    Search,
    Sparkles,
    Globe,
    Rss,
    Eye,
    Check,
    X,
    ExternalLink,
    Clock,
    RefreshCw,
    Filter,
    Bot,
    AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

const initialDiscoveries = [
    {
        id: 1,
        name: "Devin AI",
        company: "Cognition",
        category: "AI Coding",
        website: "https://devin.ai",
        source: "Official Website",
        discoveredAt: "2026-12-08",
        status: "New",
        confidence: "High",
        description:
            "An AI software engineer designed to handle software development tasks autonomously.",
    },
    {
        id: 2,
        name: "Suno AI",
        company: "Suno",
        category: "AI Audio",
        website: "https://suno.com",
        source: "Company Blog",
        discoveredAt: "2026-12-07",
        status: "Reviewing",
        confidence: "High",
        description:
            "An AI music generation platform that creates songs from text prompts.",
    },
    {
        id: 3,
        name: "Gamma",
        company: "Gamma",
        category: "AI Design",
        website: "https://gamma.app",
        source: "RSS Feed",
        discoveredAt: "2026-12-07",
        status: "New",
        confidence: "Medium",
        description:
            "An AI-powered platform for creating presentations, documents and websites.",
    },
    {
        id: 4,
        name: "Pika",
        company: "Pika Labs",
        category: "AI Video",
        website: "https://pika.art",
        source: "Official Website",
        discoveredAt: "2026-12-06",
        status: "Approved",
        confidence: "High",
        description:
            "An AI video creation platform for generating and transforming video content.",
    },
    {
        id: 5,
        name: "Tavily",
        company: "Tavily",
        category: "AI Research",
        website: "https://tavily.com",
        source: "Discovery Agent",
        discoveredAt: "2026-12-05",
        status: "Rejected",
        confidence: "Low",
        description:
            "An API platform providing search capabilities for AI agents and applications.",
    },
];

const statusStyles = {
    New: "bg-blue-100 text-blue-700",
    Reviewing: "bg-amber-100 text-amber-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
};

export default function DiscoveryPage() {
    const [discoveries, setDiscoveries] = useState(initialDiscoveries);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sourceFilter, setSourceFilter] = useState("All");
    const [selectedItem, setSelectedItem] = useState(null);

    const filteredDiscoveries = discoveries.filter((item) => {
        const matchesSearch =
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.company.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || item.status === statusFilter;

        const matchesSource =
            sourceFilter === "All" || item.source === sourceFilter;

        return matchesSearch && matchesStatus && matchesSource;
    });

    const count = (status) =>
        discoveries.filter((item) => item.status === status).length;

    const updateStatus = (id, status) => {
        setDiscoveries((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, status } : item
            )
        );
        setSelectedItem(null);
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        AI Discovery Queue
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Discover, verify and review newly found AI tools.
                    </p>
                </div>

                <button
                    onClick={() => toast.info("Discovery scanning will be connected later.")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                >
                    <RefreshCw size={17} />
                    Run Discovery Scan
                </button>
            </div>

            {/* Info Banner */}
            <div className="flex gap-3 rounded-2xl border border-purple-100 bg-purple-50 p-5">
                <Sparkles className="mt-1 shrink-0 text-purple-600" size={22} />
                <div>
                    <h3 className="font-semibold text-purple-900">
                        Automated AI Tool Discovery
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-purple-700">
                        Future discovery agents will monitor official company websites,
                        blogs, RSS feeds and other trusted sources to identify new AI
                        products. Every result will require admin verification before
                        publishing.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex justify-between">
                        <p className="text-sm text-slate-500">Total Discovered</p>
                        <Bot size={20} className="text-purple-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold">{discoveries.length}</h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex justify-between">
                        <p className="text-sm text-slate-500">New Discoveries</p>
                        <Sparkles size={20} className="text-blue-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-blue-600">
                        {count("New")}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex justify-between">
                        <p className="text-sm text-slate-500">Under Review</p>
                        <Clock size={20} className="text-amber-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-amber-600">
                        {count("Reviewing")}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex justify-between">
                        <p className="text-sm text-slate-500">Approved</p>
                        <Check size={20} className="text-green-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-green-600">
                        {count("Approved")}
                    </h2>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 xl:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search AI tools or companies..."
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-purple-500"
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm xl:w-48"
                >
                    <option value="All">All Status</option>
                    <option value="New">New</option>
                    <option value="Reviewing">Reviewing</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm xl:w-52"
                >
                    <option value="All">All Sources</option>
                    <option value="Official Website">Official Website</option>
                    <option value="Company Blog">Company Blog</option>
                    <option value="RSS Feed">RSS Feed</option>
                    <option value="Discovery Agent">Discovery Agent</option>
                </select>
            </div>

            {/* Discovery List */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="border-b border-slate-100 p-5">
                    <h2 className="font-semibold text-slate-900">
                        Discovered AI Tools
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                        {filteredDiscoveries.length} discoveries found
                    </p>
                </div>

                <div className="divide-y divide-slate-100">
                    {filteredDiscoveries.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 lg:flex-row lg:items-center lg:justify-between"
                        >
                            <div className="flex min-w-0 gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                    <Bot size={24} />
                                </div>

                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold text-slate-900">
                                            {item.name}
                                        </h3>
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                                        >
                                            {item.status}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {item.company} · {item.category}
                                    </p>

                                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                                        {item.description}
                                    </p>

                                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                                        <span className="inline-flex items-center gap-1">
                                            <Globe size={13} /> {item.source}
                                        </span>
                                        <span>{item.discoveredAt}</span>
                                        <span>
                                            Confidence:{" "}
                                            <strong
                                                className={
                                                    item.confidence === "High"
                                                        ? "text-green-600"
                                                        : item.confidence === "Medium"
                                                            ? "text-amber-600"
                                                            : "text-red-600"
                                                }
                                            >
                                                {item.confidence}
                                            </strong>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                                <button
                                    onClick={() => setSelectedItem(item)}
                                    title="View details"
                                    className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:bg-purple-50 hover:text-purple-600"
                                >
                                    <Eye size={17} />
                                </button>

                                {item.status !== "Approved" && (
                                    <button
                                        onClick={() => updateStatus(item.id, "Approved")}
                                        title="Approve"
                                        className="rounded-lg border border-green-200 p-2.5 text-green-600 hover:bg-green-50"
                                    >
                                        <Check size={17} />
                                    </button>
                                )}

                                {item.status !== "Rejected" && (
                                    <button
                                        onClick={() => updateStatus(item.id, "Rejected")}
                                        title="Reject"
                                        className="rounded-lg border border-red-200 p-2.5 text-red-600 hover:bg-red-50"
                                    >
                                        <X size={17} />
                                    </button>
                                )}

                                <a
                                    href={item.website}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Visit website"
                                    className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:text-purple-600"
                                >
                                    <ExternalLink size={17} />
                                </a>
                            </div>
                        </div>
                    ))}

                    {filteredDiscoveries.length === 0 && (
                        <div className="py-12 text-center text-sm text-slate-500">
                            No discoveries found.
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Modal */}
            {selectedItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                    <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">
                                Discovery Details
                            </h2>
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div>
                                <p className="text-xs text-slate-400">Tool Name</p>
                                <p className="mt-1 font-semibold text-slate-900">
                                    {selectedItem.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-400">Company</p>
                                <p className="mt-1 text-sm text-slate-700">
                                    {selectedItem.company}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-400">Description</p>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    {selectedItem.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-400">Category</p>
                                    <p className="mt-1 text-sm font-medium">
                                        {selectedItem.category}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Source</p>
                                    <p className="mt-1 text-sm font-medium">
                                        {selectedItem.source}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs text-slate-400">Confidence Score</p>
                                <p className="mt-1 font-semibold text-slate-900">
                                    {selectedItem.confidence}
                                </p>
                            </div>

                            <a
                                href={selectedItem.website}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600"
                            >
                                Visit Official Website <ExternalLink size={15} />
                            </a>
                        </div>

                        <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">
                            <button
                                onClick={() => updateStatus(selectedItem.id, "Approved")}
                                className="flex-1 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                            >
                                Approve
                            </button>
                            <button
                                onClick={() => updateStatus(selectedItem.id, "Rejected")}
                                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
