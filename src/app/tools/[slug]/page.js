import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
    ArrowLeft, Star, CheckCircle2, XCircle, Sparkles, Globe, CalendarDays, Monitor, Tag,
} from "lucide-react";

import { tools } from "@/data/tools";
import VisitOfficialWebsite from "@/components/auth/VisitOfficialWebsite";
export async function generateStaticParams() {
    return tools.map(({ slug }) => ({ slug }));
}

export default async function ToolDetailsPage({ params }) {
    const { slug } = await params;

    const tool = tools.find((item) => item.slug === slug);

    if (!tool) {
        notFound();
    }

    // This is return function method should be change here for new method and re-rendered setup 
    return (
        <div className="min-h-screen bg-slate-50">
            {/* breadcrumb */}
            <div className="mx-auto max-w-7xl px-5 pt-8">
                <Link href="/tools" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-purple-600">
                    <ArrowLeft size={16} />
                    Back to Explore Tools
                </Link>
            </div>

            {/* Main header this section */}

            <section className="mx-auto max-w-7xl px-5 py-10">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
                    <div className="flex flex-col gap-7 md:flex-row md:place-items-start">
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-slate-100">
                            {tool.logo ? (
                                <Image src={tool.logo} alt={`${tool.name} logo`} width={65} height={65} unoptimized className="h-16 w-16 object-contain" />
                            ) : (
                                <Sparkles size={35} className="text-purple-600" />
                            )}
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
                                    {tool.name}
                                </h1>
                                {tool.featured && (
                                    <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                                        Featured
                                    </span>
                                )}
                            </div>
                            <p className="mt-4 max-w-3xl leading-7 text-slate-600">
                                {tool.description}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
                                    <Tag size={15} />
                                    {tool.category}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-4 py-2 text-sm font-semibold text-yellow-700">
                                    <Star size={15} className="fill-yellow-400 text-yellow-400" />
                                    {tool.rating ?? "N/A"}
                                </span>
                            </div>
                            {/* <a href={tool.website} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700">
                                Visit Official Website
                                <ExternalLink size={17} />
                            </a> */}
                            <VisitOfficialWebsite website={tool.website} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Details content */}
            <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 lg:grid-cols-3">

                <div className="space-y-8 lg:col-span-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-7">
                        <h2 className="text-2xl font-bold text-slate-900">
                            Key Features
                        </h2>
                        <div className="mt-6 space-y-4">
                            {(tool.features || []).map((feature, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-green-500" />
                                    <p className="text-slate-600">{feature}</p>
                                </div>
                            ))}
                            {!tool.features?.length && (
                                <p className="text-sm text-slate-500"> Feature information is not available yet.</p>
                            )}
                        </div>
                    </div>
                    {/* {Pros and cons} */}
                    <div className="grid gap-6  md:grid-cols-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-7">
                            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                                <CheckCircle2 className="text-green-500" />
                                Pros
                            </h2>
                            <div className="mt-5 space-y-4">
                                {(tool.pros || []).map((item, index) => (
                                    <p key={index} className="flex gap-2 text-sm text-slate-600">
                                        <CheckCircle2 size={17} className="shrink-0 text-green-500" />
                                        {item}
                                    </p>
                                ))}
                                {!tool.pros?.length && (
                                    <p className="text-sm text-slate-500">
                                        Pros information is not available yet.
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white p-7">
                            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                                <XCircle className="text-red-500" />
                                Cons
                            </h2>

                            <div className="mt-5 space-y-4">
                                {(tool.cons || []).map((item, index) => (
                                    <p key={index} className="flex gap-2 text-sm text-slate-600">
                                        <XCircle size={17} className="shrink-0 text-red-500" />
                                        {item}
                                    </p>
                                ))}

                                {!tool.cons?.length && (
                                    <p className="text-sm text-slate-500">
                                        Cons information is not available yet.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* right sidebar */}

                <aside>
                    <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-slate-900">
                            Tool Information
                        </h2>
                        <div className="mt-7 space-y-6">
                            <div className="flex gap-3">
                                <Globe className="shrink-0 text-purple-600" size={20} />
                                <div>
                                    <p className="text-xs text-slate-400">Company</p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {tool.company || "Not available"}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <CalendarDays className="shrink-0 text-purple-600" size={20} />
                                <div>
                                    <p className="text-xs text-slate-400">Launch Date</p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {tool.launched || "Not available"}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Monitor className="shrink-0 text-purple-600" size={20} />
                                <div>
                                    <p className="text-xs text-slate-400">Platforms</p>
                                    <div className="mt-1 flex flex-wrap gap-2">
                                        {tool.platforms?.length ? (
                                            tool.platforms.map((platform) => (
                                                <span key={platform} className="rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-700">
                                                    {platform}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-sm text-slate-500">
                                                Not available
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="border-t border-slate-100 pt-5">
                                <p className="text-xs text-slate-400">Best For</p>
                                <p className="mt-2 leading-6 text-slate-700">
                                    {tool.bestFor || "Not available"}
                                </p>
                            </div>
                        </div>
                        <VisitOfficialWebsite
                            website={tool.website}
                            buttonText={`Try ${tool.name}`}
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
                        />
                        {/* <a href={tool.website} target="_blank" rel="noopener noreferrer" className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800" >
                            Try {tool.name}
                            <ExternalLink size={16} />
                        </a> */}
                    </div>
                </aside>
            </section>
        </div>
    );
}
