
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    User,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    UserPlus,
} from "lucide-react";
import { toast } from "sonner";

export default function AdminSignup() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSignup = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }

        if (formData.password.length < 8) {
            toast.error("Password must contain at least 8 characters.");
            return;
        }

        // Frontend demo only
        toast.success("Signup form submitted successfully!");

        router.push("/admin-login");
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
                        Admin Account Registration
                    </p>
                </div>

                {/* Signup Card */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8">

                    <div className="mb-7">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Create Admin Account
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Enter your details to create an account.
                        </p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-5">

                        {/* Full Name */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">
                                <User size={18} className="text-gray-400" />

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">
                                <Mail size={18} className="text-gray-400" />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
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
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create password"
                                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-gray-400 hover:text-gray-700"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Confirm Password
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">
                                <LockKeyhole size={18} className="text-gray-400" />

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    className="text-gray-400 hover:text-gray-700"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <label className="flex items-start gap-2 text-sm text-gray-600">
                            <input
                                type="checkbox"
                                required
                                className="mt-1 accent-purple-600"
                            />
                            <span>
                                I agree to the Terms & Conditions and Privacy Policy.
                            </span>
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                        >
                            <UserPlus size={18} />
                            Create Account
                        </button>

                    </form>

                    <div className="mt-7 border-t border-gray-100 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Already have an account?{" "}
                            <Link
                                href="/admin-login"
                                className="font-bold text-purple-600 hover:text-purple-700"
                            >
                                Sign In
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
