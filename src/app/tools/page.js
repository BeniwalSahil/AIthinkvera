
"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { tools } from "@/data/tools";
import ToolCard from "@/components/tools/ToolCard";

const categories = ["All Categories", "AI Chatbot", "AI Image", "AI Coding", "AI Design", "AI Video", "AI Research", "AI Audio",];

function ToolsContent() {
    const searchParams = useSearchParams();
    const [search, setSearch] = useState(
        () => searchParams.get("search") || ""
    );
    const [category, setCategory] = useState(
        searchParams.get("category") || "All Categories"
    );
    const [pricing, setPricing] = useState("All");
    const [sortBy, setSortBy] = useState("popular");

    const filteredTools = useMemo(() => {
        let result = [...tools];

        if (search.trim()) {
            const searchText = search.toLowerCase();

            result = result.filter(
                (tool) =>
                    tool.name.toLowerCase().includes(searchText) ||
                    tool.category.toLowerCase().includes(searchText) ||
                    tool.description.toLowerCase().includes(searchText)
            );
        }

        if (category !== "All Categories") {
            result = result.filter(
                (tool) => tool.category === category
            );
        }

        if (pricing !== "All") {
            result = result.filter(
                (tool) => tool.pricing === pricing
            );
        }

        if (sortBy === "rating") {
            result.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "name") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else {
            result.sort(
                (a, b) => Number(b.featured) - Number(a.featured)
            );
        }

        return result;
    }, [search, category, pricing, sortBy]);

    const clearFilters = () => {
        setSearch("");
        setCategory("All Categories");
        setPricing("All");
        setSortBy("popular");
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="border-b border-gray-200 bg-white px-5 py-14">
                <div className="mx-auto max-w-7xl">

                    <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">
                        AI Tools Directory
                    </p>

                    <h1 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
                        Explore AI Tools
                    </h1>

                    <p className="mt-4 max-w-2xl text-gray-500">
                        Discover powerful AI tools to improve your productivity,
                        creativity, development and business.
                    </p>

                </div>
            </section>

            {/* Main Content */}
            <section className="mx-auto max-w-7xl px-5 py-10">
                <div className="mb-6 flex flex-col gap-4 md:flex-row">
                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4">
                        <Search className="text-gray-400" size={20} />
                        <input type="text" placeholder="Search by AI tool name or category..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full py-3 text-sm outline-none" />
                    </div>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500">
                        <option value="popular">Sort: Popular</option>
                        <option value="rating">Sort: Highest Rated</option>
                        <option value="name">Sort: Name A-Z</option>
                    </select>

                </div>

                <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
                    <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 font-bold text-gray-900">
                                <SlidersHorizontal size={18} />
                                Filters
                            </h2>
                            <button onClick={clearFilters} className="text-xs font-semibold text-purple-600 hover:text-purple-700">
                                Clear All
                            </button>
                        </div>

                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-gray-800">
                                Categories
                            </h3>
                            <div className="space-y-3">
                                {categories.map((item) => (
                                    <label key={item} className="flex cursor-pointer items-center gap-3 text-sm text-gray-600" >
                                        <input type="radio" name="category" checked={category == item} onChange={() => setCategory(item)} className="accent-purple-600" />
                                        {/* <input type="radio" name="category" onChange={() => setCategory(item)} className="accent-purple-600" /> */}
                                        {item}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* <div className="my-6 border-t border-gray-100" /> */}
                        {/* <div>
                            <h3 className="mb-3 text-sm font-semibold text-gray-800">
                                Pricing
                            </h3>
                            <div className="space-y-3">
                                {["All", "Free", "Freemium", "Paid"].map((item) => (
                                    <label key={item} className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
                                        <input type="radio" name="pricing" checked={pricing === item} onChange={() => setPricing(item)} className="accent-purple-600" />
                                        {item === "All" ? "All Pricing" : item}
                                    </label>
                                ))}
                            </div>
                        </div> */}
                    </aside>
                    <div>

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                            <p className="text-sm text-gray-600">
                                Showing{" "}
                                <span className="font-bold text-gray-900">
                                    {filteredTools.length}
                                </span>{" "}
                                AI tools
                            </p>

                            {(search || category !== "All Categories" || pricing !== "All") && (
                                <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-purple-600" >
                                    <X size={15} />
                                    Reset filters
                                </button>
                            )}

                        </div>

                        {filteredTools.length > 0 ? (
                            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {filteredTools.map((tool) => (
                                    <ToolCard key={tool.id} tool={tool} />
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
                                <Search className="mx-auto mb-4 text-gray-300" size={40} />

                                <h3 className="text-lg font-bold text-gray-900">
                                    No tools found
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Try changing your search or filters.
                                </p>

                                <button onClick={clearFilters} className="mt-5 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700" >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default function ToolsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
            <ToolsContent />
        </Suspense>
    );
}
