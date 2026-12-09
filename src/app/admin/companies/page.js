
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Search,
    Plus,
    Building2,
    Pencil,
    Trash2,
    ExternalLink,
    Filter,
    Globe,
} from "lucide-react";

const initialCompanies = [
    {
        id: 1,
        name: "OpenAI",
        website: "https://openai.com",
        location: "San Francisco, USA",
        tools: 12,
        status: "Active",
        description: "AI research and deployment company.",
    },
    {
        id: 2,
        name: "Google DeepMind",
        website: "https://deepmind.google",
        location: "London, UK",
        tools: 15,
        status: "Active",
        description: "Artificial intelligence research laboratory.",
    },
    {
        id: 3,
        name: "Anthropic",
        website: "https://anthropic.com",
        location: "San Francisco, USA",
        tools: 5,
        status: "Active",
        description: "AI safety and research company.",
    },
    {
        id: 4,
        name: "Midjourney",
        website: "https://midjourney.com",
        location: "San Francisco, USA",
        tools: 3,
        status: "Pending",
        description: "Independent AI research lab.",
    },
    {
        id: 5,
        name: "Anysphere",
        website: "https://cursor.com",
        location: "San Francisco, USA",
        tools: 2,
        status: "Active",
        description: "AI-powered software development company.",
    },
];

export default function CompaniesPage() {
    const [companies, setCompanies] = useState(initialCompanies);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");

    const filteredCompanies = companies.filter((company) => {
        const matchesSearch =
            company.name.toLowerCase().includes(search.toLowerCase()) ||
            company.location.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            status === "All" || company.status === status;

        return matchesSearch && matchesStatus;
    });

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this company?")) {
            setCompanies((prev) =>
                prev.filter((company) => company.id !== id)
            );
        }
    };

    const activeCount = companies.filter(
        (company) => company.status === "Active"
    ).length;

    const pendingCount = companies.filter(
        (company) => company.status === "Pending"
    ).length;

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Companies Management
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage AI companies and their information.
                    </p>
                </div>

                <Link
                    href="/admin/companies/add"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                >
                    <Plus size={18} />
                    Add Company
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">Total Companies</p>
                        <Building2 className="text-purple-600" size={20} />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-slate-900">
                        {companies.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Active Companies</p>
                    <h2 className="mt-3 text-2xl font-bold text-green-600">
                        {activeCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Pending Approval</p>
                    <h2 className="mt-3 text-2xl font-bold text-amber-600">
                        {pendingCount}
                    </h2>
                </div>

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
                        placeholder="Search company name or location..."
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
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                    </select>
                </div>

            </div>

            {/* Companies Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                    <div>
                        <h2 className="font-semibold text-slate-900">
                            All Companies
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            {filteredCompanies.length} companies found
                        </p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">

                        <thead className="bg-slate-50">
                            <tr className="text-xs uppercase text-slate-500">
                                <th className="px-6 py-4">Company</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">AI Tools</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Website</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {filteredCompanies.map((company) => (
                                <tr
                                    key={company.id}
                                    className="text-sm hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                                <Building2 size={20} />
                                            </div>

                                            <div>
                                                <p className="font-semibold text-slate-900">
                                                    {company.name}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {company.description}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {company.location}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-700">
                                        {company.tools}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${company.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-amber-100 text-amber-700"
                                                }`}
                                        >
                                            {company.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <a
                                            href={company.website}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800"
                                        >
                                            <Globe size={15} />
                                            Visit
                                            <ExternalLink size={13} />
                                        </a>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <button
                                                title="Edit company"
                                                className="text-slate-500 hover:text-purple-600"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                title="Delete company"
                                                onClick={() => handleDelete(company.id)}
                                                className="text-slate-500 hover:text-red-600"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredCompanies.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-12 text-center text-slate-500"
                                    >
                                        No companies found.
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
