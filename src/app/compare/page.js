
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeftRight, Check, X, ExternalLink, Sparkles } from "lucide-react";
// import { tools } from "@/data/tools";

export default function ComparePage() {

    const [tools, setTools] = useState([]);
    const [loading, setLoading] = useState(true);
    const [firstTool, setFirstTool] = useState("");
    const [secondTool, setSecondTool] = useState("");

    useEffect(() => {
        async function fetchTools() {
            try {
                const res = await fetch("https://usewhichtool.com/data/tools.json");
                if (!res.ok) throw new Error("Failed to load tools");
                const data = await res.json();
                setTools(data.tools || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchTools();
    }, []);



    const toolA = tools.find((tool) => tool.id === firstTool);
    const toolB = tools.find((tool) => tool.id === secondTool);

    const comparisonRows = [
        { label: "Category", key: "categories" },
        { label: "Pricing Type", key: "pricingType" },
        { label: "Pricing Details", key: "pricingSummary" },
        { label: "Verdict", key: "verdict" },
        { label: "Best For", key: "useCases" },
        { label: "Strengths", key: "strengths" },
        { label: "Limitations", key: "limitations" },
    ];

    const renderCell = (tool, key) => {
        if (key === "categories") {
            return tool.categories?.map((c) => c.name).join(", ") || "Not available";
        }
        if (key === "pricingType") {
            return tool.pricing?.type || "Not available";
        }
        if (key === "pricingSummary") {
            return tool.pricing?.summary || "Not available";
        }
        if (key === "strengths" || key === "limitations") {
            const list = tool[key] || [];
            if (!list.length) return "Not available";
            return (
                <ul className="space-y-1.5 text-left">
                    {list.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                            {key === "strengths" ? (
                                <Check size={15} className="mt-0.5 shrink-0 text-green-600" />
                            ) : (
                                <X size={15} className="mt-0.5 shrink-0 text-red-500" />
                            )}
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            );
        }
        if (Array.isArray(tool[key])) {
            return tool[key].join(", ") || "Not available";
        }
        return tool[key] || "Not available";
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero main set here.. */}
            <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 px-5 py-16 text-center text-white">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
                    <Sparkles size={16} />
                    Smart AI Comparison
                </span>

                <h1 className="mt-5 text-4xl font-bold md:text-5xl">
                    Compare AI Tools
                </h1>

                <p className="mx-auto mt-4 max-w-2xl text-slate-300">
                    Compare features, pricing and ratings to find the right AI tool
                    for your needs.
                </p>
            </section>

            <section className="mx-auto max-w-6xl px-5 py-14">
                {/* div in tool selection set */}

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <label className="mb-3 block font-semibold text-slate-800">
                            Select First Tool
                        </label>

                        <select value={firstTool} onChange={(e) => setFirstTool(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none focus:border-purple-500">
                            <option value="">Choose AI Tool</option>

                            {tools.map((tool) => (

                                <option key={tool.id} value={tool.id} disabled={tool.id === secondTool}>
                                    {tool.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <label className="mb-3 block font-semibold text-slate-800">
                            Select Second Tool
                        </label>
                        <select value={secondTool} onChange={(e) => setSecondTool(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none focus:border-purple-500">
                            <option value="">Choose AI Tool</option>
                            {tools.map((tool) => (
                                <option key={tool.id} value={tool.id} disabled={tool.id === firstTool}>
                                    {tool.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Compare Button setup here..*/}
                <div className="my-8 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-5 py-3 font-semibold text-purple-700">
                        <ArrowLeftRight size={18} />
                        Side-by-side comparison
                    </div>
                </div>

                {/* Comparison Result setup here.. */}
                {toolA && toolB ? (
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-100">
                            <div className="p-4 font-semibold text-slate-700">
                                Comparison
                            </div>

                            <div className="p-4 text-center font-bold text-slate-900">
                                {toolA.name}
                            </div>

                            <div className="p-4 text-center font-bold text-slate-900">
                                {toolB.name}
                            </div>
                        </div>

                        {comparisonRows.map((row) => (
                            <div key={row.key} className="grid grid-cols-3 border-b border-slate-100 last:border-0">
                                <div className="p-4 text-sm font-semibold text-slate-600">
                                    {row.label}
                                </div>
                                <div className="break-words p-4 text-center text-sm text-slate-800">
                                    {renderCell(toolA, row.key)}
                                </div>
                                <div className="break-words p-4 text-center text-sm text-slate-800">
                                    {renderCell(toolB, row.key)}
                                </div>
                            </div>
                        ))}

                        {/* {comparisonRows.map((row) => (
                            <div key={row.key} className="grid grid-cols-3 border-b border-slate-100 last:border-0">
                                <div className="p-4 text-sm font-semibold text-slate-600">
                                    {row.label}
                                </div>
                                <div className="break-words p-4 text-center text-sm text-slate-800">
                                    {row.key === "rating" ? (
                                        <span className="inline-flex items-center gap-1">
                                            <Star size={15} className="fill-yellow-400 text-yellow-400" />
                                            {toolA[row.key] ?? "Not available"}
                                        </span>
                                    ) : Array.isArray(toolA[row.key]) ? (
                                        toolA[row.key].join(", ")
                                    ) : (
                                        toolA[row.key] ?? "Not available"
                                    )}
                                </div>

                                <div className="break-words p-4 text-center text-sm text-slate-800">
                                    {row.key === "rating" ? (
                                        <span className="inline-flex items-center gap-1">
                                            <Star size={15} className="fill-yellow-400 text-yellow-400" />
                                            {toolB[row.key] ?? "Not available"}
                                        </span>
                                    ) : Array.isArray(toolB[row.key]) ? (
                                        toolB[row.key].join(", ")
                                    ) : (
                                        toolB[row.key] ?? "Not available"
                                    )}
                                </div>
                            </div>
                        ))} */}

                        <div className="grid grid-cols-2 gap-4 p-5">
                            <Link href={`/tools/${toolA.id}`} className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700">
                                View {toolA.name}
                                <ExternalLink size={16} />
                            </Link>
                            <Link href={`/tools/${toolB.id}`} className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                                View {toolB.name}
                                <ExternalLink size={16} />
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                        <ArrowLeftRight size={40} className="mx-auto text-purple-500" />
                        <h2 className="mt-4 text-xl font-bold text-slate-900">
                            Select Two AI Tools
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Choose two different tools above to see their comparison.
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
}
