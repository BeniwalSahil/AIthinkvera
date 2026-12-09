
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

export default function AdminLogin() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        // Frontend demo login only
        localStorage.setItem(
            "adminUser",
            JSON.stringify({ email, role: "Super Admin" })
        );

        router.push("/admin");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F6FA] px-4 py-10">

            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                        Aithink<span className="text-purple-600">vera</span>
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Admin Dashboard
                    </p>
                </div>

                {/* Login Card */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8">

                    <div className="mb-7">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Welcome Back!
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Sign in to access your admin dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">
                                <Mail size={18} className="text-gray-400" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@example.com"
                                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">
                                <LockKeyhole size={18} className="text-gray-400" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-gray-400 hover:text-gray-700"
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input
                                    type="checkbox"
                                    className="accent-purple-600"
                                />
                                Remember me
                            </label>

                            <Link
                                href="/admin-forgot-password"
                                className="font-semibold text-purple-600 hover:text-purple-700"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                        >
                            Sign In
                        </button>

                    </form>

                    <div className="mt-7 border-t border-gray-100 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Dont have an admin account?{" "}
                            <Link
                                href="/admin-signup"
                                className="font-bold text-purple-600 hover:text-purple-700"
                            >
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="mt-6 text-center text-xs text-gray-400">
                    © 2026 Aithinkvera. All rights reserved.
                </p>

            </div>
        </div>
    );
}
