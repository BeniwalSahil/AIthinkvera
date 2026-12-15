import Link from "next/link";
import { MessageCircle, Image, Code, Palette, Headphones, Video, Search, ArrowUpRight, Sparkles } from "lucide-react";
import { tools } from "@/data/tools";
// import { useEffect, useState } from "react";

const categories = [
    {
        name: "AI Chatbot",
        description: "AI assistants for conversations, questions and productivity.",
        icon: MessageCircle,
        color: "bg-purple-100 text-purple-600",
    },
    {
        name: "AI Image",
        description: "Create stunning images and artwork using AI.",
        icon: Image,
        color: "bg-pink-100 text-pink-600",
    },
    {
        name: "AI Coding",
        description: "Build, debug and improve code with AI-powered tools.",
        icon: Code,
        color: "bg-blue-100 text-blue-600",
    },
    {
        name: "AI Design",
        description: "Design graphics, presentations and creative content.",
        icon: Palette,
        color: "bg-orange-100 text-orange-600",
    },
    {
        name: "AI Video",
        description: "Generate and edit videos with artificial intelligence.",
        icon: Video,
        color: "bg-red-100 text-red-600",
    },
    {
        name: "AI Audio",
        description: "Create voices, music and audio content using AI.",
        icon: Headphones,
        color: "bg-green-100 text-green-600",
    },
    {
        name: "AI Research",
        description: "Discover information and research topics faster.",
        icon: Search,
        color: "bg-indigo-100 text-indigo-600",
    },
];

export default function CategoriesPage() {

    // const [categories, setCategories] = useState([]);
    // const [search, setSearch] = useState("");
    // const [category, setCategory] = useState("all");
    // const [page, setPage] = useState(1);
    // const [total, setTotal] = useState(0);
    // const [load, setLoading] = useState("loading");
    // const [error, setError] = useState("");

    // const limit = 10;


    // useEffect(() => {
    //     const fetchCategories = async () => {
    //         try {
    //             const response = await fetch("https://dummyjson.com/products/category-list");
    //             const data = await response.json();
    //             setCategories(data);
    //         } catch (error) {
    //             console.error(error);
    //         }
    //     };
    //     fetchCategories();
    // }, []);



    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero section set here */}
            <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 px-5 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2 py-2 text-sm">
                        <Sparkles size={16} />
                        Explore AI Categories
                    </span>
                    <h1 className="text-4xl font-bold leading-light md:text-5xl">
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

                {/* fetching the data we declare hard coded  */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        const toolCount = tools.filter(
                            (tool) => tool.category === category.name
                        ).length;

                        return (
                            <Link key={category.name} href={`/tools?category=${encodeURIComponent(category.name)}`}
                                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl">
                                <div className="flex items-start justify-between">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${category.color}`}>
                                        <Icon size={27} />
                                    </div>
                                    <ArrowUpRight size={22} className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-600" />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-slate-900">
                                    {category.name}
                                </h3>

                                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                                    {category.description}
                                </p>

                                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                                    <span className="text-sm font-medium text-slate-500">
                                        {toolCount} {toolCount === 1 ? "Tool" : "Tools"}
                                    </span>

                                    {/* <span className="text-sm font-semibold text-purple-600">
                                        Explore Category
                                    </span> */}
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Bottom card section setup */}
            <section className="mx-5 mb-16 rounded-3xl bg-purple-700 px-6 py-12 text-center text-white md:mx-auto md:max-w-7xl">
                <h2 className="text-2xl font-bold md:text-3xl">
                    Can not find the AI tool you are looking for ?
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-purple-100">
                    Help us grow our directory by submitting an AI tool
                </p>

                <Link href="/submit-tool" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 transition hover:bg-purple-50">
                    Submit Your Tool
                    <ArrowUpRight size={18} />
                </Link>
            </section>
        </div>
    );
}
