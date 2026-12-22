
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Eye, EyeOff, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function AuthModal({ isOpen, onClose, onSuccess }) {
    const [activeTab, setActiveTab] = useState("login");
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || typeof document === "undefined") {
        return null;
    }
    // Testing (Testing purpose only code review area new area setup cross)
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            activeTab === "register" &&
            formData.password !== formData.confirmPassword
        ) {
            toast.error("Passwords do not match!");
            return;
        }

        onSuccess?.();
    };

    return createPortal(
        <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >

            <div
                className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="auth-modal-title"
            >

                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-5 top-5 rounded-full p-2 text-gray-500 hover:bg-gray-100"
                >
                    <X size={20} />
                </button>

                <div className="mb-6 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 bg-purple-600 text-white">
                        <Sparkles size={28} />
                    </div>

                    <h2 id="auth-modal-title" className="text-2xl font-bold text-gray-900">
                        Welcome to Aithinkvera
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Discover the world of Artificial Intelligence
                    </p>
                </div>

                <div className="mb-6 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
                    <button
                        type="button"
                        onClick={() => setActiveTab("login")}
                        className={`rounded-lg py-2.5 text-sm font-semibold ${activeTab === "login"
                            ? "bg-purple-600 text-white shadow"
                            : "text-gray-500"
                            }`}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("register")}
                        className={`rounded-lg py-2.5 text-sm font-semibold ${activeTab === "register"
                            ? "bg-purple-600 text-white shadow"
                            : "text-gray-500"
                            }`}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {activeTab === "register" && (
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                        />
                    )}

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                    />

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none focus:border-indigo-500"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-3.5 text-gray-500"
                        >
                            {showPassword
                                ? <EyeOff size={19} />
                                : <Eye size={19} />
                            }
                        </button>
                    </div>

                    {activeTab === "register" && (
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm Password"
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                        />
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-purple-600 text-white shadow py-3.5 font-semibold text-white hover:bg-indigo-700"
                    >
                        {activeTab === "login"
                            ? "Login to Account"
                            : "Create Account"}
                    </button>
                </form>

                <p className="mt-5 text-center text-xs text-gray-500">
                    By continuing, you agree to our Terms & Privacy Policy.
                </p>

            </div>
        </div>,
        document.body
    );
}
