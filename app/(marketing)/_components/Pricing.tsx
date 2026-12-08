"use client";

import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL;

// Fail the production build instead of shipping a button that does nothing.
if (!checkoutUrl && process.env.NODE_ENV === "production") {
    throw new Error(
        "NEXT_PUBLIC_CHECKOUT_URL is not set. Add your Polar.sh checkout link to the environment before building.",
    );
}

const included = [
    "Code To Launch boilerplate (private repo access)",
    "MarketPilot Claude skill",
    "Full documentation",
    "Lifetime access and all future updates",
] as const;

// TODO: add "Can I get a refund?" once the refund policy is decided.
const questions = [
    {
        question: "What is Code To Launch?",
        answer:
            "A production ready Next.js 16 SaaS boilerplate. Everything wired up: auth, payments, database, email, rate limiting, analytics, and SEO.",
    },
    {
        question: "What is MarketPilot?",
        answer:
            "A Claude AI skill that acts as your personal marketing strategist. It helps you shape your positioning, set your price, plan how to reach customers, and improve conversion and retention, based on your business.",
    },
    {
        question: "What do I need to set up?",
        answer:
            "Free accounts on Supabase, Polar.sh, Resend, Upstash, and PostHog. Copy their API keys into your .env file and you are ready to build. The documentation walks you through each one.",
    },
    {
        question: "Are there any other costs?",
        answer:
            "Supabase, Resend, Upstash, and PostHog all have free tiers, and most hosting platforms let you deploy for free, so you can launch your first app for $0 per month. Polar.sh only charges a fee when you make a sale.",
    },
    {
        question: "Is this a subscription?",
        answer:
            "No. You pay once and keep lifetime access, with no subscription and no upsells.",
    },
] as const;

const smoothTransition = {
    duration: 0.45,
    ease: [0.22, 1, 0.36, 1] as const,
};

export default function Pricing() {
    const [activeFaq, setActiveFaq] = useState<number | null>(null);

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="pricing"
                className="scroll-mt-24 border-t border-dove/70 py-20 sm:py-24"
            >
                <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
                    <div className="mx-auto max-w-[840px]">
                        {/* Pricing heading */}
                        <div className="mb-8 text-center">
                            <h2 className="text-balance text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-jet-ink sm:text-4xl md:text-5xl">
                                One price. Everything included.
                            </h2>
                        </div>

                        {/* Pricing card */}
                        <article
                            id="purchase"
                            className="rounded-2xl bg-cream p-6 sm:p-10"
                        >
                            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                                <div>
                                    <p className="text-sm font-medium text-fog">
                                        Code To Launch
                                    </p>

                                    <p className="mt-5 flex items-baseline gap-3">
                                        <s className="text-2xl text-pewter">$149</s>
                                        <span className="text-6xl font-normal leading-none tracking-[-0.025em] text-jet-ink">
                                            $99
                                        </span>
                                    </p>

                                    <p className="mt-3 text-xs text-fog">
                                        Launch price
                                    </p>

                                    <p className="mt-4 text-sm leading-6 text-fog">
                                        One-time payment. No subscription. No upsells.
                                    </p>
                                </div>

                                <ul className="space-y-3">
                                    {included.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-sm leading-5 text-jet-ink"
                                        >
                                            <Check
                                                aria-hidden="true"
                                                className="mt-0.5 size-4 shrink-0"
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8 border-t border-dove/70 pt-6 text-center">
                                <LinkButton
                                    href={checkoutUrl ?? "#purchase"}
                                    scroll={false}
                                    className="min-h-12 px-5 py-3"
                                >
                                    Get Code To Launch for $99
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                </LinkButton>
                                <p className="mt-3 text-xs text-fog">
                                    Secure checkout by Polar.sh
                                </p>
                            </div>
                        </article>

                        <p className="mt-4 text-center text-sm text-fog">
                            You get private repo access right after payment.
                        </p>

                        {/* Apple-inspired FAQ */}
                        <section
                            className="mt-20 border-t border-dove/70 pt-16 sm:mt-24 sm:pt-20"
                            aria-labelledby="faq-title"
                        >
                            <div className="mx-auto max-w-[760px]">
                                <h2
                                    id="faq-title"
                                    className="text-3xl font-normal leading-tight tracking-[-0.025em] text-jet-ink sm:text-4xl"
                                >
                                    Frequently Asked Questions
                                </h2>

                                <div className="mt-8 divide-y divide-dove/70 border-y border-dove/70">
                                    {questions.map(({ question, answer }, index) => {
                                        const isOpen = activeFaq === index;
                                        const buttonId = `faq-button-${index}`;
                                        const panelId = `faq-panel-${index}`;

                                        return (
                                            <motion.article
                                                layout
                                                key={question}
                                                transition={{
                                                    layout: {
                                                        type: "spring",
                                                        stiffness: 380,
                                                        damping: 36,
                                                        mass: 0.8,
                                                    },
                                                }}
                                            >
                                                <button
                                                    type="button"
                                                    id={buttonId}
                                                    aria-expanded={isOpen}
                                                    aria-controls={panelId}
                                                    onClick={() =>
                                                        setActiveFaq(isOpen ? null : index)
                                                    }
                                                    className="group flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium text-jet-ink outline-none transition-colors duration-200 hover:text-steel focus-visible:ring-2 focus-visible:ring-jet-ink focus-visible:ring-offset-4"
                                                >
                                                    <span>{question}</span>

                                                    <motion.span
                                                        animate={{ rotate: isOpen ? 45 : 0 }}
                                                        transition={{
                                                            duration: 0.25,
                                                            ease: [0.22, 1, 0.36, 1],
                                                        }}
                                                        className="flex size-6 shrink-0 items-center justify-center text-jet-ink/50 transition-colors duration-200 group-hover:text-jet-ink"
                                                        aria-hidden="true"
                                                    >
                                                        <span className="relative block size-3">
                                                            <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current" />
                                                            <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current" />
                                                        </span>
                                                    </motion.span>
                                                </button>

                                                {/* Always rendered so the answer text is in the initial HTML for crawlers. */}
                                                <motion.div
                                                    id={panelId}
                                                    role="region"
                                                    aria-labelledby={buttonId}
                                                    aria-hidden={!isOpen}
                                                    initial={false}
                                                    animate={{
                                                        height: isOpen ? "auto" : 0,
                                                        opacity: isOpen ? 1 : 0,
                                                        y: isOpen ? 0 : -8,
                                                    }}
                                                    transition={{
                                                        height: smoothTransition,
                                                        opacity: {
                                                            duration: 0.3,
                                                            ease: "easeOut",
                                                        },
                                                        y: smoothTransition,
                                                    }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="max-w-[680px] pb-6 pr-10 text-sm leading-7 text-steel">
                                                        {answer}
                                                    </p>
                                                </motion.div>
                                            </motion.article>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}