
"use client";

import { useState } from "react";
import {
    Search,
    Eye,
    Check,
    X,
    Clock,
    FileText,
    ExternalLink,
    XCircle,
} from "lucide-react";

const initialSubmissions = [
    {
        id: 1,
        name: "Perplexity AI",
        company: "Perplexity",
        category: "AI Research",
        website: "https://perplexity.ai",
        submittedBy: "Rahul Sharma",
        email: "rahul@example.com",
        date: "2026-12-08",
        status: "Pending",
        description:
            "An AI-powered answer engine that helps users research topics and discover information with cited sources.",
    },
    {
        id: 2,
        name: "Runway",
        company: "Runway AI",
        category: "AI Video",
        website: "https://runwayml.com",
        submittedBy: "Priya Verma",
        email: "priya@example.com",
        date: "2026-12-07",
        status: "Approved",
        description:
            "An AI creative platform for generating and editing videos and visual content.",
    },
    {
        id: 3,
        name: "ElevenLabs",
        company: "ElevenLabs",
        category: "AI Audio",
        website: "https://elevenlabs.io",
        submittedBy: "Amit Kumar",
        email: "amit@example.com",
        date: "2026-12-06",
        status: "Pending",
        description:
            "An AI voice platform offering text-to-speech and voice generation capabilities.",
    },
    {
        id: 4,
        name: "GitHub Copilot",
        company: "GitHub",
        category: "AI Coding",
        website: "https://github.com/features/copilot",
        submittedBy: "Neha Singh",
        email: "neha@example.com",
        date: "2026-12-05",
        status: "Rejected",
        description:
            "An AI coding assistant that helps developers write and understand code.",
    },
    {
        id: 5,
        name: "Notion AI",
        company: "Notion",
        category: "AI Productivity",
        website: "https://notion.so",
        submittedBy: "Vikram Rao",
        email: "vikram@example.com",
        date: "2026-12-04",
        status: "Pending",
        description:
            "AI features integrated into a workspace for writing, summarizing and organizing information.",
    },
];

const statusStyles = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
};

