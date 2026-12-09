
"use client";

import { useMemo, useState } from "react";
import {
    Search,
    Plus,
    DollarSign,
    CheckCircle,
    Clock,
    AlertCircle,
    Pencil,
    ShieldCheck,
    X,
} from "lucide-react";

const initialPricing = [
    {
        id: 1,
        tool: "ChatGPT",
        company: "OpenAI",
        plan: "Plus",
        price: 20,
        currency: "USD",
        interval: "Monthly",
        model: "Paid",
        source: "Official Website",
        verified: "2026-12-01",
        status: "Verified",
    },
    {
        id: 2,
        tool: "Claude",
        company: "Anthropic",
        plan: "Pro",
        price: 20,
        currency: "USD",
        interval: "Monthly",
        model: "Paid",
        source: "Official Website",
        verified: "2026-11-28",
        status: "Pending",
    },
    {
        id: 3,
        tool: "Gamma",
        company: "Gamma",
        plan: "Free",
        price: 0,
        currency: "USD",
        interval: "Free",
        model: "Freemium",
        source: "Company Blog",
        verified: "2026-11-25",
        status: "Verified",
    },
    {
        id: 4,
        tool: "Suno AI",
        company: "Suno",
        plan: "Premier",
        price: 30,
        currency: "USD",
        interval: "Monthly",
        model: "Paid",
        source: "Official Website",
        verified: "2026-11-20",
        status: "Needs Review",
    },
    {
        id: 5,
        tool: "Canva",
        company: "Canva",
        plan: "Free",
        price: 0,
        currency: "USD",
        interval: "Free",
        model: "Freemium",
        source: "Official Website",
        verified: "2026-12-02",
        status: "Verified",
    },
];

const statusStyles = {
    Verified: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    "Needs Review": "bg-red-100 text-red-700",
};

