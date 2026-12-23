
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Star, ArrowUpRight, Sparkles } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";

export default function ToolCard({ tool }) {

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showAuth, setShowAuth] = useState(false);
    const [imageError, setImageError] = useState(false);

    const handleVisitWebsite = () => {
        if (isLoggedIn) {
            window.open(tool.website, "_blank", "noopener,noreferrer");
            return;
        }

        setShowAuth(true);
    };

    const handleAuthSuccess = () => {
        setIsLoggedIn(true);
        setShowAuth(false);

        window.open(tool.website, "_blank", "noopener,noreferrer");
    };

    const detailsUrl = tool.detailsUrl || `/tools/${tool.slug}`;
    const isExternalDetailsUrl = detailsUrl.startsWith("http");


    return (
        <>
            <div className="group rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg">
                <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-2">
                        {/* <<<<<<< HEAD
                        {tool.logo ? (
                            <Image src={tool.logo} alt={`${tool.name} logo`} width={40} height={40} unoptimized className="h-10 w-10 object-contain" />
                        ) : (
                            <Sparkles className="text-purple-600" size={24} /> */}
                        {/* ======= */}
                        {tool.logo && !imageError ? (
                            <Image
                                src={tool.logo}
                                alt={`${tool.name} logo`}
                                width={40}
                                height={40}
                                unoptimized
                                onError={() => setImageError(true)}
                                className="h-10 w-10 object-contain"
                            />
                        ) : (
                            <span className="text-sm font-bold text-purple-600" aria-hidden="true">
                                {tool.name?.charAt(0) || "AI"}
                            </span>
                            // >>>>>>> 2cs87250 (New listing add api add threw)
                        )}
                    </div>
                    {tool.featured && (
                        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">
                            Featured
                        </span>
                    )}
                </div>

                <div className="mt-5">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-gray-900">
                            {tool.name}
                        </h3>
                        <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                            <Star size={15} fill="currentColor" />
                            {tool.rating ?? "—"}
                        </div>
                    </div>
                    <p className="mt-2 text-sm font-medium text-purple-600">
                        {tool.category}
                    </p>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                        {tool.description}
                    </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                        {tool.pricing}
                    </span>
                    <div className="flex items-center gap-3">

                        {/* Visit Official Website */}
                        {/* <button type="button" onClick={handleVisitWebsite} aria-label={`Visit ${tool.name}`} className="text-gray-500 transition hover:text-purple-600">
                            <ExternalLink size={18} />
                        </button> */}

                        <button
                            type="button"
                            onClick={handleVisitWebsite}
                            aria-label={`Visit ${tool.name}`}
                            className="text-gray-500 transition hover:text-purple-600"
                        >
                            <ExternalLink size={18} />
                        </button>

                        {isExternalDetailsUrl ? (
                            <a href={detailsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700">
                                Details
                                <ArrowUpRight size={16} />
                            </a>
                        ) : (
                            <Link href={detailsUrl} className="flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700">
                                Details
                                <ArrowUpRight size={16} />
                            </Link>
                        )}
                    </div>
                    {/* <div className="flex items-center gap-3">

                    <a href={tool.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${tool.name}`} className="text-gray-500 transition hover:text-purple-600">
                        <ExternalLink size={18} />
                    </a>

                    <Link href={`/tools/${tool.slug}`} className="flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700">
                        Details
                        <ArrowUpRight size={16} />
                    </Link>
                </div> */}
                </div>
            </div>
            {/* auth modal setup login and register */}
            <AuthModal
                isOpen={showAuth}
                onClose={() => setShowAuth(false)}
                onSuccess={handleAuthSuccess}
            />
        </>

    );
}
