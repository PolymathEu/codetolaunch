"use client";

import { useId } from "react";
import { motion } from "motion/react";
import data from "./signature-data.json";

const PATH_VARIANTS = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
};

const FONT_SIZE = 64;

function getPathTransition(index: number, duration: number, delay: number) {
    const pathDelay = delay + index * 0.12;
    return {
        pathLength: { delay: pathDelay, duration, ease: "easeInOut" as const },
        opacity: { delay: pathDelay + 0.01, duration: 0.01 },
    };
}

interface MotionPathsProps {
    paths: string[];
    stroke: string;
    strokeWidth: number;
    duration: number;
    delay: number;
}

function MotionPaths({ paths, stroke, strokeWidth, duration, delay }: MotionPathsProps) {
    return (
        <>
            {paths.map((d, index) => (
                <motion.path
                    key={index}
                    d={d}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    variants={PATH_VARIANTS}
                    transition={getPathTransition(index, duration, delay)}
                />
            ))}
        </>
    );
}

interface SignatureProps {
    text?: string;
    color?: string;
    fontSize?: number;
    duration?: number;
    delay?: number;
    className?: string;
    inView?: boolean;
    once?: boolean;
}

export function Signature({
    text = "Code To Launch",
    color = "currentColor",
    duration = 1.2,
    delay = 0,
    className,
    inView = true,
    once = true,
}: SignatureProps) {
    const maskId = `signature-${useId().replace(/:/g, "")}`;
    const { paths, width } = data;

    return (
        <motion.svg
            viewBox={`0 0 ${width} 100`}
            width="100%"
            height="auto"
            fill="none"
            role="img"
            aria-label={text}
            className={`block h-auto w-full overflow-visible ${className ?? ""}`}
            initial="hidden"
            animate={inView ? undefined : "visible"}
            whileInView={inView ? "visible" : undefined}
            viewport={{ once, amount: 0.2 }}
        >
            <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse">
                    <MotionPaths
                        paths={paths}
                        stroke="#ffffff"
                        strokeWidth={FONT_SIZE * 0.24}
                        duration={duration}
                        delay={delay}
                    />
                </mask>
            </defs>

            <MotionPaths
                paths={paths}
                stroke={color}
                strokeWidth={1.8}
                duration={duration}
                delay={delay}
            />

            <g mask={`url(#${maskId})`}>
                {paths.map((d, index) => (
                    <path key={index} d={d} fill={color} />
                ))}
            </g>
        </motion.svg>
    );
}