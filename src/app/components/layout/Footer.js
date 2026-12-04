
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 md:flex-row">

                <Link href="/" className="flex items-center gap-2">
                    <Sparkles className="text-purple-600" size={22} />
                    <span className="text-xl font-bold text-gray-900">
                        AI<span className="text-purple-600">thinkvera</span>
                    </span>
                </Link>

                <p className="text-center text-sm text-gray-500">
                    Explore AI. Discover Possibilities.
                </p>

                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} AIthinkvera. All rights reserved.
                </p>

            </div>
        </footer>
    );
}
