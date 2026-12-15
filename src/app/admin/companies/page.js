
"use client";

import { useCallback, useEffect, useState } from "react";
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
import { deleteCompany, getCompanies } from "../../services/companyService";
import { toast } from "sonner";

export default function CompaniesPage() {
    const [companies, setCompanies] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadCompanies = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const result = await getCompanies({ limit: 100 });
            setCompanies(
                (result.data || []).map((company) => ({
                    ...company,
                    id: company._id,
                    location: company.headquarters || "Not specified",
                    tools: company.tools || 0,
                }))
            );
        } catch (err) {
            setError(err.message || "Failed to load companies.");
            toast.error(err.message || "Failed to load companies.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadCompanies();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [loadCompanies]);

    const filteredCompanies = companies.filter((company) => {
        const matchesSearch =
            company.name?.toLowerCase().includes(search.toLowerCase()) ||
            company.location?.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            status === "All" || company.status === status;

        return matchesSearch && matchesStatus;
    });

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this company?")) {
            return;
        }

        try {
            await deleteCompany(id);
            setCompanies((prev) => prev.filter((company) => company.id !== id));
            toast.success("Company deleted successfully.");
        } catch (err) {
            setError(err.message || "Failed to delete company.");
            toast.error(err.message || "Failed to delete company.");
        }
    };

    const activeCount = companies.filter(
        (company) => company.status === "Active"
    ).length;

    const inactiveCount = companies.filter(
        (company) => company.status === "Inactive"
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

                {error && (
                    <div className="border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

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
                    <p className="text-sm text-slate-500">Inactive Companies</p>
                    <h2 className="mt-3 text-2xl font-bold text-amber-600">
                        {inactiveCount}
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
                        <option value="Inactive">Inactive</option>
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

                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                        Loading companies...
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-red-600">
                                        <button
                                            type="button"
                                            onClick={loadCompanies}
                                            className="font-semibold text-purple-600 hover:text-purple-700"
                                        >
                                            Try again
                                        </button>
                                    </td>
                                </tr>
                            ) : filteredCompanies.map((company) => (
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

                                                    {company.description?.length > 60
                                                        ? company.description.slice(0, 60) + "..." : company.description
                                                    }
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
                                            <Link
                                                href={`/admin/companies/add?edit=${company.id}`}
                                                title="Edit company"
                                                className="text-slate-500 hover:text-purple-600"
                                            >
                                                <Pencil size={17} />
                                            </Link>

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

                            {!loading && !error && filteredCompanies.length === 0 && (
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
