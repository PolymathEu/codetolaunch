
"use client";

import React, { useMemo, useRef } from "react";
import {
    motion,
    useInView,
    useReducedMotion,
    type UseInViewOptions,
} from "motion/react";

import { cn } from "@/lib/utils";

interface ShimmeringTextProps {
    text: string;
    duration?: number;
    delay?: number;
    repeat?: boolean;
    repeatDelay?: number;
    className?: string;
    startOnView?: boolean;
    once?: boolean;
    inViewMargin?: UseInViewOptions["margin"];
    spread?: number;
    color?: string;
    shimmerColor?: string;
}

export function ShimmeringText({
    text,
    duration = 2.4,
    delay = 0,
    repeat = true,
    repeatDelay = 1.5,
    className,
    startOnView = true,
    once = false,
    inViewMargin,
    spread = 2,
    color = "#A1A1AA",
    shimmerColor = "#FFFFFF",
}: ShimmeringTextProps) {
    const ref = useRef<HTMLSpanElement>(null);

    const isInView = useInView(ref, {
        once,
        margin: inViewMargin,
    });

    const shouldReduceMotion = useReducedMotion();
    const shouldAnimate = !startOnView || isInView;

    const dynamicSpread = useMemo(
        () => text.length * spread,
        [text, spread]
    );

    return (
        <motion.span
            ref={ref}
            className={cn(
                "relative inline-block bg-clip-text text-transparent",
                "bg-[length:250%_100%,auto]",
                "bg-no-repeat",
                className
            )}
            style={
                {
                    "--spread": `${dynamicSpread}px`,
                    "--base-color": color,
                    "--shimmer-color": shimmerColor,
                    "--shimmer-bg":
                        "linear-gradient(90deg, transparent calc(50% - var(--spread)), var(--shimmer-color), transparent calc(50% + var(--spread)))",
                    backgroundImage:
                        "var(--shimmer-bg), linear-gradient(var(--base-color), var(--base-color))",
                } as React.CSSProperties
            }
            initial={{
                backgroundPosition: "100% center",
                opacity: 0,
            }}
            animate={
                shouldReduceMotion
                    ? {
                        backgroundPosition: "0% center",
                        opacity: 1,
                    }
                    : shouldAnimate
                        ? {
                            backgroundPosition: "0% center",
                            opacity: 1,
                        }
                        : {}
            }
            transition={{
                backgroundPosition: shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        repeat: repeat ? Infinity : 0,
                        duration,
                        delay,
                        repeatDelay,
                        ease: "linear",
                    },
                opacity: {
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : delay,
                },
            }}
        >
            {text}
        </motion.span>
    );
}