
"use client";

import { useMemo, useState } from "react";
import {
    Search,
    Plus,
    Users,
    ShieldCheck,
    UserCheck,
    UserX,
    Pencil,
    Trash2,
    X,
    Mail,
    Lock,
} from "lucide-react";

const initialUsers = [
    {
        id: 1,
        name: "Sahil Beniwal",
        email: "sahil@aithinkvera.com",
        role: "Super Admin",
        status: "Active",
        joined: "2026-10-10",
    },
    {
        id: 2,
        name: "Rahul Sharma",
        email: "rahul@aithinkvera.com",
        role: "Editor",
        status: "Active",
        joined: "2026-10-15",
    },
    {
        id: 3,
        name: "Priya Verma",
        email: "priya@aithinkvera.com",
        role: "Moderator",
        status: "Active",
        joined: "2026-10-20",
    },
    {
        id: 4,
        name: "Amit Kumar",
        email: "amit@aithinkvera.com",
        role: "Editor",
        status: "Inactive",
        joined: "2026-11-01",
    },
    {
        id: 5,
        name: "Neha Singh",
        email: "neha@aithinkvera.com",
        role: "Moderator",
        status: "Active",
        joined: "2026-11-10",
    },
];

const roleStyles = {
    "Super Admin": "bg-purple-100 text-purple-700",
    Admin: "bg-indigo-100 text-indigo-700",
    Editor: "bg-blue-100 text-blue-700",
    Moderator: "bg-orange-100 text-orange-700",
};

export default function AdminUsersPage() {
    const [users, setUsers] = useState(initialUsers);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [deleteUser, setDeleteUser] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "Editor",
        status: "Active",
        password: "",
    });

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                user.name.toLowerCase().includes(searchText) ||
                user.email.toLowerCase().includes(searchText);

            const matchesRole =
                roleFilter === "All" || user.role === roleFilter;

            const matchesStatus =
                statusFilter === "All" || user.status === statusFilter;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [users, search, roleFilter, statusFilter]);

    const stats = [
        {
            title: "Total Users",
            value: users.length,
            icon: Users,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Active Users",
            value: users.filter((u) => u.status === "Active").length,
            icon: UserCheck,
            color: "bg-green-100 text-green-600",
        },
        {
            title: "Inactive Users",
            value: users.filter((u) => u.status === "Inactive").length,
            icon: UserX,
            color: "bg-red-100 text-red-600",
        },
        {
            title: "Administrators",
            value: users.filter((u) =>
                ["Super Admin", "Admin"].includes(u.role)
            ).length,
            icon: ShieldCheck,
            color: "bg-purple-100 text-purple-600",
        },
    ];

    const resetForm = () => {
        setForm({
            name: "",
            email: "",
            role: "Editor",
            status: "Active",
            password: "",
        });
        setEditingUser(null);
        setShowModal(false);
    };

    const openAddModal = () => {
        setEditingUser(null);
        setForm({
            name: "",
            email: "",
            role: "Editor",
            status: "Active",
            password: "",
        });
        setShowModal(true);
    };

    const openEditModal = (user) => {
        setEditingUser(user);
        setForm({
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
            password: "",
        });
        setShowModal(true);
    };

    const handleSaveUser = (e) => {
        e.preventDefault();

        if (editingUser) {
            setUsers((prev) =>
                prev.map((user) =>
                    user.id === editingUser.id
                        ? {
                            ...user,
                            name: form.name,
                            email: form.email,
                            role: form.role,
                            status: form.status,
                        }
                        : user
                )
            );
        } else {
            setUsers((prev) => [
                {
                    id: Date.now(),
                    name: form.name,
                    email: form.email,
                    role: form.role,
                    status: form.status,
                    joined: new Date().toISOString().slice(0, 10),
                },
                ...prev,
            ]);
        }

        resetForm();
    };

    const toggleUserStatus = (id) => {
        setUsers((prev) =>
            prev.map((user) =>
                user.id === id
                    ? {
                        ...user,
                        status: user.status === "Active" ? "Inactive" : "Active",
                    }
                    : user
            )
        );
    };

    const confirmDelete = () => {
        setUsers((prev) => prev.filter((user) => user.id !== deleteUser.id));
        setDeleteUser(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Admin Users
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage dashboard team members, roles and access status.
                    </p>
                </div>

                <button
                    onClick={openAddModal}
                    className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Add New User
                </button>
            </div>

            {/* Demo Notice */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                Demo mode: User records are stored only in React state. Login,
                password security and real permissions will be implemented during
                backend development.
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-gray-200 bg-white p-5"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">{stat.title}</p>
                                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div className={`rounded-xl p-3 ${stat.color}`}>
                                    <Icon size={22} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Search and Filters */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search name or email..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                        />
                    </div>

                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="All">All Roles</option>
                        <option value="Super Admin">Super Admin</option>
                        <option value="Admin">Admin</option>
                        <option value="Editor">Editor</option>
                        <option value="Moderator">Moderator</option>
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-5 py-4">
                    <h2 className="font-semibold text-gray-900">Team Members</h2>
                    <p className="mt-1 text-xs text-gray-500">
                        {filteredUsers.length} users found
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">User</th>
                                <th className="px-5 py-4">Role</th>
                                <th className="px-5 py-4">Joined Date</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">
                                                    {user.name}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${roleStyles[user.role]}`}
                                        >
                                            {user.role}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {user.joined}
                                    </td>

                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() => toggleUserStatus(user.id)}
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${user.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {user.status}
                                        </button>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => openEditModal(user)}
                                                title="Edit user"
                                                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() => setDeleteUser(user)}
                                                title="Delete user"
                                                disabled={user.role === "Super Admin"}
                                                className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-5 py-12 text-center text-gray-500">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add / Edit User Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    {editingUser ? "Edit User" : "Add New User"}
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Enter team member information.
                                </p>
                            </div>

                            <button
                                onClick={resetForm}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSaveUser} className="space-y-4">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Full Name
                                </label>
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({ ...form, name: e.target.value })
                                    }
                                    placeholder="Enter full name"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />
                                    <input
                                        required
                                        type="email"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm({ ...form, email: e.target.value })
                                        }
                                        placeholder="Enter email address"
                                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>
                            </div>

                            {!editingUser && (
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Temporary Password (Demo Only)
                                    </label>
                                    <div className="relative">
                                        <Lock
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />
                                        <input
                                            required
                                            type="password"
                                            minLength={6}
                                            value={form.password}
                                            onChange={(e) =>
                                                setForm({ ...form, password: e.target.value })
                                            }
                                            placeholder="Enter temporary password"
                                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        User Role
                                    </label>
                                    <select
                                        value={form.role}
                                        onChange={(e) =>
                                            setForm({ ...form, role: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                                    >
                                        <option value="Admin">Admin</option>
                                        <option value="Editor">Editor</option>
                                        <option value="Moderator">Moderator</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Status
                                    </label>
                                    <select
                                        value={form.status}
                                        onChange={(e) =>
                                            setForm({ ...form, status: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                                >
                                    {editingUser ? "Save Changes" : "Create User"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {deleteUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <h2 className="text-lg font-bold text-gray-900">
                            Delete User?
                        </h2>

                        <p className="mt-2 text-sm text-gray-600">
                            Are you sure you want to delete{" "}
                            <strong>{deleteUser.name}</strong>? This demo action cannot be
                            undone after confirmation.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteUser(null)}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={confirmDelete}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                            >
                                Delete User
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
