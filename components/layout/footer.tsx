"use client";

import Link from "next/link";
import { Signature } from "@/components/ui/signature";

import {
    InstagramLogo,
    LinkedinLogo,
    ThreadsLogo,
    YoutubeLogo,
} from "@phosphor-icons/react";

const socialLinks = [
    {
        name: "Threads",
        href: "https://www.threads.com/@iamzeiyn",
        icon: ThreadsLogo,
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@iamzeiyn",
        icon: YoutubeLogo,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/zeiyn/",
        icon: LinkedinLogo,
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/iamzeiyn",
        icon: InstagramLogo,
    },
] as const;

const legalLinks = [
    { name: "Terms", href: "/terms" },
    { name: "Privacy", href: "/privacy" },
] as const;

export default function Footer() {
    return (
        <footer className="relative w-full overflow-hidden border-t border-border/50 bg-background font-sans">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 pb-8 pt-10 sm:px-8 sm:pt-14 md:pt-16">
                {/* SIGNATURE WORDMARK */}

                <div className="mb-10 flex w-full max-w-5xl items-center justify-center px-1 sm:mb-12 sm:px-4">
                    <Signature
                        text="Code To Launch"
                        color="currentColor"
                        duration={1.2}
                        delay={0}
                        inView
                        once
                        className="text-foreground"
                    />
                </div>

                {/* SOCIAL LINKS */}

                <nav
                    aria-label="Social links"
                    className="mb-7 flex items-center justify-center gap-5 sm:gap-6"
                >
                    {socialLinks.map(({ name, href, icon: Icon }) => (
                        <Link
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            title={name}
                            className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-foreground"
                        >
                            <Icon size={19} weight="regular" aria-hidden="true" />
                        </Link>
                    ))}
                </nav>

                {/* LEGAL LINKS */}

                <nav
                    aria-label="Legal links"
                    className="mb-7 flex items-center justify-center gap-4 text-xs font-medium tracking-wide text-muted-foreground/70 sm:text-sm"
                >
                    {legalLinks.map(({ name, href }, index) => (
                        <span key={name} className="flex items-center gap-4">
                            <Link
                                href={href}
                                className="transition-colors duration-300 hover:text-foreground"
                            >
                                {name}
                            </Link>

                            {index < legalLinks.length - 1 && (
                                <span aria-hidden="true" className="text-muted-foreground/40">
                                    ·
                                </span>
                            )}
                        </span>
                    ))}
                </nav>

                {/* COPYRIGHT */}

                <p className="text-center text-xs font-medium tracking-wide text-muted-foreground/70 sm:text-sm">
                    © 2026 Code To Launch. All rights reserved.
                </p>
            </div>
        </footer>
    );
}