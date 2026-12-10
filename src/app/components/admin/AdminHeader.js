
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/context/AdminAuthContext";
import NotificationDropdown from "./NotificationDropdown";
import {
    Menu,
    Bell,
    Search,
    ChevronDown,
    User,
    Settings,
    LogOut,
} from "lucide-react";



export default function AdminHeader({ onMenuClick }) {
    const [profileOpen, setProfileOpen] = useState(false);
    const router = useRouter();
    const { admin, logout } = useAdminAuth();

    const handleLogout = async () => {
        await logout();
        setProfileOpen(false);
        router.replace("/admin-login");
    };

    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur-md sm:px-8">

            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                >
                    <Menu size={22} />
                </button>

                <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 md:flex">
                    <Search size={17} className="text-gray-400" />
                    <input
                        placeholder="Search anything...."
                        className="w-56 bg-transparent text-sm outline-none"
                    />
                </div>

                <h2 className="text-lg font-bold text-gray-800 md:hidden">
                    Dashboard
                </h2>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <NotificationDropdown />
                {/* <button className="relative rounded-xl border border-gray-200 p-2.5 text-gray-500 hover:bg-gray-50">
                    <Bell size={19} />
                    <NotificationDropdown />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button> */}

                <div className="hidden h-8 w-px bg-gray-200 sm:block" />

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="flex items-center gap-2"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                            {(admin?.name || "A").charAt(0).toUpperCase()}
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-xs font-bold text-gray-800">
                                {admin?.name || "Admin User"}
                            </p>
                            <p className="text-[10px] text-gray-400">
                                Super Admin
                            </p>
                        </div>

                        <ChevronDown
                            size={15}
                            className={`hidden text-gray-400 transition-transform sm:block ${profileOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {profileOpen && (
                        <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl">

                            <div className="border-b border-gray-100 px-4 py-3">
                                <p className="text-sm font-bold text-gray-800">
                                    {admin?.name || "Admin User"}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {admin?.email || ""}
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setProfileOpen(false);
                                    router.push("/admin/settings");
                                }}
                                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
                            >
                                <User size={17} />
                                My Profile
                            </button>

                            <button
                                onClick={() => {
                                    setProfileOpen(false);
                                    router.push("/admin/settings");
                                }}
                                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
                            >
                                <Settings size={17} />
                                Settings
                            </button>

                            <div className="my-1 border-t border-gray-100" />

                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
                            >
                                <LogOut size={17} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
