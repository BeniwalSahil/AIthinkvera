
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Plus, X } from "lucide-react";

export default function AddToolPage() {
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        category: "",
        website: "",
        pricing: "Freemium",
        status: "Pending",
        description: "",
        logo: "",
        features: [""],
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFeatureChange = (index, value) => {
        const updatedFeatures = [...formData.features];
        updatedFeatures[index] = value;

        setFormData((prev) => ({
            ...prev,
            features: updatedFeatures,
        }));
    };

    const addFeature = () => {
        setFormData((prev) => ({
            ...prev,
            features: [...prev.features, ""],
        }));
    };

    const removeFeature = (index) => {
        setFormData((prev) => ({
            ...prev,
            features: prev.features.filter((_, i) => i !== index),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validFeatures = formData.features.filter(
            (feature) => feature.trim() !== ""
        );

        const finalData = {
            ...formData,
            features: validFeatures,
        };

        console.log("New AI Tool:", finalData);

        alert("Demo: AI Tool form submitted successfully!");
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

    return (
        <div className="mx-auto max-w-5xl space-y-6">

            {/* Header */}
            <div>
                <Link
                    href="/admin/tools"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-purple-600"
                >
                    <ArrowLeft size={17} />
                    Back to AI Tools
                </Link>

                <h1 className="text-2xl font-bold text-slate-900">
                    Add New AI Tool
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Add a new AI product to the Aithinkvera directory.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Basic Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Basic Information
                    </h2>

                    <p className="mb-6 mt-1 text-sm text-slate-500">
                        Enter the basic details of the AI tool.
                    </p>

                    <div className="grid gap-5 sm:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Tool Name *
                            </label>
                            <input
                                required
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. ChatGPT"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Company Name *
                            </label>
                            <input
                                required
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="e.g. OpenAI"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Category *
                            </label>
                            <select
                                required
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select Category</option>
                                <option value="AI Chatbot">AI Chatbot</option>
                                <option value="AI Image">AI Image</option>
                                <option value="AI Coding">AI Coding</option>
                                <option value="AI Video">AI Video</option>
                                <option value="AI Design">AI Design</option>
                                <option value="AI Research">AI Research</option>
                                <option value="AI Audio">AI Audio</option>
                                <option value="AI Business">AI Business</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Website URL *
                            </label>
                            <input
                                required
                                type="url"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://example.com"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Pricing Model
                            </label>
                            <select
                                name="pricing"
                                value={formData.pricing}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option>Free</option>
                                <option>Freemium</option>
                                <option>Paid</option>
                                <option>Contact for Pricing</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Publishing Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option>Pending</option>
                                <option>Published</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-medium">
                                Logo URL
                            </label>
                            <input
                                name="logo"
                                value={formData.logo}
                                onChange={handleChange}
                                placeholder="https://example.com/logo.png"
                                className={inputClass}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-medium">
                                Tool Description *
                            </label>
                            <textarea
                                required
                                rows={5}
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe what this AI tool does..."
                                className={inputClass}
                            />
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Key Features
                    </h2>

                    <p className="mb-5 mt-1 text-sm text-slate-500">
                        Add the important features of this AI tool.
                    </p>

                    <div className="space-y-3">
                        {formData.features.map((feature, index) => (
                            <div key={index} className="flex gap-2">
                                <input
                                    value={feature}
                                    onChange={(e) =>
                                        handleFeatureChange(index, e.target.value)
                                    }
                                    placeholder={`Feature ${index + 1}`}
                                    className={inputClass}
                                />

                                {formData.features.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeFeature(index)}
                                        className="rounded-xl border border-slate-200 px-3 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <X size={18} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={addFeature}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700"
                    >
                        <Plus size={17} />
                        Add Another Feature
                    </button>
                </section>

                {/* Submit */}
                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <Link
                        href="/admin/tools"
                        className="rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                    >
                        <Save size={17} />
                        Save AI Tool
                    </button>
                </div>

            </form>
        </div>
    );
}
