
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import { toast } from "sonner";

const AdminAuthContext = createContext(null);

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

export function AdminAuthProvider({ children }) {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check logged-in admin from backend
    const checkAdmin = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/auth/me`, {
                method: "GET",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                setAdmin(null);
                return false;
            }

            setAdmin(data.admin);
            return true;
        } catch (error) {
            console.error("Admin authentication error:", error);
            setAdmin(null);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    // Check session when application loads
    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void checkAdmin();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [checkAdmin]);

    // Logout admin
    const logout = async () => {
        try {
            const response = await fetch(`${API_URL}/auth/logout`, {
                method: "POST",
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            setAdmin(null);
            toast.success("Logged out successfully.");
            return true;
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Logout failed.");
            return false;
        }
    };

    return (
        <AdminAuthContext.Provider
            value={{
                admin,
                loading,
                isAuthenticated: !!admin,
                checkAdmin,
                logout,
            }}
        >
            {children}
        </AdminAuthContext.Provider>
    );
}

export function useAdminAuth() {
    const context = useContext(AdminAuthContext);

    if (!context) {
        throw new Error(
            "useAdminAuth must be used inside AdminAuthProvider"
        );
    }

    return context;
}
