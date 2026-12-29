import { Check } from "lucide-react";
import {
    MotionGroup,
    MotionItem,
} from "@/components/ui/motion";
import { ShimmeringText } from "@/components/ui/shimmering-text";

const features = [
    "Auth",
    "Payments",
    "Database",
    "Email",
    "Rate limiting",
    "Analytics",
    "SEO ready",
] as const;

const trustPoints = [
    "Clean, strict TypeScript codebase",
    "Conventional commits, no messy history",
    "Human-written documentation",
    "Built by a founder, for founders",
    "No AI slop",
] as const;

const marketPilotTopics = [
    "Positioning",
    "Pricing",
    "Go-to-Market",
    "Conversion",
    "Retention",
] as const;

const stack = [
    "Next.js 16",
    "TypeScript strict",
    "Tailwind v4",
    "shadcn/ui",
    "Better Auth",
    "Drizzle ORM",
    "Supabase",
    "Polar.sh",
    "Resend",
    "Upstash Redis",
    "PostHog",
    "Zod",
] as const;

const HEADING_CLASS =
    "max-w-[760px] text-balance text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-jet-ink sm:text-4xl md:text-5xl";

export default function Sections() {
    return (
        <>
            {/* Problem */}
            <MotionGroup
                as="section"
                trigger="inView"
                className="border-t border-dove/70 py-20 sm:py-24"
            >
                <div className="mx-auto grid w-full max-w-[1200px] gap-8 px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-16 sm:px-8">
                    <MotionItem as="h2" className={HEADING_CLASS}>
                        Most founders spend their first two weeks on auth, payments, and database config, not on their actual product.
                    </MotionItem>

                    <div className="flex flex-col justify-end gap-5 text-base leading-7 text-steel sm:text-lg sm:leading-8">
                        <MotionItem as="p">
                            By the time the boilerplate is ready, momentum is gone.
                        </MotionItem>
                        <MotionItem as="p" className="font-medium text-steel">
                            Code To Launch eliminates that entirely.
                        </MotionItem>
                    </div>
                </div>
            </MotionGroup>

            {/* Features */}
            <MotionGroup
                as="section"
                id="products"
                trigger="inView"
                className="scroll-mt-24 border-t border-dove/70 py-20 sm:py-24"
            >
                <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-2 md:items-start md:gap-16 sm:px-8">
                    <div>
                        <MotionItem as="h2" className={HEADING_CLASS}>
                            Everything wired up. Just add your API keys.
                        </MotionItem>

                        <MotionItem as="p" className="mt-6 max-w-[560px] text-base leading-7 text-steel">
                            Auth, payments, database, email, rate limiting, analytics, and SEO. All set up with the latest stack, strict TypeScript, clean commits, and full documentation. Clone, add your API keys, ship.
                        </MotionItem>

                        <MotionGroup
                            as="ul"
                            trigger="inView"
                            stagger={0.06}
                            className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3"
                        >
                            {features.map((feature) => (
                                <MotionItem
                                    key={feature}
                                    as="li"
                                    className="flex items-center gap-2 text-sm text-jet-ink"
                                >
                                    <Check aria-hidden="true" className="size-4 shrink-0 text-fog" />
                                    {feature}
                                </MotionItem>
                            ))}
                        </MotionGroup>

                        <MotionGroup
                            as="ul"
                            trigger="inView"
                            stagger={0.06}
                            className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-dove/70 pt-6"
                        >
                            {trustPoints.map((point) => (
                                <MotionItem key={point} as="li" className="text-sm text-fog">
                                    {point}
                                </MotionItem>
                            ))}
                        </MotionGroup>
                    </div>

                    <MotionItem className="rounded-2xl bg-cream p-5 sm:p-8">
                        <div className="rounded-xl bg-charcoal p-5 text-paper sm:p-7">
                            <div aria-hidden="true" className="mb-6 flex gap-2">
                                <span className="size-2 rounded-full bg-[#ff5f57]" />
                                <span className="size-2 rounded-full bg-[#ffbd2e]" />
                                <span className="size-2 rounded-full bg-[#28c840]" />
                            </div>
                            <p className="font-mono text-xs leading-6 text-fog">
                                CODE TO LAUNCH / READY TO SHIP
                            </p>
                            <ul className="mt-5 space-y-3 font-mono text-sm leading-6">
                                {features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3">
                                        <Check aria-hidden="true" className="size-4 text-white/70" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </MotionItem>
                </div>
            </MotionGroup>

            {/* MarketPilot */}
            <MotionGroup
                as="section"
                id="marketpilot"
                trigger="inView"
                className="scroll-mt-24 border-t border-dove/70 py-20 sm:py-24"
            >
                <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 sm:px-8">
                    <MotionItem className="order-2 rounded-2xl bg-cream p-6 sm:p-10 md:order-1">
                        <p className="font-mono text-xs leading-5 text-jet-ink">MarketPilot</p>
                        <p className="mt-1 text-sm leading-6 text-fog">
                            AI marketing strategist, a Claude skill
                        </p>
                        <p className="mt-6 text-xs leading-5 text-fog">Covers</p>
                        <MotionGroup
                            as="ul"
                            trigger="inView"
                            stagger={0.08}
                            className="mt-3 divide-y divide-dove/70"
                        >
                            {marketPilotTopics.map((item) => (
                                <MotionItem
                                    key={item}
                                    as="li"
                                    className="py-4 text-lg text-jet-ink first:pt-0 last:pb-0"
                                >
                                    {item}
                                </MotionItem>
                            ))}
                        </MotionGroup>
                    </MotionItem>

                    <div className="order-1 md:order-2">
                        <MotionItem as="h2" className={HEADING_CLASS}>
                            Your AI marketing strategist, included.
                        </MotionItem>
                        <MotionItem as="p" className="mt-6 text-base leading-7 text-steel">
                            A great product still needs a plan to reach customers. MarketPilot is a Claude skill that helps you define your positioning, set your pricing, plan your Go-to-Market, and improve conversion and retention, based on your actual business, not generic templates.
                        </MotionItem>
                    </div>
                </div>
            </MotionGroup>


            {/* Stack */}
            <MotionGroup
                as="section"
                id="stack"
                trigger="inView"
                className="scroll-mt-24 border-t border-dove/70 py-20 sm:py-24"
            >
                <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
                    <MotionItem as="h2" className={HEADING_CLASS}>
                        Built with the right tools.
                    </MotionItem>

                    <MotionItem
                        as="p"
                        className="mt-4 max-w-[520px] text-base leading-7 text-steel"
                    >
                        Current stable versions. No bloat. Every library chosen for a reason.
                    </MotionItem>

                    <MotionGroup
                        as="ul"
                        trigger="inView"
                        stagger={0.025}
                        className="mt-8 flex flex-wrap gap-3"
                    >
                        {stack.map((item) => (
                            <MotionItem key={item} as="li">
                                <span
                                    className="
                            inline-flex select-none items-center
                            rounded-full border border-dove
                            px-4 py-2
                            font-sans text-xs leading-5 sm:text-sm
                            transition-[transform,border-color]
                            duration-150 ease-out
                            hover:-translate-y-0.5
                            hover:scale-[1.04]
                            hover:border-fog
                            active:scale-[0.97]
                            motion-reduce:transition-none
                            motion-reduce:hover:transform-none
                        "
                                >
                                    <ShimmeringText
                                        text={item}
                                        duration={3}
                                        delay={0}
                                        repeat
                                        repeatDelay={3}
                                        startOnView
                                        once={false}
                                        spread={2}
                                        color="#D4D4D8"
                                        shimmerColor="#FFFFFF"
                                    />
                                </span>
                            </MotionItem>
                        ))}
                    </MotionGroup>
                </div>
            </MotionGroup>


        </>
    );
}