
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
    BrainCircuit,
    Building2,
    Inbox,
    Eye,
    Plus,
    ArrowUpRight,
    AlertCircle,
    CheckCircle2,
    CircleDollarSign,
} from "lucide-react";

import StatCard from "../components/admin/StatCard";

// import StatCard from "@/components/admin/StatCard";

import AnalyticsChart from "../components/admin/AnalyticsChart";
import RecentActivity from "../components/admin/RecentActivity";
import { getDashboardOverview } from "../services/dashboardService";
import { toast } from "sonner";

const formatDate = (value) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    }).format(new Date(value));
};

export default function AdminDashboard() {
    const [dashboard, setDashboard] = useState(null);

    const loadDashboard = useCallback(async () => {
        try {
            const data = await getDashboardOverview();
            setDashboard(data);
        } catch (error) {
            toast.error(error.message || "Failed to load dashboard data.");
        }
    }, []);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadDashboard();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [loadDashboard]);

    const dashboardStats = dashboard?.stats || {};
    const stats = [
        {
            title: "Total AI Tools",
            value: dashboardStats.totalTools ?? "—",
            change: dashboardStats.activeTools !== undefined
                ? `${dashboardStats.activeTools} active`
                : "Loading",
            description: "from your directory",
            icon: BrainCircuit,
            color: "bg-purple-50 text-purple-600",
        },
        {
            title: "AI Companies",
            value: dashboardStats.totalCompanies ?? "—",
            change: "Live count",
            description: "from your directory",
            icon: Building2,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Categories",
            value: dashboardStats.totalCategories ?? "—",
            change: "Live count",
            description: "available categories",
            icon: Inbox,
            color: "bg-orange-50 text-orange-600",
        },
        {
            title: "Active Tools",
            value: dashboardStats.activeTools ?? "—",
            change: "Live count",
            description: "currently active",
            icon: Eye,
            color: "bg-green-50 text-green-600",
        },
    ];

    const recentTools = dashboard?.recentTools || [];
    const pricingReviewCount = dashboardStats.pricingReviewCount || 0;
    return (
        <div className="space-y-8">

            {/* PAGE HEADER */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-medium text-purple-600">
                        OVERVIEW
                    </p>

                    <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                        Dashboard Overview
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Welcome back! Heres whats happening with Aithinkvera.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/admin/tools/add"
                        className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700"
                    >
                        <Plus size={18} />
                        Add New Tool
                    </Link>
                </div>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            {/* CHART AND ACTIVITY */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <AnalyticsChart data={dashboard?.chart || []} />
                </div>

                <RecentActivity activities={dashboard?.activities || []} />
            </div>

            {/* QUICK ACTIONS */}
            <div>
                <h2 className="mb-4 text-lg font-bold text-gray-900">
                    Quick Actions
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                        {
                            title: "Add AI Tool",
                            desc: "List a new AI tool",
                            icon: BrainCircuit,
                            href: "/admin/tools/add",
                        },
                        {
                            title: "Add Company",
                            desc: "Create company profile",
                            icon: Building2,
                            href: "/admin/companies/add",
                        },
                        {
                            title: "Review Submissions",
                            desc: "Check pending requests",
                            icon: Inbox,
                            href: "/admin/submissions",
                        },
                        {
                            title: "Manage Pricing",
                            desc: "Update pricing details",
                            icon: CircleDollarSign,
                            href: "/admin/pricing",
                        },
                    ].map((action) => {
                        const Icon = action.icon;

                        return (
                            <Link
                                href={action.href}
                                key={action.title}
                                className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-purple-200 hover:shadow-md"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                                    <Icon size={22} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-bold text-gray-800">
                                        {action.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-400">
                                        {action.desc}
                                    </p>
                                </div>

                                <ArrowUpRight size={17} className="text-gray-400 group-hover:text-purple-600" />
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* RECENT TOOLS TABLE */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
                    <div>
                        <h2 className="font-bold text-gray-900">
                            Recently Added AI Tools
                        </h2>

                        <p className="mt-1 text-xs text-gray-400">
                            Latest tools added to your directory
                        </p>
                    </div>

                    <Link
                        href="/admin/tools"
                        className="text-sm font-semibold text-purple-600 hover:text-purple-700"
                    >
                        View All →
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">
                        <thead className="bg-gray-50">
                            <tr className="text-xs uppercase tracking-wider text-gray-500">
                                <th className="px-6 py-4 font-semibold">Tool Name</th>
                                <th className="px-6 py-4 font-semibold">Category</th>
                                <th className="px-6 py-4 font-semibold">Pricing</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Added On</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {recentTools.length > 0 ? recentTools.map((tool) => (
                                <tr key={`${tool.name}-${tool.date}`} className="transition hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-semibold text-gray-800">
                                            {tool.name}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {tool.category}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {tool.pricing}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tool.status === "Published"
                                            ? "bg-green-50 text-green-700"
                                            : "bg-orange-50 text-orange-700"
                                            }`}>
                                            {tool.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {formatDate(tool.date)}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                                        No tools have been added yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ALERTS */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 p-5">
                    <AlertCircle className="mt-0.5 text-orange-600" size={21} />

                    <div>
                        <h3 className="text-sm font-bold text-gray-900">
                            Pricing verification needed
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-gray-600">
                            {pricingReviewCount > 0
                                ? `${pricingReviewCount} AI tools need pricing verification. Review their latest official pricing.`
                                : "No AI tools currently need pricing verification."}
                        </p>

                        <Link href="/admin/pricing" className="mt-3 inline-block text-xs font-bold text-orange-700">
                            Review Pricing →
                        </Link>
                    </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-5">
                    <CheckCircle2 className="mt-0.5 text-green-600" size={21} />

                    <div>
                        <h3 className="text-sm font-bold text-gray-900">
                            Directory status
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-gray-600">
                            {dashboardStats.totalTools !== undefined
                                ? `${dashboardStats.totalTools} tools are currently available for management.`
                                : "Loading directory status..."}
                        </p>

                        <Link href="/admin/tools" className="mt-3 inline-block text-xs font-bold text-green-700">
                            Manage AI Tools →
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
}
