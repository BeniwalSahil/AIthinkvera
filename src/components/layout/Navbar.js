"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Search, Menu, Sparkles, UserCircle,
} from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Tools", href: "/tools" },
    { name: "Categories", href: "/categories" },
    { name: "Compare", href: "/compare" },
    { name: "About", href: "/about" },
];

export default function Navbar() {
    const pathname = usePathname();

    if (pathname?.startsWith("/admin")) {
        return null;
    }

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                        <Sparkles size={23} />
                    </div>

                    <span className="text-2xl font-bold tracking-tight text-gray-900">
                        AI<span className="text-purple-600">thinkvera</span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 transition hover:text-purple-600"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        href="/tools"
                        className="hidden items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:border-purple-500 hover:text-purple-600 md:flex"
                    >
                        <Search size={16} />
                        Find AI Tools
                    </Link>

                    <Link
                        href="/submit-tool"
                        className="hidden rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 md:block"
                    >
                        Submit Tool
                    </Link>

                    <Link
                        href="/profile"
                        aria-label="Open profile"
                        className="rounded-lg p-2 text-gray-600 transition hover:bg-purple-50 hover:text-purple-600"
                    >
                        <UserCircle size={23} />
                    </Link>

                    <button
                        type="button"
                        className="rounded-lg p-2 text-gray-700 md:hidden"
                        aria-label="Open menu"
                    >
                        <Menu size={25} />
                    </button>
                </div>
            </div>
        </header>
    );
}
