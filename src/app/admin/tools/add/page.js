
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { createTool, getToolById, updateTool } from "../../../services/toolService";
import { getCategories } from "../../../services/categoryService";

const slugify = (value) =>
    value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

function AddToolForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get("edit");
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        category: "",
        websiteUrl: "",
        pricing: "Freemium",
        status: "active",
        featured: false,
        description: "",
        logo: "",
        features: [""],
    });
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const loadFormData = async () => {
            try {
                const [categoryResult, tool] = await Promise.all([
                    getCategories(),
                    editId ? getToolById(editId) : Promise.resolve(null),
                ]);

                if (active) {
                    setCategories(categoryResult.categories || []);

                    if (tool) {
                        setFormData({
                            name: tool.name || "",
                            company: tool.company || "",
                            category: tool.category?._id || tool.category || "",
                            websiteUrl: tool.websiteUrl || "",
                            pricing: tool.pricing || "Freemium",
                            status: tool.status || "active",
                            featured: Boolean(tool.featured),
                            description: tool.description || "",
                            logo: tool.logo || "",
                            features: tool.features?.length
                                ? tool.features
                                : tool.tags?.length
                                    ? tool.tags
                                    : [""],
                        });
                    }
                }
            } catch (err) {
                if (active) {
                    setError(err.message || "Failed to load categories.");
                    toast.error(err.message || "Failed to load tool form data.");
                }
            } finally {
                if (active) {
                    setLoadingCategories(false);
                }
            }
        };

        void loadFormData();

        return () => {
            active = false;
        };
    }, [editId]);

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

    const handleSubmit = async (e) => {
        e.preventDefault();


        const validFeatures = formData.features.filter(
            (feature) => feature.trim() !== ""
        );

        try {
            setSaving(true);
            setError("");

            const payload = {
                name: formData.name.trim(),
                slug: slugify(formData.name),
                description: formData.description.trim(),
                logo: formData.logo.trim(),
                websiteUrl: formData.websiteUrl.trim(),
                company: formData.company.trim(),
                category: formData.category,
                pricing: formData.pricing,
                tags: validFeatures,
                features: validFeatures,
                status: formData.status,
                featured: formData.featured,
            };

            if (editId) {
                await updateTool(editId, payload);
                toast.success("AI tool updated successfully.");
            } else {
                await createTool(payload);
                toast.success("AI tool created successfully.");
            }

            router.push("/admin/tools");
        } catch (err) {
            setError(err.message || "Failed to create tool.");
            toast.error(err.message || "Failed to save AI tool.");
        } finally {
            setSaving(false);
        }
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
                    {editId ? "Edit AI Tool" : "Add New AI Tool"}
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Add a new AI product to the Aithinkvera directory.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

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

                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select Category</option>
                                {categories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            {loadingCategories && (
                                <p className="mt-1 text-xs text-slate-500">Loading categories...</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Website URL *
                            </label>
                            <input
                                required
                                type="url"
                                name="websiteUrl"
                                value={formData.websiteUrl}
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
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        <label className="flex items-center gap-3 text-sm font-medium text-slate-700 sm:col-span-2">
                            <input
                                type="checkbox"
                                name="featured"
                                checked={formData.featured}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        featured: e.target.checked,
                                    }))
                                }
                                className="h-4 w-4 accent-purple-600"
                            />
                            Feature this tool in the public directory
                        </label>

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
                        disabled={saving || loadingCategories}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Save size={17} />
                        {saving ? "Saving..." : editId ? "Update AI Tool" : "Save AI Tool"}
                    </button>
                </div>

            </form>
        </div>
    );
}

export default function AddToolPage() {
    return (
        <Suspense fallback={<div className="mx-auto max-w-5xl" />}>
            <AddToolForm />
        </Suspense>
    );
}
