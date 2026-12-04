"use client"
import Link from "next/link";
import { tools } from "@/data/tools";
import { useState } from "react";
import {
  ArrowRight, Search, Sparkles, Code, Image, Video, BriefcaseBusiness,
} from "lucide-react";
import ToolCard from "@/components/tools/ToolCard";

const categories = [
  {
    name: "AI Chatbots",
    description: "Smart AI assistants and conversations",
    icon: Sparkles,
    count: "120+ Tools",
  },
  {
    name: "AI Image Generation",
    description: "Create images using artificial intelligence",
    icon: Image,
    count: "85+ Tools",
  },
  {
    name: "AI Coding",
    description: "Code faster with AI-powered assistants",
    icon: Code,
    count: "65+ Tools",
  },
  {
    name: "AI Video",
    description: "Generate and edit videos using AI",
    icon: Video,
    count: "50+ Tools",
  },
  {
    name: "AI Business",
    description: "Improve your business productivity",
    icon: BriefcaseBusiness,
    count: "90+ Tools",
  },
];

export default function Home() {

  const [search, setSearch] = useState("");

  const filteredTools = tools.filter((tool) => {
    const searchText = search.toLowerCase().trim();
    return (
      tool.name.toLocaleLowerCase().includes(searchText) ||
      tool.category.toLocaleLowerCase().includes(searchText) ||
      tool.description.toLocaleLowerCase().includes(searchText)
    );
  });

  const featuredTools = tools.filter(
    (tool) => tool.featured
  );



  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white px-5 py-24 text-center">
        <div className="absolute left-1/2 top-0 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-100 opacity-50 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700">
            <Sparkles size={16} />
            Discover the world of Artificial Intelligence
          </div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Explore AI Tools.
            <span className="block text-purple-600">
              Discover Possibilities.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 md:text-lg">
            Discover the best AI tools to boost your creativity, productivity and business. Explore hundreds of AI solutions in one place.
          </p>

          {/* Search Box setup */}
          <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-lg sm:flex-row">
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="text-gray-400" size={22} />
              <input type="text" placeholder="Search AI tools..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full border-none bg-transparent py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400" />
            </div>
            <Link href="/tools" className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700">
              Search Tools
              <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mt-5 text-sm text-gray-400">
            Popular: ChatGPT, Midjourney, Claude, Gemini
          </p>
        </div>
      </section>

      {/* //Categorie Section  setup here...*/}
      <section className="bg-gray-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-600">
                Explore Categories
              </p>

              <h2 className="text-3xl font-bold text-gray-900">
                Discover AI by Category
              </h2>

              <p className="mt-3 text-gray-500">
                Find the right AI tools for your needs.
              </p>
            </div>

            <Link href="/categories" className="flex items-center gap-2 font-semibold text-purple-600 hover:text-purple-700">
              View All Categories
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              const categoryCount = tools.filter(
                (tool) => tool.category === category
              ).length;

              return (
                <Link href="/categories" key={category.name} className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {category.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm font-medium text-purple-600">
                      {categoryCount}
                    </span>
                    <ArrowRight
                      size={18}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-purple-600"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* featured tools section */}

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase text-purple-600">Handpicked AI Tools</p>
              <h2 className="text-3xl font-bold text-gray-900">Featured AI Tools</h2>
              <p className="mt-3 text-gray-500">
                Explore our selected AI Tools.
              </p>
            </div>
            <Link href="/tools" className="flex items-center gap-2 font-semibold text-purple-600">
              View All Tools
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTools.slice(0, 6).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gray-900 px-6 py-16 text-center">
          <Sparkles className="mx-auto mb-5 text-purple-400" size={36} />
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Have an AI Tool?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Share your AI product with our growing community
            and help people discover new possibilities.
          </p>
          <Link href="/submit-tool" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700">
            Submit Your Tool
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
