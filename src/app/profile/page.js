"use client";

import { useState } from "react";
import {
    UserCircle, Mail, Phone, MapPin, CalendarDays, Pencil, Camera, Bookmark, ExternalLink, Settings, ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

export default function ProfilePage() {
    const [isEditing, setIsEditing] = useState(false);

    const [profile, setProfile] = useState({
        name: "skb beniwal",
        email: "skb.beniwal.73@gmail.com",
        phone: "+91 9799730400",
        location: "India",
        bio: "Exploring AI tools and discovering new ways to build smarter products."
    });

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = () => {
        setIsEditing(false);
        toast.success("Profile updated successfully!");
    };

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">
                        My Profile
                    </h1>
                    <p className="mt-2 text-slate-500">
                        Manage your personal information and account settings.
                    </p>
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* left side profile card */}
                    <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative">
                                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                                    <UserCircle size={75} strokeWidth={1.3} />
                                </div>
                                <button
                                    type="button"
                                    aria-label="Change profile photo"
                                    className="absolute bottom-1 right-1 rounded-full bg-purple-600 p-2 text-white shadow-md hover:bg-purple-700"
                                >
                                    <Camera size={16} />
                                </button>
                            </div>
                            <h2 className="mt-4 text-xl font-bold text-slate-900">
                                {profile.name}
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                {profile.email}
                            </p>
                            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                <ShieldCheck size={14} />
                                Active Member
                            </span>
                        </div>

                        <div className="my-6 border-t border-slate-100" />
                        <div className="space-y-4 text-sm">
                            {/* <div className="flex items-center gap-3 text-slate-600">
                            <Bookmark size={18} className="text-purple-600" />
                            Saved AI Tools
                            <span className="ml-auto font-semibold text-slate-900">12</span>
                        </div>

                        <div className="flex items-center gap-3 text-slate-600">
                            <ExternalLink size={18} className="text-purple-600" />
                            Tools Visited
                            <span className="ml-auto font-semibold text-slate-900">28</span>
                        </div> */}

                            <div className="flex items-center gap-3 text-slate-600">
                                <CalendarDays size={18} className="text-purple-600" />
                                Member Since
                                <span className="ml-auto font-semibold text-slate-900">Dec 2026</span>
                            </div>
                        </div>
                    </div>
                    {/* right side profile page */}
                    <div className="lg:col-span-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                            <div className="mb-7 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        Personal Information
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Update your personal details.
                                    </p>
                                </div>
                                <button onClick={() => setIsEditing(!isEditing)} className="flex items-center gap-2 rounded-lg border border-purple-200 px-4 py-2 text-sm font-semibold text-purple-600 transition hover:bg-purple-50">
                                    <Pencil size={15} />
                                    {isEditing ? "Cancel" : "Edit Profile"}
                                </button>
                            </div>
                            <div className="grid gap-6 sm:grid-cols-2">
                                {/* full name */}
                                <div>
                                    <label htmlFor="profile-name" className="mb-2 block text-sm font-semibold text-slate-700">
                                        Full Name
                                    </label>
                                    <input id="profile-name" name="name" value={profile.name} onChange={handleChange} disabled={!isEditing}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100 disabled:cursor-not-allowed"
                                    />
                                </div>
                                {/* Email */}
                                <div>
                                    <label htmlFor="profile-email" className="mb-2 block text-sm font-semibold text-slate-700">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                        <input id="profile-email" name="email" type="email" value={profile.email} onChange={handleChange} disabled={!isEditing}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-purple-500 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                                {/* Phone number */}
                                <div>
                                    <label htmlFor="profile-phone" className="mb-2 block text-sm font-semibold text-slate-700">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                        <input id="profile-phone" name="phone" value={profile.phone} onChange={handleChange} disabled={!isEditing}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-purple-500 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                </div>

                                {/* location setup */}
                                <div>
                                    <label htmlFor="profile-location" className="mb-2 block text-sm font-semibold text-slate-700">
                                        Location
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                        <input id="profile-location" name="location" value={profile.location} onChange={handleChange} disabled={!isEditing}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-purple-500 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                                {/* Bio setup */}
                                <div className="mt-6">
                                    <label htmlFor="profile-bio" className="mb-2 block text-sm font-semibold text-slate-700">
                                        About Me
                                    </label>
                                    <textarea id="profile-bio" name="bio" value={profile.bio} onChange={handleChange} disabled={!isEditing} rows={4}
                                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-500 disabled:cursor-not-allowed"
                                    />
                                </div>
                                {isEditing && (
                                    <div className="mt-30 flex justify-end">
                                        <button type="button" onClick={handleSave} className="rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700">
                                            Save Changes
                                        </button>
                                    </div>
                                )}
                            </div>
                            {/* Account Settings */}
                            <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                <div className="flex items-center gap-4">
                                    <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                                        <Settings size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            Account Settings
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Manage your account and security preferences.
                                        </p>
                                    </div>
                                </div>
                                <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                                    Manage
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
