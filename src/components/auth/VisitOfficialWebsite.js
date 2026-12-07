
"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";

export default function VisitOfficialWebsite({
    website,
    buttonText = "Visit Official Website",
    className,
    onAuthenticated,
}) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showAuth, setShowAuth] = useState(false);

    const handleClick = () => {
        if (isLoggedIn) {
            if (onAuthenticated) {
                onAuthenticated();
            } else if (website) {
                window.open(website, "_blank", "noopener,noreferrer");
            }
            return;
        }

        setShowAuth(true);
    };

    const handleAuthSuccess = () => {
        setIsLoggedIn(true);
        setShowAuth(false);

        if (onAuthenticated) {
            onAuthenticated();
        } else if (website) {
            window.open(website, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={handleClick}
                className={className || "mt-7 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"}
            >
                {buttonText}
                {!onAuthenticated && <ExternalLink size={17} />}
            </button>

            <AuthModal
                isOpen={showAuth}
                onClose={() => setShowAuth(false)}
                onSuccess={handleAuthSuccess}
            />
        </>
    );
}
