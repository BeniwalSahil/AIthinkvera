import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle,
  Code,
  Image,
  Layers,
  Palette,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";
import ToolCard from "@/components/tools/ToolCard";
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

export default async function Home() {
  const { tools, categories } = await getDirectoryData();
  const featuredTools = tools.filter((tool) => tool.featured);
  const displayedFeaturedTools = (featuredTools.length ? featuredTools : tools).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-white px-5 py-24 text-center">
        <div className="absolute left-1/2 top-0 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-100 opacity-50 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700">
            <Sparkles size={16} />
            Discover the world of Artificial Intelligence
          </div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Explore AI Tools.
            <span className="block text-purple-600">Discover Possibilities.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 md:text-lg">
            Discover the best AI tools to boost your creativity, productivity and
            business. Explore hundreds of AI solutions in one place.
          </p>

          <form
            action="/tools"
            method="get"
            className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-lg sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="text-gray-400" size={22} />
              <input
                type="search"
                name="search"
                placeholder="Search AI tools..."
                aria-label="Search AI tools"
                className="w-full border-none bg-transparent py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              Search Tools
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-5 text-sm text-gray-400">
            Popular: Cursor, GitHub Copilot, Claude Code, Lovable
          </p>
        </div>
      </section>

      <section className="bg-gray-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-600">
                Explore Categories
              </p>
              <h2 className="text-3xl font-bold text-gray-900">Discover AI by Category</h2>
              <p className="mt-3 text-gray-500">Find the right AI tools for your needs.</p>
            </div>

            <Link
              href="/categories"
              className="flex items-center gap-2 font-semibold text-purple-600 hover:text-purple-700"
            >
              View All Categories
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((category) => {
              const meta = categoryMeta[category.id] || {
                description: `Explore top AI tools in ${category.name}.`,
                icon: Sparkles,
                color: "bg-purple-100 text-purple-600",
              };
              const Icon = meta.icon;
              const categoryCount = tools.filter((tool) =>
                tool.categoryIds?.includes(category.id)
              ).length;

              return (
                <Link
                  href={`/tools?category=${encodeURIComponent(category.id)}`}
                  key={category.id}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg"
                >
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${meta.color} transition group-hover:bg-purple-600 group-hover:text-white`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{category.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{meta.description}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm font-medium text-purple-600">
                      {categoryCount} {categoryCount === 1 ? "Tool" : "Tools"}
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

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase text-purple-600">Handpicked AI Tools</p>
              <h2 className="text-3xl font-bold text-gray-900">Featured AI Tools</h2>
              <p className="mt-3 text-gray-500">Explore our selected AI tools.</p>
            </div>
            <Link href="/tools" className="flex items-center gap-2 font-semibold text-purple-600">
              View All Tools
              <ArrowRight size={18} />
            </Link>
          </div>

          {displayedFeaturedTools.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {displayedFeaturedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center text-gray-500">
              AI tools will appear here soon.
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gray-900 px-6 py-16 text-center">
          <Sparkles className="mx-auto mb-5 text-purple-400" size={36} />
          <h2 className="text-3xl font-bold text-white md:text-4xl">Have an AI Tool?</h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Share your AI product with our growing community and help people discover new possibilities.
          </p>
          <Link
            href="/submit-tool"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Submit Your Tool
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
