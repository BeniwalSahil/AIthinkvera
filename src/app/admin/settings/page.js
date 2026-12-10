
"use client";

import { useState } from "react";
import {
    Settings,
    Globe,
    Search,
    Mail,
    Share2,
    Bell,
    Save,
    Image as ImageIcon,
    RotateCcw,
} from "lucide-react";

const initialSettings = {
    siteName: "Aithinkvera",
    tagline: "Discover the Future of AI",
    description:
        "Explore, compare and discover the best AI tools and companies.",
    logo: "",
    email: "hello@aithinkvera.com",
    supportEmail: "support@aithinkvera.com",
    phone: "",
    address: "",
    metaTitle: "Aithinkvera - Discover AI Tools",
    metaDescription:
        "Discover the latest AI tools, AI companies and innovative technologies.",
    keywords: "AI tools, AI companies, artificial intelligence",
    websiteUrl: "https://aithinkvera.com",
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
    newSubmissions: true,
    pricingAlerts: true,
    discoveryAlerts: true,
    emailNotifications: false,
};

const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "seo", label: "SEO Settings", icon: Search },
    { id: "contact", label: "Contact", icon: Mail },
    { id: "social", label: "Social Links", icon: Share2 },
    { id: "notifications", label: "Notifications", icon: Bell },
];

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState("general");
    const [settings, setSettings] = useState(initialSettings);
    const [saved, setSaved] = useState(false);

    const updateField = (key, value) => {
        setSettings((prev) => ({
            ...prev,
            [key]: value,
        }));
        setSaved(false);
    };

    const handleSave = (e) => {
        e.preventDefault();

        // Frontend demo only
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleReset = () => {
        setSettings(initialSettings);
        setSaved(false);
    };

    const inputClass =
        "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

    const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

    const renderInput = (key, label, placeholder, type = "text") => (
        <div>
            <label className={labelClass}>{label}</label>
            <input
                type={type}
                value={settings[key]}
                onChange={(e) => updateField(key, e.target.value)}
                placeholder={placeholder}
                className={inputClass}
            />
        </div>
    );

    const renderTextarea = (key, label, placeholder, rows = 4) => (
        <div>
            <label className={labelClass}>{label}</label>
            <textarea
                rows={rows}
                value={settings[key]}
                onChange={(e) => updateField(key, e.target.value)}
                placeholder={placeholder}
                className={`${inputClass} resize-y`}
            />
        </div>
    );

    const renderToggle = (key, title, description) => (
        <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
            <div>
                <p className="text-sm font-medium text-gray-900">{title}</p>
                <p className="mt-1 text-xs text-gray-500">{description}</p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={settings[key]}
                onClick={() => updateField(key, !settings[key])}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${settings[key] ? "bg-indigo-600" : "bg-gray-300"
                    }`}
            >
                <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${settings[key] ? "left-6" : "left-1"
                        }`}
                />
            </button>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Website Settings
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your website information, SEO, contact and preferences.
                </p>
            </div>

            {/* Demo Notice */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                Demo mode: Settings are stored only in React state. They will reset
                after refreshing the page. Persistent settings will be connected
                during backend development.
            </div>

            <form onSubmit={handleSave}>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Sidebar Tabs */}
                    <div className="lg:col-span-3">
                        <div className="rounded-xl border border-gray-200 bg-white p-3">
                            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Settings Menu
                            </p>

                            <div className="space-y-1">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const active = activeTab === tab.id;

                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${active
                                                ? "bg-indigo-50 text-indigo-700"
                                                : "text-gray-600 hover:bg-gray-50"
                                                }`}
                                        >
                                            <Icon size={18} />
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Settings Content */}
                    <div className="lg:col-span-9">
                        <div className="rounded-xl border border-gray-200 bg-white">
                            {/* General Settings */}
                            {activeTab === "general" && (
                                <div>
                                    <div className="border-b border-gray-200 p-5">
                                        <div className="flex items-center gap-3">
                                            <Globe className="text-indigo-600" size={21} />
                                            <div>
                                                <h2 className="font-semibold text-gray-900">
                                                    General Settings
                                                </h2>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Basic information about your website.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-5 p-5">
                                        {renderInput(
                                            "siteName",
                                            "Website Name",
                                            "Enter website name"
                                        )}

                                        {renderInput(
                                            "tagline",
                                            "Website Tagline",
                                            "Enter website tagline"
                                        )}

                                        {renderTextarea(
                                            "description",
                                            "Website Description",
                                            "Describe your website..."
                                        )}

                                        <div>
                                            <label className={labelClass}>Website Logo URL</label>
                                            <div className="flex gap-3">
                                                <input
                                                    value={settings.logo}
                                                    onChange={(e) => updateField("logo", e.target.value)}
                                                    placeholder="https://example.com/logo.png"
                                                    className={inputClass}
                                                />
                                                <div className="flex items-center justify-center rounded-lg bg-gray-100 px-4 text-gray-500">
                                                    <ImageIcon size={20} />
                                                </div>
                                            </div>
                                        </div>

                                        {renderInput(
                                            "websiteUrl",
                                            "Website URL",
                                            "https://example.com",
                                            "url"
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* SEO Settings */}
                            {activeTab === "seo" && (
                                <div>
                                    <div className="border-b border-gray-200 p-5">
                                        <div className="flex items-center gap-3">
                                            <Search className="text-indigo-600" size={21} />
                                            <div>
                                                <h2 className="font-semibold text-gray-900">
                                                    SEO Settings
                                                </h2>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Configure search engine information.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-5 p-5">
                                        {renderInput(
                                            "metaTitle",
                                            "Meta Title",
                                            "Enter SEO title"
                                        )}

                                        {renderTextarea(
                                            "metaDescription",
                                            "Meta Description",
                                            "Enter meta description...",
                                            3
                                        )}

                                        {renderTextarea(
                                            "keywords",
                                            "Meta Keywords",
                                            "Enter keywords separated by commas...",
                                            3
                                        )}

                                        <div className="rounded-lg bg-gray-50 p-4">
                                            <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
                                                Search Preview
                                            </p>
                                            <p className="text-lg font-medium text-blue-700">
                                                {settings.metaTitle || "Website Title"}
                                            </p>
                                            <p className="mt-1 text-sm text-green-700">
                                                {settings.websiteUrl}
                                            </p>
                                            <p className="mt-1 text-sm text-gray-600">
                                                {settings.metaDescription}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Contact Settings */}
                            {activeTab === "contact" && (
                                <div>
                                    <div className="border-b border-gray-200 p-5">
                                        <div className="flex items-center gap-3">
                                            <Mail className="text-indigo-600" size={21} />
                                            <div>
                                                <h2 className="font-semibold text-gray-900">
                                                    Contact Information
                                                </h2>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Manage public contact details.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-5 p-5">
                                        {renderInput(
                                            "email",
                                            "Public Email",
                                            "hello@example.com",
                                            "email"
                                        )}

                                        {renderInput(
                                            "supportEmail",
                                            "Support Email",
                                            "support@example.com",
                                            "email"
                                        )}

                                        {renderInput(
                                            "phone",
                                            "Contact Number",
                                            "Enter phone number",
                                            "tel"
                                        )}

                                        {renderTextarea(
                                            "address",
                                            "Business Address",
                                            "Enter business address...",
                                            3
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Social Links */}
                            {activeTab === "social" && (
                                <div>
                                    <div className="border-b border-gray-200 p-5">
                                        <div className="flex items-center gap-3">
                                            <Share2 className="text-indigo-600" size={21} />
                                            <div>
                                                <h2 className="font-semibold text-gray-900">
                                                    Social Media Links
                                                </h2>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Add your official social media profiles.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-5 p-5">
                                        {renderInput(
                                            "facebook",
                                            "Facebook URL",
                                            "https://facebook.com/yourpage",
                                            "url"
                                        )}

                                        {renderInput(
                                            "instagram",
                                            "Instagram URL",
                                            "https://instagram.com/yourpage",
                                            "url"
                                        )}

                                        {renderInput(
                                            "linkedin",
                                            "LinkedIn URL",
                                            "https://linkedin.com/company/yourpage",
                                            "url"
                                        )}

                                        {renderInput(
                                            "twitter",
                                            "X / Twitter URL",
                                            "https://x.com/yourpage",
                                            "url"
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Notification Settings */}
                            {activeTab === "notifications" && (
                                <div>
                                    <div className="border-b border-gray-200 p-5">
                                        <div className="flex items-center gap-3">
                                            <Bell className="text-indigo-600" size={21} />
                                            <div>
                                                <h2 className="font-semibold text-gray-900">
                                                    Notification Preferences
                                                </h2>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Choose which admin notifications should be enabled.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        {renderToggle(
                                            "newSubmissions",
                                            "New Tool Submissions",
                                            "Get notified when users submit new AI tools."
                                        )}

                                        {renderToggle(
                                            "pricingAlerts",
                                            "Pricing Change Alerts",
                                            "Get notified when a pricing change is detected."
                                        )}

                                        {renderToggle(
                                            "discoveryAlerts",
                                            "Discovery Queue Alerts",
                                            "Get notified when new tools are discovered."
                                        )}

                                        {renderToggle(
                                            "emailNotifications",
                                            "Email Notifications",
                                            "Enable email notification preferences."
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Footer Actions */}
                            <div className="flex flex-col gap-3 border-t border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                                >
                                    <RotateCcw size={16} />
                                    Reset Settings
                                </button>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                    {saved && (
                                        <span className="text-sm font-medium text-green-600">
                                            Demo save successful!
                                        </span>
                                    )}

                                    <button
                                        type="submit"
                                        className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                                    >
                                        <Save size={17} />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
