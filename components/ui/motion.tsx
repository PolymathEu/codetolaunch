"use client";

import {
    motion,
    useReducedMotion,
    type Variants,
} from "motion/react";
import type { ElementType, ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TAGS = {
    div: motion.div,
    section: motion.section,
    article: motion.article,
    main: motion.main,
    ul: motion.ul,
    li: motion.li,
    h1: motion.h1,
    h2: motion.h2,
    h3: motion.h3,
    p: motion.p,
    span: motion.span,
} as const;

type MotionTag = keyof typeof TAGS;

/* ---------- Group: staggers its MotionItem children ---------- */

interface MotionGroupProps {
    children: ReactNode;
    className?: string;
    id?: string;
    as?: MotionTag;
    /** "mount" animates on load, "inView" animates when scrolled into view */
    trigger?: "mount" | "inView";
    stagger?: number;
    delayChildren?: number;
}

export function MotionGroup({
    children,
    className,
    id,
    as = "div",
    trigger = "mount",
    stagger = 0.12,
    delayChildren = 0.15,
}: MotionGroupProps) {
    const reduced = useReducedMotion();
    const Tag = TAGS[as] as ElementType;

    const variants: Variants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reduced ? 0 : stagger,
                delayChildren: reduced ? 0 : delayChildren,
            },
        },
    };

    const triggerProps =
        trigger === "inView"
            ? { whileInView: "visible", viewport: { once: true, amount: 0.2 } }
            : { animate: "visible" };

    return (
        <Tag
            id={id}
            className={className}
            variants={variants}
            initial={reduced ? false : "hidden"}
            {...triggerProps}
        >
            {children}
        </Tag>
    );
}

/* ---------- Item: blur + fade + rise, inherits from MotionGroup ---------- */

interface MotionItemProps {
    children: ReactNode;
    className?: string;
    as?: MotionTag;
    delay?: number;
    duration?: number;
    y?: number;
    blur?: number;
}

export function MotionItem({
    children,
    className,
    as = "div",
    delay = 0,
    duration = 0.7,
    y = 18,
    blur = 4,
}: MotionItemProps) {
    const reduced = useReducedMotion();
    const Tag = TAGS[as] as ElementType;

    const variants: Variants = {
        hidden: reduced
            ? {}
            : { opacity: 0, y, filter: `blur(${blur}px)` },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: reduced ? 0 : duration,
                delay: reduced ? 0 : delay,
                ease: EASE,
            },
        },
    };

    return (
        <Tag className={className} variants={variants}>
            {children}
        </Tag>
    );
}

/* ---------- Ambient glow behind hero ---------- */

export function HeroAmbient() {
    const reduced = useReducedMotion();

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            <motion.div
                className="absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--hero-glow,rgba(120,120,120,0.09)),transparent_70%)] blur-3xl"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: reduced ? 0 : 1.8,
                    ease: EASE,
                }}
            />
        </div>
    );
}