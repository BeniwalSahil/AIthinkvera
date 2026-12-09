
"use client";
import Link from "next/link";

import { useState } from "react";
import {
    Bell,
    Check,
    CheckCheck,
    X,
    ExternalLink,
    Clock,
    Sparkles,
    Building2,
    DollarSign,
    FileText,
} from "lucide-react";

const initialNotifications = [
    {
        id: 1,
        title: "New Tool Submission",
        message: "A new AI tool has been submitted for review.",
        time: "5 minutes ago",
        type: "submission",
        unread: true,
    },
    {
        id: 2,
        title: "Pricing Update Required",
        message: "Some AI tools have outdated pricing information.",
        time: "30 minutes ago",
        type: "pricing",
        unread: true,
    },
    {
        id: 3,
        title: "New Company Discovered",
        message: "A new AI company was added to the discovery queue.",
        time: "2 hours ago",
        type: "company",
        unread: true,
    },
    {
        id: 4,
        title: "Tool Information Updated",
        message: "AI tool information has been updated successfully.",
        time: "Yesterday",
        type: "tool",
        unread: false,
    },
];

const notificationIcons = {
    submission: FileText,
    pricing: DollarSign,
    company: Building2,
    tool: Sparkles,
};

const notificationColors = {
    submission: "bg-blue-50 text-blue-600",
    pricing: "bg-amber-50 text-amber-600",
    company: "bg-purple-50 text-purple-600",
    tool: "bg-green-50 text-green-600",
};

export default function NotificationDropdown() {
    const [open, setOpen] = useState(false);
    const [notifications, setNotifications] = useState(initialNotifications);

    const unreadCount = notifications.filter(
        (item) => item.unread
    ).length;

    const markAsRead = (id) => {
        setNotifications((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, unread: false } : item
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications((prev) =>
            prev.map((item) => ({ ...item, unread: false }))
        );
    };

    const removeNotification = (id) => {
        setNotifications((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    return (
        <div className="relative">

            {/* Notification Button */}
            <button
                onClick={() => setOpen(!open)}
                className="relative rounded-xl border border-gray-200 p-2.5 text-gray-500 hover:bg-gray-50"
            >
                <Bell size={19} />

                {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                        {unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            {open && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setOpen(false)}
                    />

                    <div className="absolute right-0 top-14 z-50 w-[340px] max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:w-[390px]">

                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Notifications
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    You have {unreadCount} unread notifications
                                </p>
                            </div>

                            <button
                                onClick={() => setOpen(false)}
                                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                            <span className="text-xs font-semibold text-gray-500">
                                Recent Activity
                            </span>

                            <button
                                onClick={markAllAsRead}
                                className="flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700"
                            >
                                <CheckCheck size={14} />
                                Mark all as read
                            </button>
                        </div>

                        {/* Notification List */}
                        <div className="max-h-[400px] overflow-y-auto">

                            {notifications.length > 0 ? (
                                notifications.map((item) => {
                                    const Icon = notificationIcons[item.type];

                                    return (
                                        <div
                                            key={item.id}
                                            className={`group flex gap-3 border-b border-gray-50 px-5 py-4 transition hover:bg-gray-50 ${item.unread ? "bg-purple-50/30" : ""
                                                }`}
                                        >
                                            <div
                                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${notificationColors[item.type]
                                                    }`}
                                            >
                                                <Icon size={19} />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-2">
                                                    <p className="text-sm font-bold text-gray-800">
                                                        {item.title}
                                                    </p>

                                                    {item.unread && (
                                                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-purple-600" />
                                                    )}
                                                </div>

                                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                                    {item.message}
                                                </p>

                                                <div className="mt-2 flex items-center justify-between">
                                                    <span className="flex items-center gap-1 text-[10px] text-gray-400">
                                                        <Clock size={12} />
                                                        {item.time}
                                                    </span>

                                                    <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                                                        {item.unread && (
                                                            <button
                                                                onClick={() => markAsRead(item.id)}
                                                                title="Mark as read"
                                                                className="rounded-md p-1.5 text-gray-400 hover:bg-purple-100 hover:text-purple-600"
                                                            >
                                                                <Check size={15} />
                                                            </button>
                                                        )}

                                                        <button
                                                            onClick={() => removeNotification(item.id)}
                                                            title="Remove notification"
                                                            className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                                                        >
                                                            <X size={15} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="px-5 py-12 text-center">
                                    <Bell
                                        size={30}
                                        className="mx-auto text-gray-300"
                                    />
                                    <p className="mt-3 text-sm font-semibold text-gray-700">
                                        No notifications
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400">
                                        You re all caught up!
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <Link
                            href="/admin/notifications"
                            onClick={() => setOpen(false)}
                            className="flex w-full items-center justify-center gap-2 border-t border-gray-100 py-3.5 text-sm font-bold text-purple-600 hover:bg-purple-50"
                        >
                            View All Notifications
                        </Link>

                    </div>
                </>
            )}
        </div>
    );
}
