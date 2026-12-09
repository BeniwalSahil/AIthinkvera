
"use client";

import { useState } from "react";
import {
    Bell,
    Search,
    CheckCheck,
    Trash2,
    FileText,
    DollarSign,
    Building2,
    Sparkles,
    Clock,
    Filter,
    Check,
} from "lucide-react";

const initialNotifications = [
    {
        id: 1,
        title: "New Tool Submission",
        message: "A new AI tool named AI Writer Pro has been submitted for review.",
        type: "Submission",
        time: "5 minutes ago",
        date: "Today",
        unread: true,
    },
    {
        id: 2,
        title: "Pricing Update Required",
        message: "Pricing information for some AI tools requires verification.",
        type: "Pricing",
        time: "30 minutes ago",
        date: "Today",
        unread: true,
    },
    {
        id: 3,
        title: "New Company Discovered",
        message: "A new AI company has been added to the discovery queue.",
        type: "Company",
        time: "2 hours ago",
        date: "Today",
        unread: true,
    },
    {
        id: 4,
        title: "Tool Information Updated",
        message: "Company information for an AI tool was updated successfully.",
        type: "Tool",
        time: "Yesterday",
        date: "Yesterday",
        unread: false,
    },
    {
        id: 5,
        title: "New Submission Received",
        message: "A new AI company submission is waiting for admin approval.",
        type: "Submission",
        time: "Yesterday",
        date: "Yesterday",
        unread: false,
    },
    {
        id: 6,
        title: "Pricing Verification Completed",
        message: "AI tool pricing information has been verified.",
        type: "Pricing",
        time: "2 days ago",
        date: "Earlier",
        unread: false,
    },
    {
        id: 7,
        title: "Discovery Scan Completed",
        message: "The AI discovery scan has completed successfully.",
        type: "Tool",
        time: "3 days ago",
        date: "Earlier",
        unread: false,
    },
];

const iconMap = {
    Submission: FileText,
    Pricing: DollarSign,
    Company: Building2,
    Tool: Sparkles,
};

const colorMap = {
    Submission: "bg-blue-50 text-blue-600",
    Pricing: "bg-amber-50 text-amber-600",
    Company: "bg-purple-50 text-purple-600",
    Tool: "bg-green-50 text-green-600",
};

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [selected, setSelected] = useState([]);

    const unreadCount = notifications.filter(
        (item) => item.unread
    ).length;

    const filteredNotifications = notifications.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.message.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" ||
            (filter === "Unread" && item.unread) ||
            (filter === "Read" && !item.unread) ||
            item.type === filter;

        return matchesSearch && matchesFilter;
    });

    const toggleRead = (id) => {
        setNotifications((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, unread: !item.unread }
                    : item
            )
        );
    };

    const markAllRead = () => {
        setNotifications((prev) =>
            prev.map((item) => ({ ...item, unread: false }))
        );
    };

    const deleteNotification = (id) => {
        setNotifications((prev) =>
            prev.filter((item) => item.id !== id)
        );

        setSelected((prev) => prev.filter((item) => item !== id));
    };

    const toggleSelect = (id) => {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const deleteSelected = () => {
        setNotifications((prev) =>
            prev.filter((item) => !selected.includes(item.id))
        );
        setSelected([]);
    };

    const markSelectedRead = () => {
        setNotifications((prev) =>
            prev.map((item) =>
                selected.includes(item.id)
                    ? { ...item, unread: false }
                    : item
            )
        );
        setSelected([]);
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Notifications
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage all your admin notifications and updates.
                    </p>
                </div>

                <button
                    onClick={markAllRead}
                    disabled={unreadCount === 0}
                    className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <CheckCheck size={17} />
                    Mark All as Read
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Total Notifications</p>
                    <h2 className="mt-2 text-3xl font-bold text-gray-900">
                        {notifications.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Unread Notifications</p>
                    <h2 className="mt-2 text-3xl font-bold text-purple-600">
                        {unreadCount}
                    </h2>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Read Notifications</p>
                    <h2 className="mt-2 text-3xl font-bold text-green-600">
                        {notifications.length - unreadCount}
                    </h2>
                </div>
            </div>

            {/* Notifications List */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                {/* Filters */}
                <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">

                    <div className="relative w-full lg:max-w-sm">
                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search notifications..."
                            className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-purple-500"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Filter size={17} className="text-gray-400" />

                        {["All", "Unread", "Read", "Submission", "Pricing", "Company", "Tool"].map((item) => (
                            <button
                                key={item}
                                onClick={() => setFilter(item)}
                                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${filter === item
                                    ? "bg-purple-600 text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Bulk Actions */}
                {selected.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100 bg-purple-50 px-5 py-3">
                        <p className="text-sm font-semibold text-purple-700">
                            {selected.length} notifications selected
                        </p>

                        <div className="flex gap-2">
                            <button
                                onClick={markSelectedRead}
                                className="flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-purple-600"
                            >
                                <Check size={14} />
                                Mark Read
                            </button>

                            <button
                                onClick={deleteSelected}
                                className="flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-red-600"
                            >
                                <Trash2 size={14} />
                                Delete
                            </button>
                        </div>
                    </div>
                )}

                {/* List Header */}
                <div className="hidden grid-cols-[40px_1fr_120px_130px] items-center border-b border-gray-100 bg-gray-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 md:grid">
                    <span>Select</span>
                    <span>Notification Details</span>
                    <span>Status</span>
                    <span>Actions</span>
                </div>

                {/* Items */}
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((item) => {
                        const Icon = iconMap[item.type];

                        return (
                            <div
                                key={item.id}
                                className={`grid grid-cols-1 gap-3 border-b border-gray-100 px-5 py-5 transition hover:bg-gray-50 md:grid-cols-[40px_1fr_120px_130px] md:items-center ${item.unread ? "bg-purple-50/20" : ""
                                    }`}
                            >
                                <div>
                                    <input
                                        type="checkbox"
                                        checked={selected.includes(item.id)}
                                        onChange={() => toggleSelect(item.id)}
                                        className="h-4 w-4 accent-purple-600"
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colorMap[item.type]}`}>
                                        <Icon size={20} />
                                    </div>

                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className={`text-sm ${item.unread ? "font-bold text-gray-900" : "font-semibold text-gray-700"}`}>
                                                {item.title}
                                            </h3>

                                            {item.unread && (
                                                <span className="h-2 w-2 rounded-full bg-purple-600" />
                                            )}
                                        </div>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            {item.message}
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <Clock size={12} />
                                                {item.time}
                                            </span>
                                            <span>{item.date}</span>
                                            <span>{item.type}</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.unread
                                        ? "bg-purple-50 text-purple-700"
                                        : "bg-green-50 text-green-700"
                                        }`}>
                                        {item.unread ? "Unread" : "Read"}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => toggleRead(item.id)}
                                        title={item.unread ? "Mark as read" : "Mark as unread"}
                                        className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-purple-50 hover:text-purple-600"
                                    >
                                        <Check size={16} />
                                    </button>

                                    <button
                                        onClick={() => deleteNotification(item.id)}
                                        title="Delete notification"
                                        className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="px-5 py-16 text-center">
                        <Bell size={36} className="mx-auto text-gray-300" />
                        <h3 className="mt-4 font-bold text-gray-700">
                            No notifications found
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            Try changing your search or filter.
                        </p>
                    </div>
                )}

                {/* Footer */}
                <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-gray-500">
                        Showing {filteredNotifications.length} of {notifications.length} notifications
                    </p>
                    <p className="text-xs text-gray-400">
                        Demo notification data
                    </p>
                </div>

            </div>
        </div>
    );
}
