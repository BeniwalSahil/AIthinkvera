import Link from "next/link";
import {
    Palette, Search, ArrowUpRight, Sparkles, Code,
    Layers,
    Bot,
    CheckCircle,
    Rocket,
} from "lucide-react";
import { getDirectoryData } from "@/app/services/directoryService";

const categoryMeta = {
    coding: {
        description: "AI code editors, terminal agents and coding assistants.",
        icon: Code,
        color: "bg-blue-100 text-blue-600",
    },
    "app-building": {
        description: "Build full-stack web and mobile apps from prompts.",
        icon: Layers,
        color: "bg-purple-100 text-purple-600",
    },
    agents: {
        description: "Autonomous AI agents, workflows and orchestration tools.",
        icon: Bot,
        color: "bg-emerald-100 text-emerald-600",
    },
    design: {
        description: "UI design, wireframing and rapid mockup tools.",
        icon: Palette,
        color: "bg-orange-100 text-orange-600",
    },
    research: {
        description: "Summarize documents and research topics faster.",
        icon: Search,
        color: "bg-indigo-100 text-indigo-600",
    },
    testing: {
        description: "Automated E2E testing, PR reviews and error tracking.",
        icon: CheckCircle,
        color: "bg-rose-100 text-rose-600",
    },
    deployment: {
        description: "Host, deploy and scale apps, backends and databases.",
        icon: Rocket,
        color: "bg-cyan-100 text-cyan-600",
    },
    assistants: {
        description: "Personal and work AI assistants for daily tasks.",
        icon: Sparkles,
        color: "bg-amber-100 text-amber-600",
    },
};

export default async function CategoriesPage() {
    const { categories, tools } = await getDirectoryData();


    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero section set here */}
            <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 px-5 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
                        <Sparkles size={16} />
                        Explore AI Categories
                    </span>
                    <h1 className="text-4xl font-bold md:text-5xl">
                        Discover AI Tools by{" "}
                        <span className="text-purple-300">Category</span>
                    </h1>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                        Explore AI tools across different categories. Find the right
                        solution for your work, creativity and productivity.
                    </p>
                </div>
            </section>

            {/** Categories Section SetUp */}
            <section className="mx-auto max-w-7xl px-5 py-16">
                <div className="mb-10">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
                        Browse Categories
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                        Explore by your interests
                    </h2>
                    <p className="mt-3 text-slate-500">
                        Choose a category to discover useful AI tools.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => {
                        const meta = categoryMeta[category.id] || {
                            description: `Explore top AI tools in ${category.name}.`,
                            icon: Sparkles,
                            color: "bg-purple-100 text-purple-600",
                        };
                        const Icon = meta.icon;

                        const toolCount = tools.filter((tool) =>
                            tool.categoryIds?.includes(category.id) ||
                            tool.categories?.some((item) => item.id === category.id)
                        ).length;

                        return (
                            <Link
                                key={category.id}
                                href={`/tools?category=${encodeURIComponent(category.id)}`}
                                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl"
                            >
                                <div className="flex items-start justify-between">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${meta.color}`}>
                                        <Icon size={27} />
                                    </div>
                                    <ArrowUpRight
                                        size={22}
                                        className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-600"
                                    />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-slate-900">
                                    {category.name}
                                </h3>

                                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                                    {meta.description}
                                </p>

                                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                                    <span className="text-sm font-medium text-slate-500">
                                        {toolCount} {toolCount === 1 ? "Tool" : "Tools"}
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Bottom card section setup */}
            <section className="mx-5 mb-16 rounded-3xl bg-purple-700 px-6 py-12 text-center text-white md:mx-auto md:max-w-7xl">
                <h2 className="text-2xl font-bold md:text-3xl">
                    Can not find the AI tool you are looking for?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-purple-100">
                    Help us grow our directory by submitting an AI tool
                </p>
                <Link
                    href="/submit-tool"
                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 transition hover:bg-purple-50"
                >
                    Submit Your Tool
                    <ArrowUpRight size={18} />
                </Link>
            </section>
        </div>
    );
}
