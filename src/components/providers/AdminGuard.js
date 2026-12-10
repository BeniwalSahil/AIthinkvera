"use client"

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/context/AdminAuthContext";

export default function AdminGuard({ children }) {
    const { admin, loading, isAuthenticated } = useAdminAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.replace("/admin-login");
        }
    }, [loading, isAuthenticated, router]);

    // wait until backend verifies the session  
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Checking authentication....</p>
            </div>
        );
    }
    // dont render dashboard if admin is not authenticated
    if (!admin) {
        return null;
    }

    return children;
}

