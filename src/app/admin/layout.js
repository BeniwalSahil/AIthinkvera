"use client"

import { useState } from "react";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";
import AdminGuard from "@/components/providers/AdminGuard";

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <AdminGuard>
            <div className="min-h-screen bg-[#F8F9FC]">
                <AdminSidebar
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />
                <div className="min-h-screen lg:pl-[260px]">
                    <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
                    <main className="mx-auto w-full max-w-[1800px] p-4 sm:p-6 lg:p-8">

                        {children}
                    </main>
                </div>
            </div>
        </AdminGuard>
    );
}