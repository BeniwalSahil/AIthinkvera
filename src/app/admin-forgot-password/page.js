
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, KeyRound } from "lucide-react";

export default function AdminForgotPassword() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Frontend demo only
        setSubmitted(true);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F6FA] px-4 py-10">
            <div className="w-full max-w-md">

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        Aithink<span className="text-purple-600">vera</span>
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Admin Account Recovery
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8">

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                        <KeyRound size={26} />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900">
                        Forgot Password?
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Enter your registered email address. We will help you
                        recover your admin account.
                    </p>

                    {!submitted ? (
                        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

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
                                        required
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                            >
                                Send Recovery Request
                            </button>

                        </form>
                    ) : (
                        <div className="mt-7 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                            Recovery request submitted in demo mode.
                            Actual password recovery will be connected with
                            the backend later.
                        </div>
                    )}

                    <Link
                        href="/admin-login"
                        className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700"
                    >
                        <ArrowLeft size={16} />
                        Back to Login
                    </Link>

                </div>
            </div>
        </div>
    );
}
