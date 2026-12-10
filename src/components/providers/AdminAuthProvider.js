"use client";

import { AdminAuthProvider } from "@/context/AdminAuthContext";

export default function Providers({ children }) {
    return <AdminAuthProvider>{children}</AdminAuthProvider>;
}