export default function PricingManagementPage() {
    const [pricing, setPricing] = useState(initialPricing);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [modelFilter, setModelFilter] = useState("All");
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);

    const [form, setForm] = useState({
        tool: "",
        company: "",
        plan: "",
        price: "",
        currency: "USD",
        interval: "Monthly",
        model: "Paid",
        source: "Official Website",
    });

    const filteredPricing = useMemo(() => {
        return pricing.filter((item) => {
            const matchesSearch =
                item.tool.toLowerCase().includes(search.toLowerCase()) ||
                item.company.toLowerCase().includes(search.toLowerCase()) ||
                item.plan.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "All" || item.status === statusFilter;

            const matchesModel =
                modelFilter === "All" || item.model === modelFilter;

            return matchesSearch && matchesStatus && matchesModel;
        });
    }, [pricing, search, statusFilter, modelFilter]);

    const stats = [
        {
            title: "Total Pricing Plans",
            value: pricing.length,
            icon: DollarSign,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Free / Freemium",
            value: pricing.filter((p) => p.model === "Freemium").length,
            icon: CheckCircle,
            color: "bg-green-100 text-green-600",
        },
        {
            title: "Paid Plans",
            value: pricing.filter((p) => p.model === "Paid").length,
            icon: DollarSign,
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Pending Verification",
            value: pricing.filter((p) => p.status !== "Verified").length,
            icon: Clock,
            color: "bg-orange-100 text-orange-600",
        },
    ];

    const updateStatus = (id, status) => {
        setPricing((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item, status, verified: status === "Verified"
                            ? new Date().toISOString().slice(0, 10)
                            : item.verified
                    }
                    : item
            )
        );
    };

    const openEditModal = (item) => {
        setSelectedPlan(item);
        setForm({
            tool: item.tool,
            company: item.company,
            plan: item.plan,
            price: String(item.price),
            currency: item.currency,
            interval: item.interval,
            model: item.model,
            source: item.source,
        });
    };

    const closeModal = () => {
        setSelectedPlan(null);
        setShowAddModal(false);
        setForm({
            tool: "",
            company: "",
            plan: "",
            price: "",
            currency: "USD",
            interval: "Monthly",
            model: "Paid",
            source: "Official Website",
        });
    };

    const handleSave = (e) => {
        e.preventDefault();

        if (selectedPlan) {
            setPricing((prev) =>
                prev.map((item) =>
                    item.id === selectedPlan.id
                        ? {
                            ...item,
                            ...form,
                            price: Number(form.price),
                            status: "Pending",
                        }
                        : item
                )
            );
        } else {
            setPricing((prev) => [
                {
                    id: Date.now(),
                    ...form,
                    price: Number(form.price),
                    verified: "Not verified",
                    status: "Pending",
                },
                ...prev,
            ]);
        }

        closeModal();
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Pricing Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage AI tool pricing, plans and verification.
                    </p>
                </div>

                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Add Pricing Plan
                </button>
            </div>

            {/* Demo Notice */}
            <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                <p>
                    These are sample pricing records for UI development. Prices are not
                    live-verified. Changes currently remain in local React state only.
                </p>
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
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search tool, company or plan..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Verified">Verified</option>
                        <option value="Pending">Pending</option>
                        <option value="Needs Review">Needs Review</option>
                    </select>

                    <select
                        value={modelFilter}
                        onChange={(e) => setModelFilter(e.target.value)}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="All">All Pricing Models</option>
                        <option value="Free">Free</option>
                        <option value="Freemium">Freemium</option>
                        <option value="Paid">Paid</option>
                    </select>
                </div>
            </div>

            {/* Pricing Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-5 py-4">
                    <h2 className="font-semibold text-gray-900">Pricing Plans</h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Showing {filteredPricing.length} pricing records
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1050px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Tool / Company</th>
                                <th className="px-5 py-4">Plan</th>
                                <th className="px-5 py-4">Price</th>
                                <th className="px-5 py-4">Model</th>
                                <th className="px-5 py-4">Source</th>
                                <th className="px-5 py-4">Last Verified</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredPricing.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-gray-900">{item.tool}</p>
                                        <p className="mt-1 text-xs text-gray-500">{item.company}</p>
                                    </td>

                                    <td className="px-5 py-4 font-medium text-gray-700">
                                        {item.plan}
                                    </td>

                                    <td className="px-5 py-4 font-semibold text-gray-900">
                                        {item.price === 0
                                            ? "Free"
                                            : `${item.currency} ${item.price} / ${item.interval}`}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">{item.model}</td>
                                    <td className="px-5 py-4 text-gray-600">{item.source}</td>
                                    <td className="px-5 py-4 text-gray-600">{item.verified}</td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => openEditModal(item)}
                                                title="Edit pricing"
                                                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            {item.status !== "Verified" && (
                                                <button
                                                    onClick={() => updateStatus(item.id, "Verified")}
                                                    title="Mark verified"
                                                    className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                                                >
                                                    <ShieldCheck size={17} />
                                                </button>
                                            )}

                                            {item.status === "Verified" && (
                                                <button
                                                    onClick={() => updateStatus(item.id, "Needs Review")}
                                                    title="Flag for review"
                                                    className="rounded-lg p-2 text-orange-600 hover:bg-orange-50"
                                                >
                                                    <AlertCircle size={17} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredPricing.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                                        No pricing records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add / Edit Modal */}
            {(showAddModal || selectedPlan) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    {selectedPlan ? "Edit Pricing Plan" : "Add Pricing Plan"}
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Enter pricing details and source information.
                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {[
                                    ["tool", "AI Tool Name"],
                                    ["company", "Company Name"],
                                    ["plan", "Plan Name"],
                                ].map(([key, label]) => (
                                    <div key={key}>
                                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                            {label}
                                        </label>
                                        <input
                                            required
                                            value={form[key]}
                                            onChange={(e) =>
                                                setForm({ ...form, [key]: e.target.value })
                                            }
                                            placeholder={`Enter ${label.toLowerCase()}`}
                                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                ))}

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Price
                                    </label>
                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={form.price}
                                        onChange={(e) =>
                                            setForm({ ...form, price: e.target.value })
                                        }
                                        placeholder="Enter price"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                {[
                                    {
                                        key: "currency",
                                        label: "Currency",
                                        options: ["USD", "INR", "EUR", "GBP"],
                                    },
                                    {
                                        key: "interval",
                                        label: "Billing Interval",
                                        options: ["Monthly", "Yearly", "Lifetime", "Free"],
                                    },
                                    {
                                        key: "model",
                                        label: "Pricing Model",
                                        options: ["Free", "Freemium", "Paid"],
                                    },
                                    {
                                        key: "source",
                                        label: "Pricing Source",
                                        options: [
                                            "Official Website",
                                            "Company Blog",
                                            "Official API",
                                            "Other",
                                        ],
                                    },
                                ].map((field) => (
                                    <div key={field.key}>
                                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                            {field.label}
                                        </label>
                                        <select
                                            value={form[field.key]}
                                            onChange={(e) =>
                                                setForm({ ...form, [field.key]: e.target.value })
                                            }
                                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                                        >
                                            {field.options.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                                >
                                    {selectedPlan ? "Save Changes" : "Add Pricing"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
