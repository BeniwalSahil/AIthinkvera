
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Sparkles,
    Send,
    CheckCircle2,
    ArrowLeft,
} from "lucide-react";

import VisitOfficialWebsite from "@/components/auth/VisitOfficialWebsite";
const initialForm = {
    name: "",
    website: "",
    category: "",
    pricing: "",
    description: "",
    email: "",
};

export default function SubmitToolPage() {
    const [formData, setFormData] = useState(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const categories = ["AI Chatbot", "AI Image", "AI Coding", "AI Design", "AI Video", "AI Audio", "AI Research",];

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        Object.entries(formData).forEach(([key, value]) => {
            if (!value.trim()) {
                newErrors[key] = "This field is required.";
            }
        });

        try {
            const url = new URL(formData.website);
            if (!["http:", "https:"].includes(url.protocol)) {
                newErrors.website = "Enter a valid website URL.";
            }
        } catch {
            newErrors.website = "Enter a valid website URL.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address.";
        }

        if (formData.description.trim().length < 30) {
            newErrors.description =
                "Description must contain at least 30 characters.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // I can create only frontend demo only not in backend
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* hero setuop */}
            <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 px-5 py-16 text-center text-white">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
                    <Sparkles size={16} />
                    Grow With AIthinkvera
                </span>
                <h1 className="mt-5 text-4xl font-bold md:text-5xl">
                    Submit Your AI Tool
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-slate-300">
                    Have an amazing AI product? Share it with our community and help
                    people discover your innovation.
                </p>
            </section>

            {/* Form  steup*/}
            <section className="mx-auto max-w-3xl px-5 py-14">
                {submitted ? (
                    <div className="rounded-3xl border border-green-200 bg-white p-10 text-center shadow-sm">
                        <CheckCircle2 size={55} className="mx-auto text-green-500" />
                        <h2 className="mt-5 text-2xl font-bold text-slate-900">
                            Submission Received!
                        </h2>

                        <p className="mt-3 leading-7 text-slate-500">
                            Thanks for submitting {formData.name}. This is a frontend demo.
                            Your submission has not been sent to a server yet.
                        </p>

                        <button onClick={() => { setFormData(initialForm); setErrors({}); setSubmitted(false); }} className="mt-7 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700">
                            Submit Another Tool
                        </button>
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-slate-900">
                                Tool Information
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Fill in the details below to submit your AI product.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Tool Name add here new tools*/}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Tool Name *
                                </label>

                                <input name="name" value={formData.name} onChange={handleChange} placeholder="e.g. ChatGPT" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500" />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                                )}
                            </div>

                            {/* Website */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Official Website *
                                </label>

                                <input name="website" value={formData.website} onChange={handleChange} placeholder="https://example.com" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500" />
                                {errors.website && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.website}
                                    </p>
                                )}
                            </div>

                            {/* price and category */}
                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Category *
                                    </label>

                                    <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-purple-500">
                                        <option value="">Select Category</option>
                                        {categories.map((category) => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.category && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.category}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Pricing *
                                    </label>

                                    <select name="pricing" value={formData.pricing} onChange={handleChange} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-purple-500">
                                        <option value="">Select Pricing</option>
                                        <option value="Free">Free</option>
                                        <option value="Freemium">Freemium</option>
                                        <option value="Paid">Paid</option>
                                        <option value="Open Source">Open Source</option>
                                    </select>

                                    {errors.pricing && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.pricing}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {/* des */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Tool Description *
                                </label>

                                <textarea name="description" value={formData.description} onChange={handleChange} rows={5}
                                    placeholder="Explain what your AI tool does and how it helps users..."
                                    className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500"
                                />

                                <p className="mt-1 text-xs text-slate-400">
                                    Minimum 30 characters.
                                </p>

                                {errors.description && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Contact Email *
                                </label>

                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500"
                                />

                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                                )}
                            </div>
                            {/* <VisitOfficialWebsite
                                buttonText="Submit AI Tool"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white transition hover:bg-purple-700"
                                onAuthenticated={handleSubmit}
                            /> */}
                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white transition hover:bg-purple-700"
                            >
                                Submit AI Tool
                                <Send size={18} />
                            </button>
                            <p className="text-center text-xs text-slate-400">
                                Frontend demo only. Your details are not stored or transmitted.
                            </p>
                        </form>
                    </div>
                )}
            </section>
        </div>
    );
}
