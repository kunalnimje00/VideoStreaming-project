import React, { useState } from "react";
import {
    Menu,
    X,
    House,
    MessageSquare,
    Users,
    History,
    ListVideo,
    Video,
    UserRound,
    ThumbsUp
} from "lucide-react";
import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

/* ---------- Brand icons (inline SVG, no external package) ---------- */

function GithubIcon({ size = 24, className = "" }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill="currentColor"
            className={className}
            aria-hidden="true"
        >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
    );
}

function LinkedinIcon({ size = 24, className = "" }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill="currentColor"
            className={className}
            aria-hidden="true"
        >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

/* ---------- Sidebar ---------- */

function Sidebar() {
    const { authStatus } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const generalNavItems = [
        { name: "Home", slug: "/", icon: House },
        { name: "Tweets", slug: "/tweets", icon: MessageSquare },
    ];

    const myNavItems = [
        { name: "Subscriptions", slug: "/subscription", icon: Users },
        { name: "History", slug: "/watchHistory", icon: History },
        { name: "Playlists", slug: "/playlists", icon: ListVideo },
        { name: "My Videos", slug: "/myVideos", icon: Video },
        { name: "My Tweets", slug: "/myTweets", icon: UserRound },
        { name: "Liked Videos", slug: "/likedVideos", icon: ThumbsUp },
    ];

    const linkClass = ({ isActive }) =>
        `flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
            isActive
                ? "bg-[#B8DBD9]/40 text-[#284B63]"
                : "text-slate-600 hover:bg-[#B8DBD9]/20 hover:text-[#284B63]"
        }`;

    return (
        <div className="relative">
            {/* Hamburger Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
                className="rounded-lg p-2 text-[#284B63] transition hover:bg-[#B8DBD9]/30"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            {isOpen && (
                <div className="fixed bottom-0 left-0 top-14 z-40 flex w-50 flex-col border-r border-[#B8DBD9]/50 bg-white shadow-lg">
                    {/* Navigation */}
                    <div className="flex-1 overflow-y-auto px-3 py-4">
                        {/* General Section */}
                        {generalNavItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.slug}
                                end={item.slug === "/"}
                                className={linkClass}
                                onClick={() => setIsOpen(false)}
                            >
                                <item.icon size={20} strokeWidth={1.8} />
                                <span>{item.name}</span>
                            </NavLink>
                        ))}

                        {/* You Section */}
                        {authStatus && (
                            <>
                                <div className="my-3 border-t border-[#B8DBD9]/50" />

                                <h3 className="px-4 py-2 text-base font-semibold text-[#284B63]">
                                    You <span className="ml-1">›</span>
                                </h3>

                                {myNavItems.map((item) => (
                                    <NavLink
                                        key={item.name}
                                        to={item.slug}
                                        className={linkClass}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <item.icon size={20} strokeWidth={1.8} />
                                        <span>{item.name}</span>
                                    </NavLink>
                                ))}
                            </>
                        )}
                    </div>

                    {/* Developer Links */}
                    <div className="shrink-0 border-t border-[#B8DBD9]/50 bg-white px-4 py-4">
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-[#6B9080]">
                            Connect with Developer
                        </p>

                        <div className="flex items-center gap-4">
                            <a
                                href="https://github.com/kunalnimje00"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Visit my GitHub"
                                aria-label="GitHub"
                                className="rounded-lg p-2 text-[#284B63] transition-all duration-200 hover:scale-110 hover:bg-[#B8DBD9]/40"
                            >
                                <GithubIcon size={21} />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/kunalnimje00/"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Connect on LinkedIn"
                                aria-label="LinkedIn"
                                className="rounded-lg p-2 text-[#284B63] transition-all duration-200 hover:scale-110 hover:bg-[#B8DBD9]/40"
                            >
                                <LinkedinIcon size={21} />
                            </a>
                        </div>
                        <p className="mt-4 text-center text-xs text-slate-400">
                            © 2026 NexStream. All rights reserved.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Sidebar;