
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaLinkedin, FaTwitterSquare } from "react-icons/fa";
import { LuSparkles } from "react-icons/lu";
import { PiGitBranch } from "react-icons/pi";
import { IoIosMail } from "react-icons/io";
import { MdArrowRightAlt } from "react-icons/md";

const footerLinks = {
    Explore: [
        { name: "AI Tools", href: "/tools" },
        { name: "AI Companies", href: "/companies" },
        { name: "Categories", href: "/categories" },
        { name: "Trending Tools", href: "/tools?sort=popular" },
    ],
    Resources: [
        { name: "About Us", href: "/about" },
        // { name: "Contact", href: "/contact" },
        // { name: "Blog", href: "/blog" },
        { name: "Submit AI Tool", href: "/submit-tool" },
    ],
    Legal: [
        { name: "Privacy Policy", href: "#privacy-policy" },
        { name: "Terms & Conditions", href: "#terms" },
        { name: "Disclaimer", href: "#disclaimer" },
    ],
};

export default function Footer() {
    const pathname = usePathname();
    const [year, setYear] = useState(null);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setYear(new Date().getFullYear());
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, []);

    if (pathname?.startsWith("/admin")) {
        return null;
    }

    const socialLinks = [
        { icon: FaLinkedin, href: "#", label: "LinkedIn" },
        { icon: FaTwitterSquare, href: "#", label: "Twitter" },
        // { icon: PiGitBranch, href: "#", label: "GitHub" },
        {
            icon: IoIosMail,
            href: "mailto:skb.beniwal.73@gmail.com",
            label: "Email",
        },
    ];

    return (
        <footer className="bg-[#111827] text-white">
            <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">

                <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-5">

                    <div className="lg:col-span-2">
                        <Link href="/" className="mb-5 inline-flex items-center gap-2"     >
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600">
                                <LuSparkles size={23} />
                            </div>

                            <span className="text-2xl font-bold tracking-tight">
                                AIthink<span className="text-purple-400">vera</span>
                            </span>
                        </Link>

                        <p className="max-w-sm text-sm leading-7 text-slate-400">
                            Discover the best AI tools and companies in one place.
                            Explore innovative AI solutions and find the right tools
                            to make your work smarter, faster, and easier.
                        </p>


                        <div className="mt-6 flex gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a key={social.label} href={social.href} aria-label={social.label} target={social.href.startsWith("http") ? "_blank" : undefined}
                                        rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-purple-500 hover:bg-purple-600 hover:text-white">
                                        <Icon size={20} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading}>
                            <h3 className="mb-5 text-base font-semibold">
                                {heading}
                            </h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-sm text-slate-400 transition hover:text-purple-400">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-5 border-b border-white/10 py-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h3 className="text-lg font-semibold">
                            Stay Updated with AI
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">
                            Get the latest AI tools and technology updates.
                        </p>
                    </div>

                    <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-md gap-2">
                        <input type="email" required placeholder="Enter your email" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-purple-500" />

                        <button type="submit" className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-700">
                            Subscribe
                            <MdArrowRightAlt size={20} />
                        </button>
                    </form>
                </div>
                <div className="flex flex-col gap-3 pt-7 text-center text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:text-left">
                    <p>
                        © {year ?? ""} Aithinkvera. All rights reserved.
                    </p>
                    <p>
                        Making AI Discovery Simple and Accessible.
                    </p>
                </div>

            </div>
        </footer>
    );
}

// import Link from "next/link";
// import { Sparkles } from "lucide-react";

// export default function Footer() {
//     const [year, setYear] = useState(null);

//     useEffect(() => {
//         const timeoutId = window.setTimeout(() => {
//             setYear(new Date().getFullYear());
//         }, 0);

//         return () => window.clearTimeout(timeoutId);
//     }, []);

//     return (
//         <footer className="border-t border-gray-200 bg-white">
//             <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 md:flex-row">

//                 <Link href="/" className="flex items-center gap-2">
//                     <Sparkles className="text-purple-600" size={22} />
//                     <span className="text-xl font-bold text-gray-900">
//                         AI<span className="text-purple-600">thinkvera</span>
//                     </span>
//                 </Link>

//                 <p className="text-center text-sm text-gray-500">
//                     Explore AI. Discover Possibilities.
//                 </p>

//                 <p className="text-sm text-gray-500">
//                     © {year ?? ""} AIthinkvera. All rights reserved.
//                 </p>

//             </div>
//         </footer>
//     );
// }


