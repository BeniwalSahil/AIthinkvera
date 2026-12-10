"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    BrainCircuit,
    Building2,
    Tags,
    Inbox,
    DollarSign,
    History,
    Settings,
    Sparkles,
    Users,
    Search,
    ChevronLeft,
    LogOut,
    Globe,
    Radar,
    Bell,
} from "lucide-react";

const menuItems = [
    {
        title: "MAIN MENU",
        items: [
            { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
            { name: "AI Tools", href: "/admin/tools", icon: BrainCircuit },
            { name: "Companies", href: "/admin/companies", icon: Building2 },
            { name: "Categories", href: "/admin/categories", icon: Tags },
        ],
    },
    {
        title: "MANAGEMENT",
        items: [
            { name: "Submissions", href: "/admin/submissions", icon: Inbox },
            { name: "Discovery Queue", href: "/admin/discovery", icon: Radar },
            { name: "Pricing Management", href: "/admin/pricing", icon: DollarSign },
            { name: "Update History", href: "/admin/history", icon: History },
        ],
    },
    {
        title: "SYSTEM",
        items: [
            { name: "Notifications", href: "/admin/notifications", icon: Bell },
            { name: "Admin Users", href: "/admin/users", icon: Users },
            { name: "Settings", href: "/admin/settings", icon: Settings },
        ],
    },
];

export default function AdminSidebar({ open, onClose }) {
    const pathname = usePathname();

    return (
        <>
            {open && (
                <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" />
            )}

            <aside className={`fixed left-0 top-0 z-50 flex h-screen w-[260px] flex-col border-r border-gray-200 bg-white transition-transform duration-300
                ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
                <div className="flex h-[76px] items-center justify-between border-b border-gray-100 px-6">
                    <Link href="/admin" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                            <Sparkles size={22} />
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold text-gray-900">
                                AIthink<span className="text-purple-600">vera</span>
                            </h2>
                            <p className="text-[11px] text-gray-400">
                                ADMINISTRATION PANEL
                            </p>
                        </div>
                    </Link>
                    <button className="text-gray-400 lg:hidden" onClick={onClose}>
                        <ChevronLeft size={20} />
                    </button>
                </div>
                {/* <div className="px-5 pt-6"> */}
                {/* <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5"> */}
                {/* <Search size={16} className="text-gray-400" /> */}
                {/* <input placeholder="Search menu....." className="w-full bg-transparent text-sm outline-none" /> */}
                {/* <span className="text-xs text-gray-400">⌘ K</span> */}
                {/* </div> */}
                {/* </div> */}
                <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
                    {menuItems.map((group) => (
                        <div key={group.title}>
                            <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-gray-400">
                                {group.title}
                            </p>
                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                                    return (
                                        <Link key={item.href} href={item.href} onClick={onClose} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all ${active ? "bg-purple-50 text-purple-700 " : "text-gray-500 hover:bg-gray-50 hover:text-purple-600"}`}>
                                            <Icon size={18} />
                                            {item.name}
                                            {item.name === "Submissions" && (
                                                <span className="ml-auto rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-bold  text-orange-600">18</span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>
                <div className="border-t border-gray-100 p-4">
                    <Link href="/" target="_blank" className="mb-3 flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50">
                        <Globe size={17} />
                        Visit Website
                    </Link>
                    <div className="flex items-center gap-3 rounded-xl bg-gray-50  p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                            A
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-800">
                                Admin User
                            </p>
                            <p className="text-xs text-gray-400">
                                Super Admin
                            </p>
                        </div>
                        <LogOut size={17} className="text-gray-400" />
                    </div>
                </div>

            </aside >
        </>
    );
}
