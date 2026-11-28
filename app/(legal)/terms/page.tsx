
"use client"

import { motion, type Variants } from "framer-motion"

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.15,
        },
    },
}

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
        filter: "blur(4px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
}

export default function TermsPage() {
    return (
        <motion.div
            data-legal="true"
            className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1
                variants={itemVariants}
                className="mb-3 text-4xl font-normal leading-tight tracking-[-0.025em]"
            >
                Terms of Service
            </motion.h1>

            <motion.p
                variants={itemVariants}
                className="mb-10 text-sm text-muted-foreground"
            >
                Last updated: November 5, 2026
            </motion.p>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    License
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    One purchase gives you a lifetime license to use Code To Launch in unlimited personal
                    and commercial projects. You may not resell or redistribute the source code itself
                    as a standalone product.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    Refunds
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    All sales are final due to the digital nature of the product. If you run into
                    a problem, email us at{" "}
                    <motion.a
                        href="mailto:z3eiyn@gmail.com"
                        className="underline"
                        whileHover={{ opacity: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        z3eiyn@gmail.com
                    </motion.a>{" "}
                    and we will help you sort it out.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    Updates
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    Your purchase includes all future updates to Code To Launch at no extra cost.
                    Updates are delivered through the same repository you received at purchase.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    Contact
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    Questions? Email{" "}
                    <motion.a
                        href="mailto:z3eiyn@gmail.com"
                        className="underline"
                        whileHover={{ opacity: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        z3eiyn@gmail.com
                    </motion.a>
                </p>
            </motion.section>
        </motion.div>
    )
}