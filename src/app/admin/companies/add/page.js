
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
    ArrowLeft,
    Building2,
    Globe,
    Mail,
    ImagePlus,
    Save,
    X,
} from "lucide-react";
import { toast } from "sonner";
import {
    createCompany,
    getCompanyById,
    updateCompany,
} from "../../../services/companyService";

function CompanyForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get("edit");

    const [formData, setFormData] = useState({
        name: "",
        website: "",
        email: "",
        category: "",
        foundedYear: "",
        headquarters: "",
        logo: "",
        description: "",
        status: "Active",
    });


    const [loading, setLoading] = useState(false);
    const [loadingCompany, setLoadingCompany] = useState(Boolean(editId));
    const [message, setMessage] = useState({
        type: "",
        text: ""
    });

    useEffect(() => {
        if (!editId) {
            return undefined;
        }

        let active = true;

        const loadCompany = async () => {
            try {
                const result = await getCompanyById(editId);
                if (active && result.data) {
                    setFormData({
                        name: result.data.name || "",
                        website: result.data.website || "",
                        email: result.data.email || "",
                        category: result.data.category || "",
                        foundedYear: result.data.foundedYear || "",
                        headquarters: result.data.headquarters || "",
                        logo: result.data.logo || "",
                        description: result.data.description || "",
                        status: result.data.status || "Active",
                    });
                }
            } catch (error) {
                if (active) {
                    setMessage({
                        type: "error",
                        text: error.message || "Failed to load company",
                    });
                    toast.error(error.message || "Failed to load company");
                }
            } finally {
                if (active) {
                    setLoadingCompany(false);
                }
            }
        };

        void loadCompany();

        return () => {
            active = false;
        };
    }, [editId]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (loading) return;

        try {
            setLoading(true);
            setMessage({ type: "", text: "" });

            const payload = {
                ...formData,
                foundedYear: formData.foundedYear
                    ? Number(formData.foundedYear) : undefined,
            };

            const result = editId
                ? await updateCompany(editId, payload)
                : await createCompany(payload);

            setMessage({
                type: "success",
                text: result.message || "Company added successfully"
            });
            toast.success(
                result.message || (editId ? "Company updated successfully" : "Company added successfully")
            );

            setFormData({
                name: "",
                website: "",
                email: "",
                category: "",
                foundedYear: "",
                headquarters: "",
                logo: "",
                description: "",
                status: "Active"
            });

            setTimeout(() => {
                router.push("/admin/companies");
            }, 1000);

        } catch (error) {
            setMessage({
                type: "error",
                text: error.message || "Something went wrong"
            });
            toast.error(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }

    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <Link
                        href="/admin/companies"
                        className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50"
                    >
                        <ArrowLeft size={20} />
                    </Link>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {editId ? "Edit Company" : "Add New Company"}
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Add a new AI company to your directory.
                        </p>
                    </div>
                </div>

                <span className="w-fit rounded-full bg-purple-50 px-4 py-2 text-xs font-semibold text-purple-700">
                    Company Management
                </span>
            </div>

            {
                message.text && (
                    <div className={`rounded-xl p-4 text-sm font-medium ${message.type === "success" ? "bg-green-50 text-green-700 border border-green-200 " : "bg-red-50 text-red-700 border border-red-200"
                        }`}>
                        {message.text}
                    </div>
                )
            }
            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Basic Information */}
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                        <div className="rounded-xl bg-purple-50 p-2.5 text-purple-600">
                            <Building2 size={21} />
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900">
                                Basic Information
                            </h2>
                            <p className="text-xs text-gray-500">
                                Enter company details
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Company Name *
                            </label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. OpenAI"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Website URL *
                            </label>
                            <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-purple-500">
                                <Globe size={18} className="text-gray-400" />
                                <input
                                    type="url"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://example.com"
                                    required
                                    className="w-full px-3 py-3 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Contact Email
                            </label>
                            <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-purple-500">
                                <Mail size={18} className="text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="contact@example.com"
                                    className="w-full px-3 py-3 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Industry / Category *
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                            >
                                <option value="">Select Category</option>
                                <option value="AI Research">AI Research</option>
                                <option value="AI Software">AI Software</option>
                                <option value="AI Infrastructure">AI Infrastructure</option>
                                <option value="AI Automation">AI Automation</option>
                                <option value="AI Robotics">AI Robotics</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Founded Year
                            </label>
                            <input
                                type="number"
                                name="foundedYear"
                                value={formData.foundedYear}
                                onChange={handleChange}
                                placeholder="e.g. 2015"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Headquarters
                            </label>
                            <input
                                name="headquarters"
                                value={formData.headquarters}
                                onChange={handleChange}
                                placeholder="e.g. San Francisco, USA"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                            />
                        </div>

                    </div>
                </div>

                {/* Company Branding */}
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                            <ImagePlus size={21} />
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900">
                                Company Branding
                            </h2>
                            <p className="text-xs text-gray-500">
                                Add company logo and description
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Company Logo URL
                            </label>
                            <input
                                type="url"
                                name="logo"
                                value={formData.logo}
                                onChange={handleChange}
                                placeholder="https://example.com/logo.png"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                            />
                        </div>

                        {formData.logo && (
                            <div className="flex items-center gap-3">
                                {/* External user-provided URLs cannot be optimized safely by next/image. */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={formData.logo}
                                    alt="Company logo preview"
                                    className="h-16 w-16 rounded-xl border border-gray-200 object-contain p-2"
                                />
                                <span className="text-xs text-gray-500">
                                    Logo Preview
                                </span>
                            </div>
                        )}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Company Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={5}
                                required
                                placeholder="Write about this company, its AI products and services..."
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Company Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <Link
                        href="/admin/companies"
                        className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-center text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                        Cancel
                    </Link>


                    <button
                        type="submit"
                        disabled={loading || loadingCompany}
                        className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading || loadingCompany ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                Saving Company...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                {editId ? "Update Company" : "Save Company"}
                            </>
                        )}
                    </button>

                    {/* <button
                        type="submit"
                        className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white hover:bg-purple-700"
                    >
                        <Save size={18} />
                        Save Company
                    </button> */}
                </div>

            </form>
        </div>
    );
}

export default function AddCompanyPage() {
    return (
        <Suspense fallback={<div className="min-h-[400px]" />}>
            <CompanyForm />
        </Suspense>
    );
}