export default function SubmissionsPage() {
    const [submissions, setSubmissions] = useState(initialSubmissions);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [rejectId, setRejectId] = useState(null);
    const [rejectReason, setRejectReason] = useState("");

    const filteredSubmissions = submissions.filter((item) => {
        const matchesSearch =
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.company.toLowerCase().includes(search.toLowerCase()) ||
            item.submittedBy.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || item.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const pendingCount = submissions.filter(
        (item) => item.status === "Pending"
    ).length;

    const approvedCount = submissions.filter(
        (item) => item.status === "Approved"
    ).length;

    const rejectedCount = submissions.filter(
        (item) => item.status === "Rejected"
    ).length;

    const updateStatus = (id, newStatus) => {
        setSubmissions((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status: newStatus }
                    : item
            )
        );

        setSelectedSubmission(null);
    };

    const handleReject = (e) => {
        e.preventDefault();

        if (!rejectReason.trim()) return;

        setSubmissions((prev) =>
            prev.map((item) =>
                item.id === rejectId
                    ? {
                        ...item,
                        status: "Rejected",
                        rejectionReason: rejectReason.trim(),
                    }
                    : item
            )
        );

        setRejectId(null);
        setRejectReason("");
        setSelectedSubmission(null);
    };

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Submissions Management
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Review and manage AI tools submitted by users and companies.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">Total Submissions</p>
                        <FileText size={21} className="text-purple-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-slate-900">
                        {submissions.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">Pending Review</p>
                        <Clock size={21} className="text-amber-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-amber-600">
                        {pendingCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">Approved</p>
                        <Check size={21} className="text-green-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-green-600">
                        {approvedCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">Rejected</p>
                        <XCircle size={21} className="text-red-600" />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-red-600">
                        {rejectedCount}
                    </h2>
                </div>

            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">

                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search tool, company or submitter..."
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-purple-500"
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none sm:w-48"
                >
                    <option value="All">All Submissions</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>

            </div>

            {/* Submissions Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                <div className="border-b border-slate-100 p-5">
                    <h2 className="font-semibold text-slate-900">
                        Submitted AI Tools
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                        {filteredSubmissions.length} records found
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] text-left">

                        <thead className="bg-slate-50">
                            <tr className="text-xs uppercase text-slate-500">
                                <th className="px-6 py-4">AI Tool</th>
                                <th className="px-6 py-4">Submitted By</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {filteredSubmissions.map((item) => (
                                <tr
                                    key={item.id}
                                    className="text-sm hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-slate-900">
                                            {item.name}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {item.company}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4">
                                        <p className="font-medium text-slate-700">
                                            {item.submittedBy}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {item.email}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {item.category}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {item.date}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">

                                            <button
                                                onClick={() => setSelectedSubmission(item)}
                                                title="View details"
                                                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-purple-50 hover:text-purple-600"
                                            >
                                                <Eye size={16} />
                                            </button>

                                            {item.status === "Pending" && (
                                                <>
                                                    <button
                                                        onClick={() => updateStatus(item.id, "Approved")}
                                                        title="Approve"
                                                        className="rounded-lg border border-green-200 p-2 text-green-600 hover:bg-green-50"
                                                    >
                                                        <Check size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setRejectId(item.id);
                                                            setRejectReason("");
                                                        }}
                                                        title="Reject"
                                                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </>
                                            )}

                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredSubmissions.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="py-12 text-center text-slate-500">
                                        No submissions found.
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>
            </div>

            {/* Submission Details Modal */}
            {selectedSubmission && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">
                                Submission Details
                            </h2>

                            <button
                                onClick={() => setSelectedSubmission(null)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">

                            <div>
                                <p className="text-xs text-slate-500">Tool Name</p>
                                <p className="mt-1 font-semibold text-slate-900">
                                    {selectedSubmission.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">Company</p>
                                <p className="mt-1 font-medium">
                                    {selectedSubmission.company}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">Description</p>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    {selectedSubmission.description}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">Submitted By</p>
                                <p className="mt-1 text-sm">
                                    {selectedSubmission.submittedBy} (
                                    {selectedSubmission.email})
                                </p>
                            </div>

                            <a
                                href={selectedSubmission.website}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-purple-600"
                            >
                                Visit Website <ExternalLink size={15} />
                            </a>

                            {selectedSubmission.rejectionReason && (
                                <div className="rounded-xl bg-red-50 p-4">
                                    <p className="text-xs font-semibold text-red-700">
                                        Rejection Reason
                                    </p>
                                    <p className="mt-1 text-sm text-red-600">
                                        {selectedSubmission.rejectionReason}
                                    </p>
                                </div>
                            )}

                        </div>

                        {selectedSubmission.status === "Pending" && (
                            <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">
                                <button
                                    onClick={() =>
                                        updateStatus(selectedSubmission.id, "Approved")
                                    }
                                    className="flex-1 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                                >
                                    Approve Submission
                                </button>

                                <button
                                    onClick={() => {
                                        setRejectId(selectedSubmission.id);
                                        setRejectReason("");
                                        setSelectedSubmission(null);
                                    }}
                                    className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
                                >
                                    Reject
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            )}

            {/* Rejection Reason Modal */}
            {rejectId !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                    <form
                        onSubmit={handleReject}
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                    >
                        <h2 className="text-lg font-bold text-slate-900">
                            Reject Submission
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Please provide a reason for rejecting this tool.
                        </p>

                        <textarea
                            required
                            minLength={5}
                            rows={4}
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Enter rejection reason..."
                            className="mt-5 w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-purple-500"
                        />

                        <div className="mt-5 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setRejectId(null)}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                            >
                                Confirm Rejection
                            </button>
                        </div>
                    </form>
                </div>
            )}

        </div>
    );
}
