import Link from "next/link";
import {
    Sparkles, Target, Eye, Users, Compass, Search, ShieldCheck, ArrowRight, Lightbulb, Globe, Rocket,
} from "lucide-react";

const values = [
    {
        icon: Compass,
        title: "Easy Discovery",
        description:
            "Find useful AI tools without wasting time searching across multiple websites.",
    },
    {
        icon: ShieldCheck,
        title: "Useful Information",
        description:
            "Explore tool descriptions, categories, pricing information and features in one place.",
    },
    {
        icon: Users,
        title: "Community Driven",
        description:
            "Give AI developers and companies an opportunity to introduce their products.",
    },
    {
        icon: Lightbulb,
        title: "Innovation First",
        description:
            "Make it easier for everyone to discover new possibilities with artificial intelligence.",
    },
];

const goals = [
    {
        number: "01",
        title: "Discover",
        description:
            "Help users discover AI tools for their personal and professional needs.",
        icon: Search,
    },
    {
        number: "02",
        title: "Explore",
        description:
            "Organize tools into categories so users can explore them easily.",
        icon: Compass,
    },
    {
        number: "03",
        title: "Compare",
        description:
            "Make it easier to evaluate different AI tools before choosing one.",
        icon: Target,
    },
    {
        number: "04",
        title: "Connect",
        description:
            "Connect AI creators with people looking for useful AI solutions.",
        icon: Globe,
    },
];


export default function AboutPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* hero section about page */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900 px-5 py-24 text-center text-white">
                <div className="relative z-10 mx-auto max-w-4xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
                        <Sparkles size={16} />
                        About AIthinkvera
                    </span>
                    <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
                        Explore AI.
                        <span className="block text-purple-300">
                            Discover Possibilities.
                        </span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                        AIthinkvera is an AI tools discovery platform designed to help
                        people find, explore and compare artificial intelligence tools
                        from different categories.
                    </p>
                    <Link href="/tools" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-purple-700 transition hover:bg-purple-50">
                        Explore AI Tools
                        <ArrowRight size={18} />
                    </Link>
                </div>
                <div className="pointer-event-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-purple-600 blur-3xl" />
                <div className="pointer-event-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
            </section>

            {/* Introduction setup here */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2">
                <div>
                    <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                        Who We Are
                    </span>

                    <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
                        Making AI discovery simple for everyone
                    </h2>

                    <p className="mt-6 leading-8 text-slate-600">
                        Artificial intelligence is growing rapidly, and thousands of AI
                        tools are available across the internet. Finding the right tool
                        for a specific task can be confusing and time-consuming.
                    </p>

                    <p className="mt-4 leading-8 text-slate-600">
                        AIthinkvera aims to simplify that experience by bringing AI tools
                        together in an organized directory. Users can browse categories,
                        discover products and compare available information from one
                        platform.
                    </p>
                </div>

                <div className="relative rounded-3xl bg-gradient-to-br from-purple-100 via-indigo-100 to-blue-100 p-8 md:p-12">
                    <div className="rounded-2xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600 text-white">
                            <Sparkles size={32} />
                        </div>
                        <h3 className="mt-6 text-2xl font-bold text-slate-900">
                            One Platform.
                            <br />
                            Endless AI Possibilities.
                        </h3>
                        <p className="mt-4 leading-7 text-slate-600">
                            Discover tools for productivity, creativity, development,
                            research and much more.
                        </p>
                    </div>
                </div>
            </section>

            {/* missio and vision */}
            <section className="bg-white px-5 py-20">
                <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
                    <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                            <Target size={28} />
                        </div>
                        <h2 className="mt-6 text-2xl font-bold">Our Mission</h2>
                        <p className="mt-4 leading-8 text-slate-300">
                            To make AI tools easier to discover and understand by
                            providing an organized platform where users can explore
                            different AI solutions for their everyday needs.
                        </p>
                    </div>
                    <div className="rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-700 p-8 text-white md:p-10">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white">
                            <Eye size={28} />
                        </div>
                        <h2 className="mt-6 text-2xl font-bold">Our Vision</h2>
                        <p className="mt-4 leading-8 text-purple-100">
                            To become a trusted global destination for discovering and
                            exploring AI tools, helping individuals and businesses make
                            better use of artificial intelligence.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our values section */}
            <section className="mx-auto max-w-7xl px-5 py-20">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-wide text-purple-600">
                        What Matters To Us
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
                        Our Core Values
                    </h2>

                    <p className="mt-4 text-slate-500">
                        The principles that guide the AIthinkvera platform.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <Icon size={24} />
                                </div>
                                <h3 className="mt-5 text-lg font-bold text-slate-900">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                    {item.description}
                                </p>
                            </div>
                        );

                    })}
                </div>
            </section>

            {/* platform goal setup section */}
            <section className="bg-white px-5 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                            Our Approach
                        </span>
                        <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
                            What You Can Do With AIthinkvera
                        </h2>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {goals.map((goal) => {
                            const Icon = goal.icon;
                            return (
                                <div key={goal.number} className="rounded-2xl border border-slate-200 p-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-3xl font-bold text-purple-200">
                                            {goal.number}
                                        </span>
                                        <Icon size={25} className="text-purple-600" />
                                    </div>
                                    <h3 className="mt-6 text-xl font-bold text-slate-600">
                                        {goal.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-500">
                                        {goal.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mx-5 mb-16 rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-700 px-6 py-14 text-center text-white md:mx-auto md:max-w-7xl">
                <Rocket size={38} className="mx-auto" />

                <h2 className="mt-5 text-3xl font-bold">
                    Start Exploring the World of AI
                </h2>

                <p className="mx-auto mt-4 max-w-xl leading-7 text-purple-100">
                    Discover tools that can help you work smarter, create faster
                    and explore new possibilities.
                </p>

                <Link href="/tools" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-purple-700 transition hover:bg-purple-50">
                    Explore AI Tools
                    <ArrowRight size={18} />
                </Link>
            </section>
        </div>
    );
}